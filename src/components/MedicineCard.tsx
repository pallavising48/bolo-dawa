"use client";

import type { Medicine } from "@/lib/db";
import { t, PURPOSE_MAP, SPEECH_LANG, type LangCode } from "@/lib/translations";

const COLORS = [
  "bg-orange-100 text-orange-700 border-orange-200",
  "bg-blue-100 text-blue-700 border-blue-200",
  "bg-green-100 text-green-700 border-green-200",
  "bg-purple-100 text-purple-700 border-purple-200",
  "bg-pink-100 text-pink-700 border-pink-200",
];

function colorFor(id: number) {
  return COLORS[id % COLORS.length];
}

function timingLabel(m: Medicine, lang: LangCode): string {
  const tr = t(lang);
  const times: string[] = [];
  if (m.morning) times.push(tr.morning);
  if (m.afternoon) times.push(tr.afternoon);
  if (m.night) times.push(tr.night);
  const food = m.after_food ? tr.after_food : tr.before_food;
  return times.join(" + ") + " · " + food;
}

function purposeLabel(m: Medicine, lang: LangCode): string {
  return PURPOSE_MAP[m.purpose]?.[lang] ?? m.purpose_local;
}

function doseLabel(m: Medicine, lang: LangCode): string {
  const tr = t(lang);
  if (m.dose === "1 tablet") return tr.one_tablet;
  return m.dose;
}

function durationLabel(m: Medicine, lang: LangCode): string | null {
  if (!m.duration) return null;
  const tr = t(lang);
  if (m.duration === "Ongoing") return tr.ongoing;
  if (m.duration === "As needed") return tr.as_needed;
  return m.duration;
}

function speakMedicine(m: Medicine, lang: LangCode) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const tr = t(lang);
  const purpose = purposeLabel(m, lang);
  const dose = doseLabel(m, lang);
  const timing = timingLabel(m, lang);
  const dur = durationLabel(m, lang);
  const text = `${m.name}. ${purpose}. ${dose}. ${timing}${dur ? `. ${dur}` : ""}.`;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = SPEECH_LANG[lang as LangCode] ?? "hi-IN";
  utt.rate = 0.85;
  window.speechSynthesis.speak(utt);
}

export default function MedicineCard({ medicine: m, lang }: { medicine: Medicine; lang: LangCode }) {
  const color = colorFor(m.id);
  const initial = m.name.charAt(0).toUpperCase();
  const dur = durationLabel(m, lang);

  return (
    <div className={`flex items-start gap-3 p-4 rounded-2xl border-2 ${color} shadow-sm`}>
      {/* Avatar */}
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shrink-0 ${color}`}
        style={{ background: "rgba(255,255,255,0.6)" }}
      >
        {initial}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-bold text-lg leading-tight">{m.name}</p>
        <p className="text-sm opacity-80 mt-0.5">{purposeLabel(m, lang)}</p>
        <p className="text-xs opacity-70 mt-1 font-medium">
          {doseLabel(m, lang)} · {timingLabel(m, lang)}
        </p>
        {dur && (
          <p className="text-xs opacity-60 mt-0.5">📅 {dur}</p>
        )}
      </div>

      {/* Speaker button */}
      <button
        onClick={() => speakMedicine(m, lang)}
        className="w-9 h-9 rounded-full bg-white bg-opacity-70 flex items-center justify-center text-base hover:bg-opacity-100 active:scale-95 transition-transform shrink-0 mt-1"
        aria-label="Speak medicine details"
      >
        🔊
      </button>
    </div>
  );
}
