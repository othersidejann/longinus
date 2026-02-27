import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { synthesisConversations, synthesisMessages } from "@/lib/db/schema";
import { desc, eq, sql } from "drizzle-orm";
import { v4 as uuid } from "uuid";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conversations = db
    .select({
      id: synthesisConversations.id,
      title: synthesisConversations.title,
      createdAt: synthesisConversations.createdAt,
      updatedAt: synthesisConversations.updatedAt,
      messageCount: sql<number>`(
        SELECT COUNT(*) FROM synthesis_messages
        WHERE synthesis_messages.conversation_id = ${synthesisConversations.id}
      )`,
    })
    .from(synthesisConversations)
    .where(eq(synthesisConversations.userId, user.id))
    .orderBy(desc(synthesisConversations.updatedAt))
    .all();

  const result = conversations.map((c) => ({
    id: c.id,
    title: c.title,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
    messageCount: c.messageCount,
  }));

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { title } = body;

  if (!title || typeof title !== "string") {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 },
    );
  }

  const id = uuid();
  const now = new Date();

  db.insert(synthesisConversations)
    .values({
      id,
      userId: user.id,
      title: title.trim(),
      createdAt: now,
      updatedAt: now,
    })
    .run();

  return NextResponse.json(
    {
      id,
      title: title.trim(),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      messageCount: 0,
    },
    { status: 201 },
  );
}
