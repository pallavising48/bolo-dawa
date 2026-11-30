import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";

const SARVAM_URL = "https://api.sarvam.ai/text-to-speech";

// Language codes supported by Sarvam Bulbul
const SARVAM_LANGS = new Set([
  "hi-IN", "bn-IN", "mr-IN", "te-IN", "ta-IN",
  "gu-IN", "kn-IN", "ml-IN", "od-IN", "pa-IN",
]);

export async function GET() {
  return NextResponse.json({ available: !!process.env.SARVAM_API_KEY });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "key_not_set" }, { status: 503 });

  const { text, lang } = await req.json() as { text: string; lang: string };

  if (!text || !lang) return NextResponse.json({ error: "missing_params" }, { status: 400 });
  if (!SARVAM_LANGS.has(lang)) return NextResponse.json({ error: "unsupported_lang" }, { status: 400 });

  // Sarvam has a ~500 char limit per request
  const truncated = text.slice(0, 490);

  console.log(`[Sarvam] TTS request: lang=${lang}, chars=${truncated.length}`);

  let sarvamRes: Response;
  try {
    sarvamRes = await fetch(SARVAM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": apiKey,
      },
      body: JSON.stringify({
        inputs: [truncated],
        target_language_code: lang,
        speaker: "meera",
        model: "bulbul:v2",
        pitch: 0,
        pace: 0.9,
        loudness: 1.5,
        speech_sample_rate: 22050,
        enable_preprocessing: true,
      }),
    });
  } catch (err) {
    console.error("[Sarvam] Network error:", err);
    return NextResponse.json({ error: "network_error" }, { status: 500 });
  }

  if (!sarvamRes.ok) {
    const errText = await sarvamRes.text();
    console.error(`[Sarvam] API error ${sarvamRes.status}:`, errText);
    return NextResponse.json({ error: "sarvam_error", detail: `HTTP ${sarvamRes.status}` }, { status: 500 });
  }

  const data = await sarvamRes.json();
  const audioB64: string | undefined = data.audios?.[0];
  if (!audioB64) {
    console.error("[Sarvam] Empty audio response:", JSON.stringify(data).slice(0, 300));
    return NextResponse.json({ error: "no_audio" }, { status: 500 });
  }

  console.log(`[Sarvam] Success: ${audioB64.length} base64 chars`);
  return NextResponse.json({ audio: audioB64 });
}
