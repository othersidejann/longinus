import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { feedEntries, feedEntryTags, tags } from "@/lib/db/schema";
import { desc, eq, and } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "20", 10);
  const offset = parseInt(searchParams.get("offset") || "0", 10);
  const sourceType = searchParams.get("sourceType");

  const conditions = [eq(feedEntries.userId, user.id)];
  if (sourceType) {
    conditions.push(eq(feedEntries.sourceType, sourceType));
  }

  const entries = db
    .select()
    .from(feedEntries)
    .where(and(...conditions))
    .orderBy(desc(feedEntries.timestamp))
    .limit(limit)
    .offset(offset)
    .all();

  // Fetch tags for all returned entries
  const entryIds = entries.map((e) => e.id);

  const entryTagRows =
    entryIds.length > 0
      ? db
          .select({
            feedEntryId: feedEntryTags.feedEntryId,
            tagId: tags.id,
            tagName: tags.name,
            tagColor: tags.color,
            tagIcon: tags.icon,
          })
          .from(feedEntryTags)
          .innerJoin(tags, eq(feedEntryTags.tagId, tags.id))
          .all()
          .filter((row) => entryIds.includes(row.feedEntryId))
      : [];

  // Group tags by entry id
  const tagsByEntry: Record<
    string,
    Array<{ id: string; name: string; color: string; icon: string }>
  > = {};
  for (const row of entryTagRows) {
    if (!tagsByEntry[row.feedEntryId]) {
      tagsByEntry[row.feedEntryId] = [];
    }
    tagsByEntry[row.feedEntryId].push({
      id: row.tagId,
      name: row.tagName,
      color: row.tagColor,
      icon: row.tagIcon,
    });
  }

  const result = entries.map((entry) => ({
    id: entry.id,
    sourceType: entry.sourceType,
    title: entry.title,
    summary: entry.summary,
    originalContent: entry.originalContent,
    originalUrl: entry.originalUrl,
    timestamp: entry.timestamp.toISOString(),
    isRead: entry.isRead,
    isDismissed: entry.isDismissed,
    tags: tagsByEntry[entry.id] || [],
  }));

  return NextResponse.json(result);
}
