import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { items, itemTags, tags } from "@/lib/db/schema";
import { eq, and, like, or, desc, asc, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const tagId = searchParams.get("tag");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const limit = parseInt(searchParams.get("limit") || "20", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);
    const sort = searchParams.get("sort") || "newest";

    // Build conditions
    const conditions = [eq(items.userId, user.id)];

    if (type) {
      conditions.push(eq(items.type, type));
    }

    if (status) {
      conditions.push(eq(items.status, status));
    }

    if (search) {
      const pattern = `%${search}%`;
      conditions.push(
        or(like(items.title, pattern), like(items.content, pattern))!,
      );
    }

    if (dateFrom) {
      conditions.push(
        sql`${items.createdAt} >= ${new Date(dateFrom).toISOString()}`,
      );
    }

    if (dateTo) {
      // Include the entire end date (up to end of day)
      const endDate = new Date(dateTo);
      endDate.setDate(endDate.getDate() + 1);
      conditions.push(
        sql`${items.createdAt} < ${endDate.toISOString()}`,
      );
    }

    // If filtering by tag, we need a subquery
    if (tagId) {
      const itemIdsWithTag = db
        .select({ itemId: itemTags.itemId })
        .from(itemTags)
        .where(eq(itemTags.tagId, tagId));

      conditions.push(
        sql`${items.id} IN (${itemIdsWithTag})`,
      );
    }

    // Determine sort order
    const orderBy =
      sort === "oldest"
        ? asc(items.createdAt)
        : sort === "updated"
          ? desc(items.updatedAt)
          : sort === "alpha"
            ? asc(items.title)
            : desc(items.createdAt);

    // Query items
    const rows = db
      .select()
      .from(items)
      .where(and(...conditions))
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset)
      .all();

    // Get total count for pagination
    const countResult = db
      .select({ count: sql<number>`count(*)` })
      .from(items)
      .where(and(...conditions))
      .get();

    const total = countResult?.count ?? 0;

    // Fetch tags for each item
    const itemIds = rows.map((r) => r.id);
    let tagsByItemId: Record<
      string,
      Array<{ id: string; name: string; color: string; icon: string }>
    > = {};

    if (itemIds.length > 0) {
      const tagRows = db
        .select({
          itemId: itemTags.itemId,
          tagId: tags.id,
          tagName: tags.name,
          tagColor: tags.color,
          tagIcon: tags.icon,
        })
        .from(itemTags)
        .innerJoin(tags, eq(itemTags.tagId, tags.id))
        .where(
          sql`${itemTags.itemId} IN (${sql.join(
            itemIds.map((id) => sql`${id}`),
            sql`, `,
          )})`,
        )
        .all();

      for (const row of tagRows) {
        if (!tagsByItemId[row.itemId]) {
          tagsByItemId[row.itemId] = [];
        }
        tagsByItemId[row.itemId].push({
          id: row.tagId,
          name: row.tagName,
          color: row.tagColor,
          icon: row.tagIcon,
        });
      }
    }

    const sparks = rows.map((row) => ({
      id: row.id,
      type: row.type,
      title: row.title,
      content: row.content,
      status: row.status,
      dueDate: row.dueDate?.toISOString() ?? null,
      reminderTime: row.reminderTime?.toISOString() ?? null,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
      tags: tagsByItemId[row.id] ?? [],
    }));

    return NextResponse.json({ sparks, total, limit, offset });
  } catch (error) {
    console.error("GET /api/sparks error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { type, title, content, status, dueDate, reminderTime, tagIds } =
      body;

    if (!type || !title) {
      return NextResponse.json(
        { error: "Type and title are required" },
        { status: 400 },
      );
    }

    const validTypes = ["note", "todo", "journal", "reminder"];
    if (!validTypes.includes(type)) {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    const id = randomUUID();
    const now = new Date();

    db.insert(items)
      .values({
        id,
        userId: user.id,
        type,
        title,
        content: content ?? "",
        status: status ?? "active",
        dueDate: dueDate ? new Date(dueDate) : null,
        reminderTime: reminderTime ? new Date(reminderTime) : null,
        createdAt: now,
        updatedAt: now,
      })
      .run();

    // Insert item-tag associations
    if (tagIds && Array.isArray(tagIds) && tagIds.length > 0) {
      for (const tagId of tagIds) {
        db.insert(itemTags)
          .values({ itemId: id, tagId })
          .run();
      }
    }

    // Fetch the created item with tags
    const created = db
      .select()
      .from(items)
      .where(eq(items.id, id))
      .get();

    const sparkTags = tagIds?.length
      ? db
          .select({
            id: tags.id,
            name: tags.name,
            color: tags.color,
            icon: tags.icon,
          })
          .from(tags)
          .innerJoin(itemTags, eq(tags.id, itemTags.tagId))
          .where(eq(itemTags.itemId, id))
          .all()
      : [];

    return NextResponse.json(
      {
        id: created!.id,
        type: created!.type,
        title: created!.title,
        content: created!.content,
        status: created!.status,
        dueDate: created!.dueDate?.toISOString() ?? null,
        reminderTime: created!.reminderTime?.toISOString() ?? null,
        createdAt: created!.createdAt.toISOString(),
        updatedAt: created!.updatedAt.toISOString(),
        tags: sparkTags,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/sparks error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
