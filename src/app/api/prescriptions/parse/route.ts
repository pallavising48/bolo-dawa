import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const PROMPT = `You are a medical prescription reader for Indian patients.
Extract all medicines from this prescription image.
Return ONLY a valid JSON array (no markdown, no extra text) with this structure per medicine:

[{"name":"...","purpose":"...","dose":"...","morning":true,"afternoon":false,"night":true,"after_food":true,"duration":"...","confidence":{"name":"high","purpose":"medium","dose":"high","timing":"high","after_food":"high","duration":"low"}}]

Rules:
- name: Include brand name and strength (e.g. "Metformin 500mg")
- purpose: Choose the BEST match from EXACTLY these categories: "Diabetes (sugar) medicine", "Blood pressure medicine", "Cholesterol medicine", "Stomach / acidity medicine", "Thyroid medicine", "Pain medicine", "Antibiotic", "Vitamin / supplement". If none fit, write a simple 3-5 word English description.
- dose: e.g. "1 tablet", "2 tablets", "5ml", "1 sachet"
- morning/afternoon/night: true if prescribed at that time (BD = morning+night, TDS = all three, OD = morning only)
- after_food: true if after food, false if before food (default true if unclear)
- duration: "30 days", "Ongoing", "As needed", "8 weeks", etc. Use "Ongoing" if not specified.
- confidence: "high" if clearly readable, "medium" if somewhat clear, "low" if guessed or unclear
- Return [] if the image is not a medical prescription or cannot be read at all.`;

export async function GET() {
  return NextResponse.json({ available: !!process.env.GEMINI_API_KEY });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "key_not_set" }, { status: 503 });

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const file = formData.get("image") as File | null;
  if (!file) return NextResponse.json({ error: "No image" }, { status: 400 });

  const bytes = await file.arrayBuffer();
  const base64 = Buffer.from(bytes).toString("base64");
  const mimeType = file.type || "image/jpeg";

  let geminiRes: Response;
  try {
    geminiRes = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [
          { text: PROMPT },
          { inline_data: { mime_type: mimeType, data: base64 } },
        ]}],
        generationConfig: { response_mime_type: "application/json", temperature: 0.1 },
      }),
    });
  } catch (err) {
    console.error("[Gemini] Network error:", err);
    return NextResponse.json({ error: "network_error" }, { status: 500 });
  }

  if (!geminiRes.ok) {
    const errText = await geminiRes.text();
    console.error("[Gemini] API error:", geminiRes.status, errText);
    return NextResponse.json({ error: "gemini_error" }, { status: 500 });
  }

  const data = await geminiRes.json();
  const rawText: string | undefined = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!rawText) return NextResponse.json({ error: "empty_response" }, { status: 500 });

  let medicines: unknown;
  try {
    medicines = JSON.parse(rawText);
  } catch {
    const match = rawText.match(/\[[\s\S]*\]/);
    if (!match) return NextResponse.json({ error: "parse_error" }, { status: 500 });
    try { medicines = JSON.parse(match[0]); } catch {
      return NextResponse.json({ error: "parse_error" }, { status: 500 });
    }
  }

  if (!Array.isArray(medicines) || medicines.length === 0)
    return NextResponse.json({ error: "unreadable" }, { status: 422 });

  return NextResponse.json({ medicines });
}
