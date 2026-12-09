import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getDb } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  const user = db
    .prepare("SELECT id, name, language, role, lang_setup, owner_id FROM users WHERE id = ?")
    .get(session.userId) as
    | { id: number; name: string; language: string; role: string; lang_setup: number; owner_id: number | null }
    | undefined;

  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // A caregiver sees the app in the primary user's language
  if (user.role === "caregiver" && user.owner_id) {
    const owner = db.prepare("SELECT language FROM users WHERE id = ?").get(user.owner_id) as
      | { language: string }
      | undefined;
    if (owner) {
      user.language = owner.language;
      user.lang_setup = 1;
    }
  }

  return NextResponse.json({ user });
}
