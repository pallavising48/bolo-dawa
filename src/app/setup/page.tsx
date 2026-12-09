"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ALL_LANGS, LANG_NAMES, SPEECH_LANG, T, type LangCode } from "@/lib/translations";

const SAMPLE_TEXTS: Record<LangCode, string> = {
  hi: "नमस्ते! मैं बोलो दवा हूँ।",
  bn: "নমস্কার! আমি বলো দাওয়া।",
  mr: "नमस्ते! मी बोलो दवा आहे.",
  te: "నమస్కారం! నేను బోలో దవా.",
  ta: "வணக்கம்! நான் போலோ தவா.",
  gu: "નમસ્તે! હું બોલો દવા છું.",
  kn: "ನಮಸ್ಕಾರ! ನಾನು ಬೋಲೋ ದವಾ.",
  ml: "നമസ്കാരം! ഞാൻ ബോലോ ദവ.",
  en: "Hello! I am Bolo Dawa.",
};

export default function SetupPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<LangCode>("hi");
  const [saving, setSaving] = useState(false);
  const tr = T[selected];

  function playSample(lang: LangCode, e: React.MouseEvent) {
    e.stopPropagation();
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(SAMPLE_TEXTS[lang]);
    utt.lang = SPEECH_LANG[lang];
    utt.rate = 0.9;
    window.speechSynthesis.speak(utt);
  }

  async function handleContinue() {
    setSaving(true);
    try {
      const res = await fetch("/api/auth/language", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: selected }),
      });
      if (!res.ok) {
        console.error("[Setup] language save failed:", res.status);
        setSaving(false);
        return;
      }
      router.push("/home");
    } catch {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white px-4 pb-10 pt-10">
      <div className="flex flex-col items-center mb-8">
        <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center shadow-lg mb-3">
          <span className="text-3xl">💊</span>
        </div>
        <h1 className="text-2xl font-bold text-orange-600">Bolo Dawa</h1>
        <p className="text-base text-gray-600 mt-2 text-center">{tr.choose_language}</p>
        <p className="text-xs text-gray-400 mt-1 text-center">{tr.tap_to_hear}</p>
      </div>

      <div className="w-full max-w-sm mx-auto space-y-2 flex-1">
        {ALL_LANGS.map((lang) => {
          const isSelected = lang === selected;
          const rowTr = T[lang];
          return (
            <div key={lang}>
              <button
                onClick={() => setSelected(lang)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 text-left transition-all ${
                  isSelected
                    ? "border-orange-400 bg-orange-50 shadow-sm"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  {isSelected ? (
                    <span className="text-orange-500 w-5 text-center">✓</span>
                  ) : (
                    <span className="w-5" />
                  )}
                  <span className="text-lg font-medium text-gray-800">
                    {LANG_NAMES[lang]}
                  </span>
                </div>
                <button
                  onClick={(e) => playSample(lang, e)}
                  className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 hover:bg-orange-200 active:scale-95 transition-transform shrink-0"
                  aria-label="Play sample"
                >
                  🔊
                </button>
              </button>

              {/* Inline Continue button appears directly below the selected row */}
              {isSelected && (
                <button
                  onClick={handleContinue}
                  disabled={saving}
                  className="btn-primary w-full mt-1 py-3 text-base"
                >
                  {saving ? "..." : rowTr.continue_btn}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
