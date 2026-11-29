"use client";

import type { Medicine } from "@/lib/db";
import { t, type LangCode } from "@/lib/translations";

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

export default function MedicineCard({ medicine: m, lang }: { medicine: Medicine; lang: LangCode }) {
  const color = colorFor(m.id);
  const initial = m.name.charAt(0).toUpperCase();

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
        <p className="text-sm opacity-80 mt-0.5">{m.purpose_local}</p>
        <p className="text-xs opacity-70 mt-1 font-medium">{m.dose} · {timingLabel(m, lang)}</p>
        {m.duration && (
          <p className="text-xs opacity-60 mt-0.5">📅 {m.duration}</p>
        )}
      </div>
    </div>
  );
}
