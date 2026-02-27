import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { feedEntries } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { getCached, setCache } from "@/lib/cache";

const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

interface HighlightLink {
  title: string;
  url: string;
  sourceType: string;
}

interface HighlightResponse {
  title: string;
  summary: string;
  links: HighlightLink[];
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cacheKey = `highlights:${user.id}`;
  const cached = getCached<{ highlights: HighlightResponse[] }>(cacheKey);
  if (cached) {
    return NextResponse.json(cached);
  }

  const recent = db
    .select()
    .from(feedEntries)
    .where(eq(feedEntries.userId, user.id))
    .orderBy(desc(feedEntries.timestamp))
    .limit(20)
    .all();

  // Fallback: return top 4 entries as highlights with their own URLs
  const fallbackHighlights: HighlightResponse[] = recent
    .slice(0, 4)
    .map((e) => ({
      title: e.title,
      summary: e.summary,
      links: e.originalUrl
        ? [
            {
              title: e.title,
              url: e.originalUrl,
              sourceType: e.sourceType,
            },
          ]
        : [],
    }));

  if (
    !process.env.GEMINI_API_KEY &&
    !process.env.GOOGLE_API_KEY &&
    !process.env.GOOGLE_GENERATIVE_AI_API_KEY
  ) {
    const result = { highlights: fallbackHighlights };
    setCache(cacheKey, result, CACHE_TTL);
    return NextResponse.json(result);
  }

  try {
    const { generateText } = await import("ai");
    const { getAIModel } = await import("@/lib/ai");

    const entrySummaries = recent
      .map(
        (e, i) =>
          `${i + 1}. [${e.sourceType}] "${e.title}" - ${e.summary}`,
      )
      .join("\n");

    const { text } = await generateText({
      model: getAIModel(),
      prompt: `Based on the following ${recent.length} recent activity entries, generate 3-4 meaningful highlights. Each highlight should synthesize patterns or notable items.

For each highlight, include a "refs" array with the entry numbers (1-indexed) that the highlight draws from.

Return ONLY valid JSON array with objects having "title", "summary", and "refs" fields.
Example:
[{"title": "Focus on deep work", "summary": "Most of your recent activity centers around research and learning topics.", "refs": [1, 3, 5]}]

Entries:
${entrySummaries || "No entries."}

JSON array:`,
    });

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      const highlights: HighlightResponse[] = parsed.map(
        (h: { title: string; summary: string; refs?: number[] }) => {
          const links: HighlightLink[] = (h.refs || [])
            .filter((ref) => ref >= 1 && ref <= recent.length)
            .map((ref) => {
              const entry = recent[ref - 1];
              return {
                title: entry.title,
                url: entry.originalUrl!,
                sourceType: entry.sourceType,
              };
            })
            .filter((link) => link.url);

          return { title: h.title, summary: h.summary, links };
        },
      );

      const result = { highlights };
      setCache(cacheKey, result, CACHE_TTL);
      return NextResponse.json(result);
    }

    const result = { highlights: fallbackHighlights };
    setCache(cacheKey, result, CACHE_TTL);
    return NextResponse.json(result);
  } catch (error) {
    console.error("AI highlights generation failed:", error);
    const result = { highlights: fallbackHighlights };
    setCache(cacheKey, result, CACHE_TTL);
    return NextResponse.json(result);
  }
}
