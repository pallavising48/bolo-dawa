import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getDb } from "@/lib/db";

export async function PATCH(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const { language } = await req.json();
  if (!language) return NextResponse.json({ error: "Missing language" }, { status: 400 });

  const db = getDb();
  db.prepare("UPDATE users SET language = ?, lang_setup = 1 WHERE id = ?").run(language, session.userId);

  return NextResponse.json({ ok: true });
}
