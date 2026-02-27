import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { synthesisConversations, synthesisMessages } from "@/lib/db/schema";
import { eq, and, asc } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const conversation = db
    .select()
    .from(synthesisConversations)
    .where(
      and(
        eq(synthesisConversations.id, id),
        eq(synthesisConversations.userId, user.id),
      ),
    )
    .get();

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 },
    );
  }

  const messages = db
    .select()
    .from(synthesisMessages)
    .where(eq(synthesisMessages.conversationId, id))
    .orderBy(asc(synthesisMessages.createdAt))
    .all();

  return NextResponse.json({
    id: conversation.id,
    title: conversation.title,
    createdAt: conversation.createdAt.toISOString(),
    updatedAt: conversation.updatedAt.toISOString(),
    messages: messages.map((m) => ({
      id: m.id,
      role: m.role,
      content: m.content,
      metadata: m.metadata ? JSON.parse(m.metadata) : null,
      createdAt: m.createdAt.toISOString(),
    })),
  });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const conversation = db
    .select()
    .from(synthesisConversations)
    .where(
      and(
        eq(synthesisConversations.id, id),
        eq(synthesisConversations.userId, user.id),
      ),
    )
    .get();

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 },
    );
  }

  // Messages are cascade deleted due to the foreign key constraint
  db.delete(synthesisConversations)
    .where(eq(synthesisConversations.id, id))
    .run();

  return NextResponse.json({ success: true });
}
