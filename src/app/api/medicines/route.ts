import { NextRequest, NextResponse } from "next/server";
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

export async function POST(req: NextRequest) {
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

  const body = await req.json() as Array<{
    name: string; purpose: string; dose: string;
    morning: boolean; afternoon: boolean; night: boolean;
    after_food: boolean; duration: string;
  }>;

  if (!Array.isArray(body) || body.length === 0)
    return NextResponse.json({ error: "No medicines" }, { status: 400 });

  const ins = db.prepare(`
    INSERT INTO medicines
      (user_id, name, purpose, purpose_local, dose, morning, afternoon, night, before_food, after_food, duration, confirmed)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,1)
  `);

  db.transaction(() => {
    for (const m of body) {
      ins.run(
        targetUserId,
        m.name.trim(),
        m.purpose.trim(),
        m.purpose.trim(),
        m.dose.trim() || "1 tablet",
        m.morning ? 1 : 0,
        m.afternoon ? 1 : 0,
        m.night ? 1 : 0,
        m.after_food ? 0 : 1,
        m.after_food ? 1 : 0,
        m.duration?.trim() || null
      );
    }
  })();

  return NextResponse.json({ saved: body.length });
}
