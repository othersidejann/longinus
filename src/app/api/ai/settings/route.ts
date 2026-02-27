import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { aiConfig } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { v4 as uuid } from "uuid";

const DEFAULT_MODEL = "gemini-2.0-flash";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const config = db
      .select()
      .from(aiConfig)
      .where(eq(aiConfig.userId, user.id))
      .get();

    if (!config) {
      return NextResponse.json({
        id: null,
        userId: user.id,
        endpointUrl: null,
        apiKey: null,
        modelPreference: DEFAULT_MODEL,
      });
    }

    return NextResponse.json(config);
  } catch (error) {
    console.error("AI settings GET error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { modelPreference } = await request.json();

    if (!modelPreference || typeof modelPreference !== "string") {
      return NextResponse.json(
        { error: "modelPreference is required and must be a string" },
        { status: 400 },
      );
    }

    const existing = db
      .select()
      .from(aiConfig)
      .where(eq(aiConfig.userId, user.id))
      .get();

    if (existing) {
      db.update(aiConfig)
        .set({ modelPreference })
        .where(eq(aiConfig.id, existing.id))
        .run();

      return NextResponse.json({ ...existing, modelPreference });
    } else {
      const id = uuid();
      const newConfig = {
        id,
        userId: user.id,
        endpointUrl: null,
        apiKey: null,
        modelPreference,
      };

      db.insert(aiConfig).values(newConfig).run();

      return NextResponse.json(newConfig);
    }
  } catch (error) {
    console.error("AI settings PUT error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
