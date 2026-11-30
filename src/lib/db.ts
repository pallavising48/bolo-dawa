import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import crypto from "crypto";

export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

const DB_PATH =
  process.env.DB_PATH ||
  path.join(process.cwd(), "data", "bolo-dawa.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;

  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");

  initSchema(_db);
  seedIfEmpty(_db);

  return _db;
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      username    TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name        TEXT NOT NULL,
      language    TEXT NOT NULL DEFAULT 'hi',
      role        TEXT NOT NULL DEFAULT 'user',
      owner_id    INTEGER REFERENCES users(id),
      lang_setup  INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS medicines (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id      INTEGER NOT NULL REFERENCES users(id),
      name         TEXT NOT NULL,
      purpose      TEXT NOT NULL,
      purpose_local TEXT NOT NULL,
      dose         TEXT NOT NULL,
      morning      INTEGER NOT NULL DEFAULT 0,
      afternoon    INTEGER NOT NULL DEFAULT 0,
      night        INTEGER NOT NULL DEFAULT 0,
      before_food  INTEGER NOT NULL DEFAULT 0,
      after_food   INTEGER NOT NULL DEFAULT 1,
      duration     TEXT,
      confirmed    INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS diary_entries (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id         INTEGER NOT NULL REFERENCES users(id),
      created_at      TEXT NOT NULL,
      user_text       TEXT NOT NULL,
      english_summary TEXT
    );

    CREATE TABLE IF NOT EXISTS dose_logs (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id        INTEGER NOT NULL REFERENCES users(id),
      medicine_id    INTEGER NOT NULL REFERENCES medicines(id),
      scheduled_time TEXT NOT NULL,
      logged_at      TEXT,
      status         TEXT NOT NULL DEFAULT 'pending'
    );
  `);

  // Migration: add lang_setup column to existing databases
  try {
    db.exec("ALTER TABLE users ADD COLUMN lang_setup INTEGER NOT NULL DEFAULT 0");
  } catch {
    // Column already exists — ignore
  }
}

function seedIfEmpty(db: Database.Database) {
  const count = (
    db.prepare("SELECT COUNT(*) as n FROM users").get() as { n: number }
  ).n;
  if (count > 0) return;

  const demoHash = hashPassword("demo123");
  const careHash = hashPassword("caregiver123");

  const { lastInsertRowid: userId } = db
    .prepare(
      "INSERT INTO users (username, password_hash, name, language, role) VALUES (?,?,?,?,?)"
    )
    .run("demo", demoHash, "Ramesh Sharma", "hi", "user");

  db.prepare(
    "INSERT INTO users (username, password_hash, name, language, role, owner_id) VALUES (?,?,?,?,?,?)"
  ).run("caregiver", careHash, "Priya", "hi", "caregiver", userId);

  const insertMed = db.prepare(`
    INSERT INTO medicines
      (user_id, name, purpose, purpose_local, dose, morning, afternoon, night, before_food, after_food, duration, confirmed)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,1)
  `);

  const meds = [
    {
      name: "Metformin 500mg",
      purpose: "Diabetes (sugar) medicine",
      purpose_local: "Sugar ki dawa",
      dose: "1 tablet",
      morning: 1,
      afternoon: 0,
      night: 1,
      before_food: 0,
      after_food: 1,
      duration: "Ongoing",
    },
    {
      name: "Amlodipine 5mg",
      purpose: "Blood pressure medicine",
      purpose_local: "BP ki dawa",
      dose: "1 tablet",
      morning: 1,
      afternoon: 0,
      night: 0,
      before_food: 0,
      after_food: 1,
      duration: "Ongoing",
    },
    {
      name: "Atorvastatin 10mg",
      purpose: "Cholesterol medicine",
      purpose_local: "Cholesterol ki dawa",
      dose: "1 tablet",
      morning: 0,
      afternoon: 0,
      night: 1,
      before_food: 0,
      after_food: 1,
      duration: "Ongoing",
    },
    {
      name: "Pantoprazole 40mg",
      purpose: "Stomach / acidity medicine",
      purpose_local: "Pet aur acidity ki dawa",
      dose: "1 tablet",
      morning: 1,
      afternoon: 0,
      night: 0,
      before_food: 1,
      after_food: 0,
      duration: "As needed",
    },
  ];

  for (const m of meds) {
    insertMed.run(
      userId,
      m.name,
      m.purpose,
      m.purpose_local,
      m.dose,
      m.morning,
      m.afternoon,
      m.night,
      m.before_food,
      m.after_food,
      m.duration
    );
  }

  // Sample diary entry for the demo
  db.prepare(
    "INSERT INTO diary_entries (user_id, created_at, user_text, english_summary) VALUES (?,?,?,?)"
  ).run(
    userId,
    new Date(Date.now() - 86400000).toISOString(),
    "Aaj thoda sar dard tha",
    "Patient reported mild headache"
  );
}

export interface User {
  id: number;
  username: string;
  name: string;
  language: string;
  role: "user" | "caregiver";
  owner_id: number | null;
  lang_setup: number;
}

export interface Medicine {
  id: number;
  user_id: number;
  name: string;
  purpose: string;
  purpose_local: string;
  dose: string;
  morning: number;
  afternoon: number;
  night: number;
  before_food: number;
  after_food: number;
  duration: string | null;
  confirmed: number;
}

export interface DiaryEntry {
  id: number;
  user_id: number;
  created_at: string;
  user_text: string;
  english_summary: string | null;
}
