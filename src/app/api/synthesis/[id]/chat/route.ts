import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  synthesisConversations,
  synthesisMessages,
  items,
  feedEntries,
} from "@/lib/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { v4 as uuid } from "uuid";
import { streamText } from "ai";
import { getAIModel } from "@/lib/ai";

const SYSTEM_PROMPT =
  "You are Longinus, a warm and insightful AI assistant that helps users make sense of their digital life. You have access to the user's notes, todos, feed entries, and journals. Be concise, warm, and actionable. When you identify actionable items, suggest creating a todo or note.";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  // Verify conversation belongs to user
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

  const body = await request.json();
  // useChat sends { messages: [...], contextIds: [...] }
  const { messages: incomingMessages, contextIds } = body as {
    messages: Array<{ role: string; content: string }>;
    contextIds?: string[];
  };

  if (!incomingMessages || incomingMessages.length === 0) {
    return NextResponse.json(
      { error: "Messages are required" },
      { status: 400 },
    );
  }

  // Extract the latest user message
  const lastMessage = incomingMessages[incomingMessages.length - 1];
  if (!lastMessage || lastMessage.role !== "user" || !lastMessage.content) {
    return NextResponse.json(
      { error: "Last message must be a user message" },
      { status: 400 },
    );
  }

  // Save user message to DB
  const now = new Date();

  db.insert(synthesisMessages)
    .values({
      id: uuid(),
      conversationId: id,
      role: "user",
      content: lastMessage.content,
      createdAt: now,
    })
    .run();

  // Update conversation timestamp
  db.update(synthesisConversations)
    .set({ updatedAt: now })
    .where(eq(synthesisConversations.id, id))
    .run();

  // Gather context from referenced sparks/feed entries
  let contextText = "";
  if (contextIds && contextIds.length > 0) {
    const sparkItems = db
      .select()
      .from(items)
      .where(
        and(
          eq(items.userId, user.id),
          sql`${items.id} IN (${sql.join(
            contextIds.map((cid) => sql`${cid}`),
            sql`, `,
          )})`,
        ),
      )
      .all();

    const feedItems = db
      .select()
      .from(feedEntries)
      .where(
        and(
          eq(feedEntries.userId, user.id),
          sql`${feedEntries.id} IN (${sql.join(
            contextIds.map((cid) => sql`${cid}`),
            sql`, `,
          )})`,
        ),
      )
      .all();

    if (sparkItems.length > 0) {
      contextText += "\n\n--- Referenced Sparks ---\n";
      for (const item of sparkItems) {
        contextText += `\n[${item.type}] ${item.title}: ${item.content}`;
      }
    }

    if (feedItems.length > 0) {
      contextText += "\n\n--- Referenced Feed Entries ---\n";
      for (const entry of feedItems) {
        contextText += `\n[${entry.sourceType}] ${entry.title}: ${entry.summary}`;
      }
    }
  }

  // Use messages from the client (useChat manages history client-side)
  const messages = incomingMessages.map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  // Check if API key is set
  if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY && !process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    // Return mock streaming response
    const mockMessage =
      "I'm Longinus, your AI synthesis assistant. To enable me, please set the GOOGLE_GENERATIVE_AI_API_KEY environment variable with your Google AI API key. Once configured, I can help you make sense of your notes, todos, feed entries, and journals.";

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        // Emit in Vercel AI SDK data stream format
        // Text parts are formatted as: 0:"text chunk"\n
        const words = mockMessage.split(" ");
        for (const word of words) {
          const chunk = `0:${JSON.stringify(word + " ")}\n`;
          controller.enqueue(encoder.encode(chunk));
          await new Promise((resolve) => setTimeout(resolve, 30));
        }
        // Send finish message
        controller.enqueue(
          encoder.encode(
            `e:${JSON.stringify({ finishReason: "stop", usage: { promptTokens: 0, completionTokens: 0 } })}\n`,
          ),
        );
        // Send done
        controller.enqueue(encoder.encode(`d:${JSON.stringify({ finishReason: "stop" })}\n`));
        controller.close();
      },
    });

    // Save mock assistant message
    db.insert(synthesisMessages)
      .values({
        id: uuid(),
        conversationId: id,
        role: "assistant",
        content: mockMessage,
        createdAt: new Date(),
      })
      .run();

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Vercel-AI-Data-Stream": "v1",
      },
    });
  }

  try {
    const systemContent = contextText
      ? `${SYSTEM_PROMPT}\n\nThe user has attached the following context:${contextText}`
      : SYSTEM_PROMPT;

    const result = streamText({
      model: getAIModel(),
      system: systemContent,
      messages,
      onFinish: async ({ text }) => {
        // Save assistant message to DB
        db.insert(synthesisMessages)
          .values({
            id: uuid(),
            conversationId: id,
            role: "assistant",
            content: text,
            createdAt: new Date(),
          })
          .run();

        // Update conversation timestamp
        db.update(synthesisConversations)
          .set({ updatedAt: new Date() })
          .where(eq(synthesisConversations.id, id))
          .run();
      },
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Synthesis chat error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "AI request failed" },
      { status: 500 },
    );
  }
}
