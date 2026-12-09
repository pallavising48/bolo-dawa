import { NextRequest, NextResponse } from "next/server";
import { getDb, hashPassword } from "@/lib/db";
import { createSession, COOKIE, TTL } from "@/lib/session";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  if (!username || !password) {
    return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
  }

  const db = getDb();
  const user = db
    .prepare("SELECT id, username, name, language, role, password_hash, lang_setup FROM users WHERE username = ?")
    .get(username) as
    | {
        id: number;
        username: string;
        name: string;
        language: string;
        role: string;
        password_hash: string;
        lang_setup: number;
      }
    | undefined;

  if (!user || user.password_hash !== hashPassword(password)) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = await createSession({
    userId: user.id,
    username: user.username,
    role: user.role,
  });

  const res = NextResponse.json({
    ok: true,
    // Caregivers follow the primary user's language, so they skip the picker
    redirect: user.lang_setup || user.role === "caregiver" ? "/home" : "/setup",
    user: { id: user.id, name: user.name, language: user.language, role: user.role, lang_setup: user.lang_setup },
  });

  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: TTL,
    path: "/",
  });

  return res;
}
