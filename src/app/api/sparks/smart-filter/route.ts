import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { tags } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { query } = await request.json();
  if (!query || typeof query !== "string") {
    return NextResponse.json(
      { error: "Query is required" },
      { status: 400 },
    );
  }

  if (
    !process.env.GEMINI_API_KEY &&
    !process.env.GOOGLE_API_KEY &&
    !process.env.GOOGLE_GENERATIVE_AI_API_KEY
  ) {
    return NextResponse.json(
      { error: "AI not configured" },
      { status: 503 },
    );
  }

  // Fetch available tags for resolution
  const allTags = db
    .select({ id: tags.id, name: tags.name })
    .from(tags)
    .where(eq(tags.userId, user.id))
    .all();

  const tagList = allTags.map((t) => `"${t.name}" (id: ${t.id})`).join(", ");

  try {
    const { generateText } = await import("ai");
    const { getAIModel } = await import("@/lib/ai");

    const { text } = await generateText({
      model: getAIModel(),
      prompt: `You are a smart filter assistant for a notes/todo app. Given a natural language query, extract structured filter parameters.

Available tags: ${tagList || "none"}
Available types: note, todo, journal, reminder
Available time ranges: today, this_week, last_7, last_30

User query: "${query}"

Return ONLY valid JSON with these optional fields:
- "type": one of the available types if the user is filtering by type
- "tagIds": array of tag IDs if the user mentions tags by name
- "timeRange": one of the time ranges if the user mentions a time period
- "search": a search keyword if the user is looking for specific content

Example: {"type": "todo", "timeRange": "this_week", "search": "urgent"}

JSON:`,
    });

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const filters = JSON.parse(jsonMatch[0]);
      return NextResponse.json({
        type: filters.type || undefined,
        tagIds: Array.isArray(filters.tagIds) ? filters.tagIds : [],
        timeRange: filters.timeRange || undefined,
        search: filters.search || undefined,
      });
    }

    return NextResponse.json({ tagIds: [] });
  } catch (error) {
    console.error("Smart filter error:", error);
    return NextResponse.json(
      { error: "Failed to process query" },
      { status: 500 },
    );
  }
}
