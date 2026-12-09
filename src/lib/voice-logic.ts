import type { Medicine } from "./db";
import { t, T, PURPOSE_MAP, type LangCode } from "./translations";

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

// Build multi-script time-word patterns from all translations (auto-updates when languages change)
const ALL_MORNING = Object.values(T).map((x) => x.morning).join("|");
const ALL_AFTERNOON = Object.values(T).map((x) => x.afternoon).join("|");
const ALL_NIGHT = Object.values(T).map((x) => x.night).join("|");

const MORNING_RE = new RegExp(`subah|morning|prAtah|${ALL_MORNING}`, "i");
const AFTERNOON_RE = new RegExp(`dopahar|dupahr|afternoon|${ALL_AFTERNOON}`, "i");
const NIGHT_RE = new RegExp(`raat|night|shaam|evening|${ALL_NIGHT}`, "i");

// "right now / immediately" markers across all scripts
const NOW_RE = /abhi|अभी|এখন|आत्ता|ఇప్పుడు|இப்போது|અત્યારે|ಈಗ|ഇപ്പോള്/;

// Nearby intent: labs, hospitals, pharmacies, blood tests
const NEARBY_RE = new RegExp(
  "paas\\s*mein|kahan\\s*hoga|lab\\s*kahan|hospital|pharmacy|dawai\\s*ki\\s*dukan|test\\s*kahan|nearby|near\\s*me" +
  "|\\blabs?\\b|blood\\s*test|which\\s*test|diagnostic|check\\s*-?\\s*up|x\\s*-?\\s*ray|\\bscan\\b|kaun\\s*sa\\s*lab|kaunsi\\s*lab|kahan\\s*(jaun|jaau|jaaun|karwau|karwaun)|j[aā]+nch|khoon\\s*ki" +
  "|पास\\s*में|कहाँ\\s*होगा|कहां\\s*होगा|लैब|अस्पताल|फार्मेसी|टेस्ट\\s*कहाँ|नड़ीदीक|ब्लड\\s*टेस्ट|जाँच\\s*कहाँ|खून\\s*की\\s*जाँच" +
  "|কাছে|ল্যাব|হাসপাতাল|ফার্মেসি|রক্ত\\s*পরীক্ষা" +
  "|जवळ|दवाखाना|रक्त\\s*तपासणी" +
  "|ఆసుపత్రి|పరీక్ష" +
  "|அருகில்|மருத்துவமனை|பரிசோதனை" +
  "|ಹತ್ತಿರ|ಆಸ್ಪತ್ರೆ" +
  "|അടുത്ത്|ആശുപത്രി"
);

// Report intent
const REPORT_RE = new RegExp(
  "report|doctor\\s*ke\\s*liye|prescription\\s*summary" +
  "|रिपोर्ट|डॉक्टर\\s*के\\s*लिए|डॉक्टर|प्रेस्क्रिप्शन" +
  "|রিপোর্ট|ডাক্তার" +
  "|अहवाल|डॉक्टरांसाठी" +
  "|నివేదిక|డాక్టర్" +
  "|அறிக்கை|மருத்துவர்" +
  "|ರಿಪೋರ್ಟ್|ವೈದ್ಯ" +
  "|റിപ്പോർട്റ്|ഡോക്ടർ"
);

// Diary intent: symptoms and health notes
const DIARY_RE = new RegExp(
  "diary|likh\\s*do|note\\s*kar|feel|hua|lag\\s*raha|takleef|dard|bukhar|healthy|theek|bimaar|chhati|saans|sir\\s*dard|pet|ulti" +
  "|डायरी|लिख\\s*दो|नोट\\s*कर|महसूस|दर्द|बुखार|सर\\s*दर्द|सिर\\s*दर्द|पेट\\s*दर्द|उल्टी|सांस|छाती|तकलीफ|बीमार|थकान|थका" +
  "|ডায়েরি|মাথাব্যথা|জ্বর|বমি" +
  "|डोकेदुखी|ताप" +
  "|తలనొప్పి|జ్వరం" +
  "|தலைவலி|காய்ச்சல்" +
  "|ತಲೆ\\s*ನೋವು|ಜ್ವರ" +
  "|തലവേദന|പനി"
);

// All medicines intent
const ALL_RE = new RegExp(
  "sab\\s*(dawa|goli)|saari|poori\\s*list|all\\s*med" +
  "|सब\\s*(दवा|दवाइयाँ|दवाएँ|गोली)|सारी|सभी\\s*दवा|पूरी\\s*लिस्ट|सब\\s*दवाइयाँ" +
  "|সব\\s*ওষুধ|সকল\\s*ওষুধ|সমস্ত\\s*ওষুধ" +
  "|सर्व\\s*औषध|सगळी\\s*औषधे" +
  "|అన్ని\\s*మందులు" +
  "|எல்லா\\s*மருந்து" +
  "|ಎಲ್ಲ\\s*ಔಷಧ" +
  "|എല്ലാ\\s*മരുന്ന്"
);

// Current intent: which medicine right now
const CURRENT_RE = new RegExp(
  "kaunsi|kaun\\s*si|kya\\s*leni|kya\\s*khani|abhi.*dawa|abhi.*goli|time\\s*ki\\s*dawa|dawa\\s*ka\\s*samay|which\\s*med" +
  "|कौन\\s*सी|क्या\\s*लेनी|क्या\\s*खानी|अभी.*दवा|अभी.*गोली|दवा\\s*का\\s*समय|अभी" +
  "|এখন.*ওষুধ|কোন.*ওষুধ" +
  "|आत्ता.*औषध|कोणती.*औषध" +
  "|ఇప్పుడు.*మందు|ఏ.*మందు" +
  "|இப்போது.*மருந்து|எந்த.*மருந்து" +
  "|ಈಗ.*ಔಷಧ|ಯಾವ.*ಔಷಧ" +
  "|ഇപ്പോള്.*മരുന്ന്"
);

export function detectIntent(text: string): Intent {
  const low = text.toLowerCase();

  if (NEARBY_RE.test(low)) return "nearby";
  if (REPORT_RE.test(low)) return "report";
  if (DIARY_RE.test(low)) return "diary";

  // "now/abhi" always means current time, checked before all-medicines so
  // "abhi kaunsi dawa" routes to current instead of all
  const hasNow = NOW_RE.test(low);
  if (hasNow) return "current";

  if (ALL_RE.test(low)) return "all";
  if (MORNING_RE.test(low)) return "morning";
  if (AFTERNOON_RE.test(low)) return "afternoon";
  if (NIGHT_RE.test(low)) return "night";

  if (CURRENT_RE.test(low)) return "current";

  return "unknown";
}

export interface VoiceResponse {
  text: string;
  meds: Medicine[];
  needsDiaryConfirm?: boolean;
  nearbyQuery?: string;
  showReport?: boolean;
  displayLines?: string[];
}

export function buildResponse(
  intent: Intent,
  raw: string,
  medicines: Medicine[],
  lang: string
): VoiceResponse {
  const tr = t(lang);
  const time = getTimePeriod();
  const lc = lang as LangCode;

  const purposeOf = (m: Medicine) =>
    PURPOSE_MAP[m.purpose]?.[lc] ?? m.purpose_local;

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

      const displayLines = meds.map(
        (m, i) =>
          `${i + 1}. ${m.name}, ${purposeOf(m)}, ${m.dose}, ${m.after_food ? tr.after_food : tr.before_food}`
      );

      const spokenLines = meds.map(
        (m) => `${m.name}, ${purposeOf(m)}, ${m.after_food ? tr.after_food : tr.before_food}`
      ).join(". ");

      return { text: `${prefix} ${spokenLines}.`, meds, displayLines };
    }

    case "morning": {
      const meds = medsForTime("morning");
      if (meds.length === 0)
        return { text: `${tr.morning}: ${tr.no_medicines_now}`, meds: [] };
      const displayLines = meds.map(
        (m, i) => `${i + 1}. ${m.name}, ${purposeOf(m)}, ${m.dose}, ${m.after_food ? tr.after_food : tr.before_food}`
      );
      const spoken = meds.map(
        (m) => `${m.name}, ${purposeOf(m)}, ${m.after_food ? tr.after_food : tr.before_food}`
      ).join(". ");
      return { text: `${tr.morning} ${tr.meds_of_time} ${spoken}.`, meds, displayLines };
    }

    case "afternoon": {
      const meds = medsForTime("afternoon");
      if (meds.length === 0)
        return { text: `${tr.afternoon}: ${tr.no_medicines_now}`, meds: [] };
      const displayLines = meds.map(
        (m, i) => `${i + 1}. ${m.name}, ${purposeOf(m)}, ${m.dose}, ${m.after_food ? tr.after_food : tr.before_food}`
      );
      const spoken = meds.map(
        (m) => `${m.name}, ${purposeOf(m)}, ${m.after_food ? tr.after_food : tr.before_food}`
      ).join(". ");
      return { text: `${tr.afternoon} ${tr.meds_of_time} ${spoken}.`, meds, displayLines };
    }

    case "night": {
      const meds = medsForTime("night");
      if (meds.length === 0)
        return { text: `${tr.night}: ${tr.no_medicines_now}`, meds: [] };
      const displayLines = meds.map(
        (m, i) => `${i + 1}. ${m.name}, ${purposeOf(m)}, ${m.dose}, ${m.after_food ? tr.after_food : tr.before_food}`
      );
      const spoken = meds.map(
        (m) => `${m.name}, ${purposeOf(m)}, ${m.after_food ? tr.after_food : tr.before_food}`
      ).join(". ");
      return { text: `${tr.night} ${tr.meds_of_time} ${spoken}.`, meds, displayLines };
    }

    case "all": {
      if (medicines.length === 0)
        return { text: tr.no_medicines_now, meds: [] };
      const confirmed = medicines.filter((m) => m.confirmed);
      const displayLines = confirmed.map(
        (m, i) => `${i + 1}. ${m.name}, ${purposeOf(m)}, ${m.dose}, ${m.after_food ? tr.after_food : tr.before_food}`
      );
      const spoken = confirmed.map((m) => `${m.name}, ${purposeOf(m)}`).join(". ");
      return { text: spoken + ".", meds: confirmed, displayLines };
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
  return /^(haan|ha|han|yes|haan\s*ji|theek\s*hai|bilkul|zaroor|okay|ok|sure|हाँ|हां|ہاں|হ্যাঁ|होय|అవును|ஆம்|હા|ಹೌದు|അതെ)/.test(low);
}

export function isNo(text: string): boolean {
  const low = text.toLowerCase().trim();
  return /^(nahi|na|no|nahi\s*ji|mat|नहीं|नही|না|नाही|కాదు|இல்லை|ના|ಇಲ್ಲ|ഇല്ല)/.test(low);
}
