# Bolo Dawa — बोलो दावा

> **Sehat mein bhi, beemari mein bhi** — Your voice-first medicine companion for India

A mobile-first web app for people who cannot read English prescriptions. Speak in Hindi (or 8 other Indian languages) and ask about your medicines, log health notes, and generate doctor reports.

---

## Quick start

```bash
docker compose up
```

Open **http://localhost:3000** in your browser.

No `.env` file is needed for the keyless demo. The app auto-seeds two demo accounts on first run.

---

## Demo accounts

| Role | Username | Password | Description |
|------|----------|----------|-------------|
| Primary user | `demo` | `demo123` | Ramesh Sharma — full access, voice Q&A |
| Caregiver | `caregiver` | `caregiver123` | Priya — read-only view |

---

## Environment variables

Copy `.env.example` → `.env.local` (local dev) or add to `docker-compose.yml` environment block.

| Variable | Required | Description |
|----------|----------|-------------|
| `DB_PATH` | No | SQLite file path (default: `/data/bolo-dawa.db` in Docker, `./data/bolo-dawa.db` locally) |
| `JWT_SECRET` | No | Secret for session cookies (auto-generated fallback for dev) |
| `SARVAM_API_KEY` | No | Sarvam AI — enables high-quality Indian-language STT/TTS |
| `GEMINI_API_KEY` | No | Google Gemini — enables prescription photo reading and smart Q&A |

---

## Features (Steps 1 & 2 — implemented)

### ✅ Keyless demo mode (no API keys needed)
- **Login screen** with quick-tap demo account cards
- **Voice input** via browser Web Speech API (Chrome/Edge)
- **Voice output** via browser speechSynthesis
- **Medicine schedule Q&A** from seeded demo schedule:
  - "Abhi kaunsi goli leni hai?" → lists current-time medicines
  - "Subah/dopahar/raat ki dawa?" → lists by time
  - "Sab dawayein batao" → full list
- **Health diary** — speak a note, confirm with "haan", saves to DB
- **Doctor report** — 1-page summary of medicines + diary entries
- **Nearby search** — opens Google Maps (no API key)
- **Replay button** — hear last response again
- **9 languages** — Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Malayalam, English (UI + voice prompts)

### 🔑 With `SARVAM_API_KEY`
- High-quality STT with Saaras (code-mix mode, auto language detection)
- Natural Indian-language TTS with Bulbul v4 Flash + audio caching

### 🔑 With `GEMINI_API_KEY`
- Prescription photo reading and confirmation flow
- Medicine strip photo identification
- Smart NLU for complex questions

---

## Local development (without Docker)

```bash
npm install
npm run dev
```

Open http://localhost:3000. The SQLite DB is created at `./data/bolo-dawa.db`.

---

## Architecture

```
src/
├── app/
│   ├── page.tsx           # Login screen
│   ├── home/page.tsx      # Main voice interface
│   └── api/
│       ├── auth/          # Login, logout, session
│       ├── medicines/     # Medicine schedule
│       └── diary/         # Health diary
├── components/
│   ├── MedicineCard.tsx   # Coloured medicine card
│   └── Disclaimer.tsx     # Always-visible disclaimer
└── lib/
    ├── db.ts              # SQLite + schema + seed
    ├── session.ts         # JWT session management
    ├── translations.ts    # 9-language UI strings
    └── voice-logic.ts     # Intent detection + response building
```

**Storage:** SQLite (better-sqlite3) in a Docker named volume.  
**Auth:** JWT in HTTP-only cookie, 24-hour TTL.  
**Voice (keyless):** Web Speech API for STT, speechSynthesis for TTS.

---

## Build order

- [x] Step 1 — Docker setup, main screen, login
- [x] Step 2 — Keyless voice Q&A with seeded schedule
- [ ] Step 3 — Sarvam + Gemini integration
- [ ] Step 4 — Prescription setup + confirmation flow
- [ ] Step 5 — Medicine photo check
- [ ] Step 6 — Diary + doctor report (basic done; Gemini summary pending)
- [ ] Step 7 — Caregiver view, upgrade screen
- [ ] Step 8 — Dose logging with reminders
