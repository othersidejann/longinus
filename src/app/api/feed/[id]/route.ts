import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { feedEntries } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  // Verify the entry belongs to the user
  const existing = db
    .select()
    .from(feedEntries)
    .where(and(eq(feedEntries.id, id), eq(feedEntries.userId, user.id)))
    .get();

  if (!existing) {
    return NextResponse.json(
      { error: "Feed entry not found" },
      { status: 404 },
    );
  }

  const body = await request.json();
  const updates: Record<string, unknown> = {};

  if (typeof body.isRead === "boolean") {
    updates.isRead = body.isRead;
  }
  if (typeof body.isDismissed === "boolean") {
    updates.isDismissed = body.isDismissed;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "No valid fields to update" },
      { status: 400 },
    );
  }

  db.update(feedEntries)
    .set(updates)
    .where(and(eq(feedEntries.id, id), eq(feedEntries.userId, user.id)))
    .run();

  const updated = db
    .select()
    .from(feedEntries)
    .where(eq(feedEntries.id, id))
    .get();

  return NextResponse.json({
    id: updated!.id,
    sourceType: updated!.sourceType,
    title: updated!.title,
    summary: updated!.summary,
    originalContent: updated!.originalContent,
    originalUrl: updated!.originalUrl,
    timestamp: updated!.timestamp.toISOString(),
    isRead: updated!.isRead,
    isDismissed: updated!.isDismissed,
  });
}
