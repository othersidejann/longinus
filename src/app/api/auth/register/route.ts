import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { hashPassword, createToken, setAuthCookie } from "@/lib/auth";
import { v4 as uuid } from "uuid";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const { email, password, displayName } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 },
      );
    }

    const existing = db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .get();
    if (existing) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 },
      );
    }

    const id = uuid();
    const passwordHash = hashPassword(password);

    db.insert(users)
      .values({
        id,
        email,
        passwordHash,
        displayName: displayName || null,
        createdAt: new Date(),
      })
      .run();

    const token = await createToken(id);
    await setAuthCookie(token);

    return NextResponse.json({ id, email, displayName });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
