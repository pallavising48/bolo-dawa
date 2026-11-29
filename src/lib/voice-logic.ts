import type { Medicine } from "./db";
import { t, type LangCode } from "./translations";

export type TimePeriod = "morning" | "afternoon" | "night";

export function getTimePeriod(): TimePeriod {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 18) return "afternoon";
  return "night";
}

export type Intent =
  | "current"
  | "morning"
  | "afternoon"
  | "night"
  | "all"
  | "diary"
  | "report"
  | "nearby"
  | "unknown";

export function detectIntent(text: string): Intent {
  const low = text.toLowerCase();

  // Nearby / lab search
  if (
    /paas\s*mein|kahan\s*hoga|lab\s*kahan|hospital|pharmacy|dawai\s*ki\s*dukan|test\s*kahan|nearby|near\s*me/.test(
      low
    )
  )
    return "nearby";

  // Doctor report
  if (/report|doctor\s*ke\s*liye|prescription\s*summary/.test(low))
    return "report";

  // Diary / health note
  if (
    /diary|likh\s*do|note\s*kar|feel|hua|lag\s*raha|takleef|dard|bukhar|healthy|theek|bimaar|chhati|saans|sir\s*dard|pet|ulti/.test(
      low
    )
  )
    return "diary";

  // All medicines list
  if (/sab\s*(dawa|goli)|saari|poori\s*list|all\s*med/.test(low)) return "all";

  // Specific time queries
  if (/subah|morning/.test(low) && !/abhi/.test(low)) return "morning";
  if (/dopahar|dupahr|afternoon/.test(low) && !/abhi/.test(low))
    return "afternoon";
  if (/raat|night|shaam|evening/.test(low) && !/abhi/.test(low)) return "night";

  // Current time medicines (most common question)
  if (
    /kaunsi|kaun\s*si|kya\s*leni|kya\s*khani|abhi.*dawa|abhi.*goli|time\s*ki\s*dawa|dawa\s*ka\s*samay|which\s*med/.test(
      low
    )
  )
    return "current";

  return "unknown";
}

export interface VoiceResponse {
  text: string;
  meds: Medicine[];
  needsDiaryConfirm?: boolean;
  nearbyQuery?: string;
  showReport?: boolean;
}

export function buildResponse(
  intent: Intent,
  raw: string,
  medicines: Medicine[],
  lang: string
): VoiceResponse {
  const tr = t(lang);
  const time = getTimePeriod();

  const medsForTime = (tp: TimePeriod) =>
    medicines.filter((m) => {
      if (!m.confirmed) return false;
      if (tp === "morning") return m.morning;
      if (tp === "afternoon") return m.afternoon;
      return m.night;
    });

  switch (intent) {
    case "current": {
      const meds = medsForTime(time);
      if (meds.length === 0)
        return { text: tr.no_medicines_now, meds: [] };

      const timeName = tr[time];
      const prefix = tr.current_prefix.replace("{time}", timeName);
      const lines = meds
        .map(
          (m) =>
            `${m.name} — ${m.purpose_local}, ${m.after_food ? tr.after_food : tr.before_food}`
        )
        .join(". ");
      return { text: `${prefix} ${lines}.`, meds };
    }

    case "morning": {
      const meds = medsForTime("morning");
      if (meds.length === 0)
        return { text: `${tr.morning}: ${tr.no_medicines_now}`, meds: [] };
      const lines = meds
        .map(
          (m) =>
            `${m.name} (${m.purpose_local}), ${m.after_food ? tr.after_food : tr.before_food}`
        )
        .join(". ");
      return { text: `${tr.morning} ki dawa: ${lines}.`, meds };
    }

    case "afternoon": {
      const meds = medsForTime("afternoon");
      if (meds.length === 0)
        return { text: `${tr.afternoon}: ${tr.no_medicines_now}`, meds: [] };
      const lines = meds
        .map(
          (m) =>
            `${m.name} (${m.purpose_local}), ${m.after_food ? tr.after_food : tr.before_food}`
        )
        .join(". ");
      return { text: `${tr.afternoon} ki dawa: ${lines}.`, meds };
    }

    case "night": {
      const meds = medsForTime("night");
      if (meds.length === 0)
        return { text: `${tr.night}: ${tr.no_medicines_now}`, meds: [] };
      const lines = meds
        .map(
          (m) =>
            `${m.name} (${m.purpose_local}), ${m.after_food ? tr.after_food : tr.before_food}`
        )
        .join(". ");
      return { text: `${tr.night} ki dawa: ${lines}.`, meds };
    }

    case "all": {
      if (medicines.length === 0)
        return { text: tr.no_medicines_now, meds: [] };
      const lines = medicines
        .filter((m) => m.confirmed)
        .map((m) => `${m.name} — ${m.purpose_local}`)
        .join(". ");
      return { text: lines + ".", meds: medicines.filter((m) => m.confirmed) };
    }

    case "diary":
      return {
        text: tr.diary_confirm.replace("{text}", raw),
        meds: [],
        needsDiaryConfirm: true,
      };

    case "report":
      return { text: tr.report_ready, meds: [], showReport: true };

    case "nearby": {
      const query = encodeURIComponent(raw || "diagnostic lab near me");
      return {
        text: tr.nearby_text,
        meds: [],
        nearbyQuery: `https://www.google.com/maps/search/?api=1&query=${query}`,
      };
    }

    default:
      return { text: tr.unclear, meds: [] };
  }
}

/** Confirm yes variants across all supported languages */
export function isYes(text: string): boolean {
  const low = text.toLowerCase().trim();
  return /^(haan|ha|han|yes|haan\s*ji|theek\s*hai|bilkul|zaroor|okay|ok|sure|हाँ|हां|ہاں|হ্যাঁ|होय|అవును|ஆம்|હા|ಹೌದು|അതെ)/.test(
    low
  );
}

export function isNo(text: string): boolean {
  const low = text.toLowerCase().trim();
  return /^(nahi|na|no|nahi\s*ji|mat|नहीं|नही|না|नाही|కాదు|இல்லை|ના|ಇಲ್ಲ|ഇല്ല)/.test(
    low
  );
}
