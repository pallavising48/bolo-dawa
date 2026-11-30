# Bolo Dawa: बोलो दवा

> **Sehat mein bhi, beemari mein bhi.** Your voice-first medicine companion for India.

A mobile-first web app for people who cannot read English prescriptions. Pick your language once at setup, then speak naturally to ask about your medicines, log health notes, and generate doctor reports. No typing required.

Built by voice using [Wispr Flow](https://wisprflow.ai/) and [Claude Code](https://claude.ai/code).

---

## Quick start

```bash
docker compose up
```

Open **http://localhost:3000** in your browser.

No `.env.local` file is needed for the keyless demo. The app auto-seeds two demo accounts on first run.

---

## Demo accounts

| Role | Username | Password | Description |
|------|----------|----------|-------------|
| Primary user | `demo` | `demo123` | Ramesh Sharma: full access, voice Q&A |
| Caregiver | `caregiver` | `caregiver123` | Priya: read-only view of medicines and diary |

---

## Environment variables

Copy `.env.example` to `.env.local`. The app works without any keys; each key unlocks an extra capability.

| Variable | Required | Description |
|----------|----------|-------------|
| `SESSION_SECRET` | No | Secret for session cookies (dev fallback auto-applied; set this in production) |
| `DB_PATH` | No | SQLite file path (default `/data/bolo-dawa.db` in Docker, `./data/bolo-dawa.db` locally) |
| `GEMINI_API_KEY` | No | Google Gemini Flash: enables prescription photo reading |
| `SARVAM_API_KEY` | No | Sarvam AI Bulbul v2: enables high-quality Indian-language text-to-speech |

---

## Features

### Always works, no API keys needed

**Setup and language**

- Language picker at first login: Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Malayalam, English
- Every screen and response auto-spoken in the chosen language on load

**Voice Q&A**

- Tap the microphone, speak a question, hear the answer
- Ask which medicines to take now, in the morning, afternoon, or evening
- Ask for the full medicine list or a specific medicine by name
- Numbered list read aloud with brief pauses between items

**Medicine cards**

- One card per confirmed medicine: name, dose, timing, purpose, duration
- Speaker button on each card to hear that medicine's details again

**Health diary**

- Speak a diary note, confirm with yes, saved with timestamp
- Read back recent entries on request

**Doctor report**

- One-page summary of all confirmed medicines and diary entries
- Formatted for sharing at a clinic visit

**Nearby search**

- Ask for a nearby pharmacy or hospital
- App speaks the guidance and opens Google Maps

**Caregiver view**

- Read-only account: sees medicines, diary, and report
- Cannot add notes or change medicines

### With `GEMINI_API_KEY`

- Prescription photo upload: accepts JPG, PNG, WEBP; resized to 1600 px before upload
- Gemini Flash parses all medicines from the image and reads them back for confirmation
- Confirm yes to save, or dismiss to discard
- Automatic one retry after 3 seconds on a 503 capacity error
- Note: live upload testing was blocked by free-tier Gemini capacity limits during development; the full flow is wired and confirmed in Docker logs

### With `SARVAM_API_KEY`

- Server-side Bulbul v2 TTS for languages that have no browser voice on the device
- Covers Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Malayalam

### Voice fallback chain (applied in order)

1. Browser voice matching the selected language (exact or prefix match)
2. Sarvam Bulbul v2 via `/api/tts` if `SARVAM_API_KEY` is set
3. English browser voice with a one-line note, for example: "Voice in Tamil isn't available on this device yet. Speaking in English."
4. Text shown on screen, speech skipped (last resort if no English voice is found)

---

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. The SQLite database is created at `./data/bolo-dawa.db`.

---

## Architecture

```
src/
├── app/
│   ├── page.tsx                   # Login screen
│   ├── setup/page.tsx             # Language picker
│   ├── home/page.tsx              # Main voice interface
│   └── api/
│       ├── auth/                  # Login, logout, session, language change
│       ├── medicines/             # Medicine list and confirmation
│       ├── diary/                 # Health diary entries
│       ├── prescriptions/parse/   # Gemini prescription parsing
│       └── tts/                   # Sarvam Bulbul v2 TTS
├── components/
│   ├── MedicineCard.tsx           # Coloured medicine card with speaker button
│   └── Disclaimer.tsx             # Always-visible disclaimer
└── lib/
    ├── db.ts                      # SQLite schema and seed
    ├── session.ts                 # JWT session in HTTP-only cookie
    ├── translations.ts            # 9-language UI strings and speech prompts
    └── voice-logic.ts             # Intent detection and response building
```

**Storage:** SQLite (better-sqlite3) in a Docker named volume (`db-data`).
**Auth:** Signed JWT in an HTTP-only cookie, 24-hour TTL, secret from `SESSION_SECRET`.
**Voice (keyless):** Web Speech API for speech recognition, `speechSynthesis` for TTS with explicit voice selection per language.

---

## Build order

- [x] Step 1: Docker setup, login screen, demo seed
- [x] Step 2: Keyless voice Q&A with seeded medicine schedule
- [x] Step 3: 9-language UI, translations, language picker at setup
- [x] Step 4: Medicine cards with speaker buttons, numbered list read-aloud
- [x] Step 5: Health diary: speak, confirm, save with timestamp
- [x] Step 6: Doctor report and nearby pharmacy/hospital search with spoken guidance
- [x] Step 7: Read-only caregiver view
- [x] Step 8: No-em-dash rule and CI enforcement
- [x] Step 9: Prescription upload with Gemini: 1600 px resize, parse, confirmation flow, structured errors
- [x] Step 10: Gemini 503 retry (3-second wait), server-side logging
- [x] Step 11: Explicit TTS voice selection, Sarvam Bulbul v2 fallback, English voice fallback with note
- [ ] Step 12: Dose logging with timestamps and missed-dose tracking
- [ ] Step 13: Refill reminders via browser notifications
- [ ] Step 14: Saaras STT for sharper Indian-language speech recognition

---

## Known limits

**Device voices.** Browser TTS voice availability varies by device. Most Windows and Android devices ship with only English voices by default; Tamil, Kannada, and other Indian-language voices require manually installed OS language packs. The app falls back to Sarvam (if the key is set) or to an English browser voice with a note, so it never stops working.

**Gemini capacity.** The free tier of the Gemini API returns 503 errors during peak hours. The app retries once after 3 seconds. If prescription parsing still fails, waiting a minute and retrying usually succeeds.

**Speech recognition quality.** Web Speech API recognition in Indian languages depends on Chrome's on-device model, which is English-first. Hindi recognition is reasonable in a quiet room; other languages benefit from slower, clearer speech.

---

## Next

- Dose logging with timestamps and missed-dose tracking
- Refill reminders via browser notifications
- Saaras STT integration for sharper Indian-language speech recognition
- Offline support: PWA caching for voice Q&A without internet
- Android home-screen packaging (TWA or Capacitor)
