import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { items, itemTags, tags } from "@/lib/db/schema";
import { eq, and, sql } from "drizzle-orm";

function getSparkWithTags(id: string) {
  const spark = db.select().from(items).where(eq(items.id, id)).get();
  if (!spark) return null;

  const sparkTags = db
    .select({
      id: tags.id,
      name: tags.name,
      color: tags.color,
      icon: tags.icon,
    })
    .from(tags)
    .innerJoin(itemTags, eq(tags.id, itemTags.tagId))
    .where(eq(itemTags.itemId, id))
    .all();

  return {
    id: spark.id,
    type: spark.type,
    title: spark.title,
    content: spark.content,
    status: spark.status,
    dueDate: spark.dueDate?.toISOString() ?? null,
    reminderTime: spark.reminderTime?.toISOString() ?? null,
    createdAt: spark.createdAt.toISOString(),
    updatedAt: spark.updatedAt.toISOString(),
    tags: sparkTags,
  };
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const spark = db
      .select()
      .from(items)
      .where(and(eq(items.id, id), eq(items.userId, user.id)))
      .get();

    if (!spark) {
      return NextResponse.json({ error: "Spark not found" }, { status: 404 });
    }

    return NextResponse.json(getSparkWithTags(id));
  } catch (error) {
    console.error("GET /api/sparks/[id] error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    // Verify ownership
    const existing = db
      .select()
      .from(items)
      .where(and(eq(items.id, id), eq(items.userId, user.id)))
      .get();

    if (!existing) {
      return NextResponse.json({ error: "Spark not found" }, { status: 404 });
    }

    const body = await request.json();
    const { title, content, type, status, dueDate, reminderTime, tagIds } =
      body;

    // Build update object with only provided fields
    const updates: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;
    if (type !== undefined) {
      const validTypes = ["note", "todo", "journal", "reminder"];
      if (!validTypes.includes(type)) {
        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
      }
      updates.type = type;
    }
    if (status !== undefined) updates.status = status;
    if (dueDate !== undefined)
      updates.dueDate = dueDate ? new Date(dueDate) : null;
    if (reminderTime !== undefined)
      updates.reminderTime = reminderTime ? new Date(reminderTime) : null;

    db.update(items).set(updates).where(eq(items.id, id)).run();

    // Update tags if provided
    if (tagIds !== undefined && Array.isArray(tagIds)) {
      // Remove existing tags
      db.delete(itemTags).where(eq(itemTags.itemId, id)).run();

      // Insert new tags
      for (const tagId of tagIds) {
        db.insert(itemTags).values({ itemId: id, tagId }).run();
      }
    }

    return NextResponse.json(getSparkWithTags(id));
  } catch (error) {
    console.error("PATCH /api/sparks/[id] error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    // Verify ownership
    const existing = db
      .select()
      .from(items)
      .where(and(eq(items.id, id), eq(items.userId, user.id)))
      .get();

    if (!existing) {
      return NextResponse.json({ error: "Spark not found" }, { status: 404 });
    }

    // Delete item (item_tags cascade automatically due to foreign key)
    db.delete(items).where(eq(items.id, id)).run();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/sparks/[id] error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
