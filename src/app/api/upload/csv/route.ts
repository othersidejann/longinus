import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  feedEntries,
  feedEntryTags,
  items,
  itemTags,
  tags,
} from "@/lib/db/schema";
import { parseFeedCSV, parseSparkCSV } from "@/lib/csv";
import { eq, and } from "drizzle-orm";
import { v4 as uuid } from "uuid";

// Pre-defined tag colors for auto-created tags
const TAG_COLORS = [
  "#2E5A7C",
  "#C46B4A",
  "#6B9B7C",
  "#7A6B9B",
  "#9B7A6B",
  "#4A7A9C",
];

function getOrCreateTag(
  userId: string,
  tagName: string,
  tagCache: Map<string, string>,
): string {
  const normalizedName = tagName.trim().toLowerCase();
  if (tagCache.has(normalizedName)) {
    return tagCache.get(normalizedName)!;
  }

  // Check if tag exists in DB
  const existing = db
    .select()
    .from(tags)
    .where(and(eq(tags.userId, userId), eq(tags.name, tagName.trim())))
    .get();

  if (existing) {
    tagCache.set(normalizedName, existing.id);
    return existing.id;
  }

  // Create new tag
  const tagId = uuid();
  const colorIndex = tagCache.size % TAG_COLORS.length;
  db.insert(tags)
    .values({
      id: tagId,
      userId,
      name: tagName.trim(),
      color: TAG_COLORS[colorIndex],
      icon: "Tag",
    })
    .run();

  tagCache.set(normalizedName, tagId);
  return tagId;
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const type = formData.get("type") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!type || !["feed", "sparks"].includes(type)) {
      return NextResponse.json(
        { error: "Type must be 'feed' or 'sparks'" },
        { status: 400 },
      );
    }

    const csvText = await file.text();
    const tagCache = new Map<string, string>();
    let imported = 0;
    const errors: string[] = [];

    if (type === "feed") {
      const result = parseFeedCSV(csvText);
      errors.push(...result.errors);

      for (const row of result.data) {
        try {
          const entryId = uuid();
          const now = new Date();

          db.insert(feedEntries)
            .values({
              id: entryId,
              userId: user.id,
              sourceType: row.sourceType,
              title: row.title,
              summary: row.summary,
              originalContent: row.originalContent || row.summary,
              originalUrl: row.originalUrl || null,
              timestamp: row.timestamp ? new Date(row.timestamp) : now,
              isRead: false,
              isDismissed: false,
              createdAt: now,
            })
            .run();

          // Handle tags
          if (row.tags) {
            const tagNames = row.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean);
            for (const tagName of tagNames) {
              const tagId = getOrCreateTag(user.id, tagName, tagCache);
              db.insert(feedEntryTags)
                .values({ feedEntryId: entryId, tagId })
                .run();
            }
          }

          imported++;
        } catch (err) {
          errors.push(
            `Failed to import feed entry "${row.title}": ${err instanceof Error ? err.message : "Unknown error"}`,
          );
        }
      }
    } else {
      // sparks
      const result = parseSparkCSV(csvText);
      errors.push(...result.errors);

      for (const row of result.data) {
        try {
          const itemId = uuid();
          const now = new Date();

          db.insert(items)
            .values({
              id: itemId,
              userId: user.id,
              type: row.type,
              title: row.title,
              content: row.content || "",
              status: row.status || "active",
              dueDate: row.dueDate ? new Date(row.dueDate) : null,
              createdAt: row.createdAt ? new Date(row.createdAt) : now,
              updatedAt: now,
            })
            .run();

          // Handle tags
          if (row.tags) {
            const tagNames = row.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean);
            for (const tagName of tagNames) {
              const tagId = getOrCreateTag(user.id, tagName, tagCache);
              db.insert(itemTags).values({ itemId, tagId }).run();
            }
          }

          imported++;
        } catch (err) {
          errors.push(
            `Failed to import spark "${row.title}": ${err instanceof Error ? err.message : "Unknown error"}`,
          );
        }
      }
    }

    return NextResponse.json({ imported, errors });
  } catch (error) {
    console.error("POST /api/upload/csv error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
