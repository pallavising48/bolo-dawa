import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { getDb } from "@/lib/db";

const secret = new TextEncoder().encode(
  process.env.SESSION_SECRET || "bolo-dawa-dev-secret-change-in-prod"
);

export async function PATCH(req: NextRequest) {
  const token = req.cookies.get("session")?.value;
  if (!token) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  let userId: number;
  try {
    const { payload } = await jwtVerify(token, secret);
    userId = payload.sub as unknown as number;
  } catch {
    return NextResponse.json({ error: "Invalid session" }, { status: 401 });
  }

  const { language } = await req.json();
  if (!language) return NextResponse.json({ error: "Missing language" }, { status: 400 });

  const db = getDb();
  db.prepare("UPDATE users SET language = ?, lang_setup = 1 WHERE id = ?").run(language, userId);

  return NextResponse.json({ ok: true });
}
