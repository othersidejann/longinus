import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { feedEntries } from "@/lib/db/schema";
import { desc, eq, and } from "drizzle-orm";
import { getCached, setCache } from "@/lib/cache";

const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

interface GlanceResponse {
  summary: string;
  itemsCount: number;
  readCount: number;
  keyItems: Array<{
    title: string;
    url: string | null;
    sourceType: string;
  }>;
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cacheKey = `glance:${user.id}`;
  const cached = getCached<GlanceResponse>(cacheKey);
  if (cached) {
    // Refresh counts (cheap query) but keep cached summary
    const allEntries = db
      .select()
      .from(feedEntries)
      .where(eq(feedEntries.userId, user.id))
      .all();
    return NextResponse.json({
      ...cached,
      itemsCount: allEntries.length,
      readCount: allEntries.filter((e) => e.isRead).length,
    });
  }

  // Fetch 10 most recent unread entries
  const unreadEntries = db
    .select()
    .from(feedEntries)
    .where(
      and(
        eq(feedEntries.userId, user.id),
        eq(feedEntries.isRead, false),
        eq(feedEntries.isDismissed, false),
      ),
    )
    .orderBy(desc(feedEntries.timestamp))
    .limit(10)
    .all();

  // Count total and read items for progress
  const allEntries = db
    .select()
    .from(feedEntries)
    .where(eq(feedEntries.userId, user.id))
    .all();

  const totalItems = allEntries.length;
  const readCount = allEntries.filter((e) => e.isRead).length;

  // Build key items from unread entries (for linking to sources)
  const keyItems = unreadEntries.slice(0, 8).map((e) => ({
    title: e.title,
    url: e.originalUrl,
    sourceType: e.sourceType,
  }));

  // Check if AI key is available
  if (
    !process.env.GEMINI_API_KEY &&
    !process.env.GOOGLE_API_KEY &&
    !process.env.GOOGLE_GENERATIVE_AI_API_KEY
  ) {
    const result: GlanceResponse = {
      summary:
        "Welcome back! You have a few items waiting for your attention today. " +
        "Take a moment to review your feed and catch up on the latest updates " +
        "from your connected sources. Your most recent items are ready for review.",
      itemsCount: totalItems,
      readCount,
      keyItems,
    };
    setCache(cacheKey, result, CACHE_TTL);
    return NextResponse.json(result);
  }

  try {
    const { generateText } = await import("ai");
    const { getAIModel } = await import("@/lib/ai");

    const entrySummaries = unreadEntries
      .map(
        (e, i) =>
          `${i + 1}. [${e.sourceType}] "${e.title}" - ${e.summary}`,
      )
      .join("\n");

    const { text } = await generateText({
      model: getAIModel(),
      prompt: `You are a warm, personal assistant helping the user start their day. Based on the following ${unreadEntries.length} unread feed items, write a brief daily briefing paragraph (3-5 sentences). Mention key items, people, and priorities in a conversational and encouraging tone. Do not use bullet points or lists -- write it as flowing prose.

Unread items:
${entrySummaries || "No unread items today."}

Write the briefing paragraph now:`,
    });

    const result: GlanceResponse = {
      summary: text,
      itemsCount: totalItems,
      readCount,
      keyItems,
    };
    setCache(cacheKey, result, CACHE_TTL);
    return NextResponse.json(result);
  } catch (error) {
    console.error("AI glance generation failed:", error);
    const result: GlanceResponse = {
      summary:
        "Welcome back! You have a few items waiting for your attention today. " +
        "Take a moment to review your feed and catch up on the latest updates " +
        "from your connected sources.",
      itemsCount: totalItems,
      readCount,
      keyItems,
    };
    setCache(cacheKey, result, CACHE_TTL);
    return NextResponse.json(result);
  }
}
