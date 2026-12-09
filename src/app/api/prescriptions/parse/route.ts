import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent";

const PROMPT = `You are a medical prescription reader for Indian patients.
Extract all medicines from this prescription image.
Return ONLY a valid JSON array (no markdown, no extra text, no code fences) with this structure per medicine:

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

function stripCodeFences(text: string): string {
  return text
    .replace(/^```[a-z]*\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
}

export async function GET() {
  return NextResponse.json({ available: !!process.env.GEMINI_API_KEY });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("[Gemini] GEMINI_API_KEY is not set in environment");
    return NextResponse.json({ error: "key_not_set" }, { status: 503 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch (err) {
    console.error("[Gemini] Failed to parse form data:", err);
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const file = formData.get("image") as File | null;
  if (!file) return NextResponse.json({ error: "no_image" }, { status: 400 });

  console.log(`[Gemini] Received image: ${file.name}, size=${file.size}, type=${file.type}`);

  const bytes = await file.arrayBuffer();
  const base64 = Buffer.from(bytes).toString("base64");
  const mimeType = file.type || "image/jpeg";

  const geminiBody = JSON.stringify({
    contents: [{ parts: [
      { text: PROMPT },
      { inline_data: { mime_type: mimeType, data: base64 } },
    ]}],
    generationConfig: {
      response_mime_type: "application/json",
      temperature: 0.1,
    },
  });

  async function callGemini(): Promise<Response> {
    return fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: geminiBody,
      // Fail in 45 seconds instead of hanging, so the user hears a clear message
      signal: AbortSignal.timeout(45000),
    });
  }

  let geminiRes: Response;
  try {
    geminiRes = await callGemini();
    if (geminiRes.status === 503 || geminiRes.status === 429) {
      console.log(`[Gemini] ${geminiRes.status} on first attempt, retrying after 3s...`);
      await new Promise((r) => setTimeout(r, 3000));
      geminiRes = await callGemini();
    }
  } catch (err) {
    console.error("[Gemini] Network error:", err);
    return NextResponse.json({ error: "network_error", detail: String(err) }, { status: 500 });
  }

  if (!geminiRes.ok) {
    const errText = await geminiRes.text();
    console.error(`[Gemini] API error ${geminiRes.status}:`, errText);
    return NextResponse.json(
      { error: "gemini_error", detail: `HTTP ${geminiRes.status}`, hint: errText.slice(0, 300) },
      { status: 500 }
    );
  }

  const data = await geminiRes.json();
  const rawText: string | undefined = data.candidates?.[0]?.content?.parts?.[0]?.text;

  console.log("[Gemini] Raw response:", rawText?.slice(0, 500));

  if (!rawText) {
    const finishReason = data.candidates?.[0]?.finishReason;
    console.error("[Gemini] Empty response, finishReason:", finishReason, JSON.stringify(data).slice(0, 500));
    return NextResponse.json({ error: "empty_response", detail: finishReason }, { status: 500 });
  }

  const cleaned = stripCodeFences(rawText);
  let medicines: unknown;
  try {
    medicines = JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\[[\s\S]*\]/);
    if (!match) {
      console.error("[Gemini] Cannot find JSON array in:", cleaned.slice(0, 300));
      return NextResponse.json({ error: "parse_error", detail: cleaned.slice(0, 200) }, { status: 500 });
    }
    try {
      medicines = JSON.parse(match[0]);
    } catch (err2) {
      console.error("[Gemini] JSON parse failed:", err2, match[0].slice(0, 300));
      return NextResponse.json({ error: "parse_error", detail: String(err2) }, { status: 500 });
    }
  }

  if (!Array.isArray(medicines) || medicines.length === 0) {
    console.log("[Gemini] Returned empty or non-array:", medicines);
    return NextResponse.json({ error: "unreadable" }, { status: 422 });
  }

  console.log(`[Gemini] Parsed ${(medicines as unknown[]).length} medicines`);
  return NextResponse.json({ medicines });
}
