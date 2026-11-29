import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getDb } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  let targetUserId = session.userId;

  if (session.role === "caregiver") {
    const row = db
      .prepare("SELECT owner_id FROM users WHERE id = ?")
      .get(session.userId) as { owner_id: number | null } | undefined;
    if (row?.owner_id) targetUserId = row.owner_id;
  }

  const entries = db
    .prepare(
      "SELECT * FROM diary_entries WHERE user_id = ? ORDER BY created_at DESC LIMIT 30"
    )
    .all(targetUserId);

  return NextResponse.json({ entries });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Caregivers cannot write diary entries
  if (session.role !== "user") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { user_text, english_summary } = await req.json();
  if (!user_text) return NextResponse.json({ error: "Missing text" }, { status: 400 });

  const db = getDb();
  const result = db
    .prepare(
      "INSERT INTO diary_entries (user_id, created_at, user_text, english_summary) VALUES (?,?,?,?)"
    )
    .run(session.userId, new Date().toISOString(), user_text, english_summary ?? null);

  return NextResponse.json({ id: result.lastInsertRowid });
}
