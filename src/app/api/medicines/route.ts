import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getDb } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();

  // For caregivers, return their user's medicines
  let targetUserId = session.userId;
  if (session.role === "caregiver") {
    const caregiver = db
      .prepare("SELECT owner_id FROM users WHERE id = ?")
      .get(session.userId) as { owner_id: number | null } | undefined;
    if (caregiver?.owner_id) targetUserId = caregiver.owner_id;
  }

  const medicines = db
    .prepare("SELECT * FROM medicines WHERE user_id = ? ORDER BY id")
    .all(targetUserId);

  return NextResponse.json({ medicines });
}
