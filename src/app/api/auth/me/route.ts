import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getDb } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  const user = db
    .prepare("SELECT id, name, language, role, lang_setup FROM users WHERE id = ?")
    .get(session.userId) as
    | { id: number; name: string; language: string; role: string; lang_setup: number }
    | undefined;

  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({ user });
}
