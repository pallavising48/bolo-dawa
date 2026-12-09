"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { Medicine } from "@/lib/db";
import { t, SPEECH_LANG, type LangCode } from "@/lib/translations";
import { detectIntent, buildResponse, getTimePeriod, isYes, isNo, type VoiceResponse } from "@/lib/voice-logic";
import MedicineCard from "@/components/MedicineCard";
import Disclaimer from "@/components/Disclaimer";

interface User {
  id: number;
  name: string;
  language: string;
  role: string;
}

interface ParsedMed {
  name: string;
  purpose: string;
  dose: string;
  morning: boolean;
  afternoon: boolean;
  night: boolean;
  after_food: boolean;
  duration: string;
  confidence: {
    name: "high" | "medium" | "low";
    purpose: "high" | "medium" | "low";
    dose: "high" | "medium" | "low";
    timing: "high" | "medium" | "low";
    after_food: "high" | "medium" | "low";
    duration: "high" | "medium" | "low";
  };
}

type AppStatus =
  | "idle"
  | "listening"
  | "processing"
  | "speaking"
  | "confirming_diary"
  | "error";

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [status, setStatus] = useState<AppStatus>("idle");
  const [responseText, setResponseText] = useState("");
  const [responseMeds, setResponseMeds] = useState<Medicine[]>([]);
  const [pendingDiary, setPendingDiary] = useState("");
  const [pendingNearby, setPendingNearby] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [heardText, setHeardText] = useState("");
  const [errorText, setErrorText] = useState("");
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [keyboardText, setKeyboardText] = useState("");
  const [failedListens, setFailedListens] = useState(0);
  const [showAllMeds, setShowAllMeds] = useState(false);
  const [diaryEntries, setDiaryEntries] = useState<Array<{ id: number; created_at: string; user_text: string }>>([]);
  const [showDiary, setShowDiary] = useState(false);

  const [responseLines, setResponseLines] = useState<string[]>([]);

  const [uploadPhase, setUploadPhase] = useState<"idle" | "reading" | "confirming" | "saving">("idle");
  const [geminiEnabled, setGeminiEnabled] = useState<boolean | null>(null);
  const [sarvamEnabled, setSarvamEnabled] = useState<boolean>(false);
  const [parsedMeds, setParsedMeds] = useState<ParsedMed[]>([]);
  const [uploadChecked, setUploadChecked] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastResponseRef = useRef("");
  const lastSpeakRef = useRef<{ text: string; time: number }>({ text: "", time: 0 });
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const responseAreaRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  // Scroll only the answer area. scrollIntoView also scrolled the page itself,
  // which pushed the mic out of view when a panel opened.
  function scrollAnswerIntoView() {
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }
  // Use refs for values accessed inside recognition callbacks (avoid stale closures)
  const statusRef = useRef<AppStatus>("idle");
  const pendingDiaryRef = useRef("");

  // Keep refs in sync with state
  useEffect(() => { statusRef.current = status; }, [status]);
  useEffect(() => { pendingDiaryRef.current = pendingDiary; }, [pendingDiary]);

  const lang = (user?.language ?? "hi") as LangCode;
  const tr = t(lang);
  const speechLang = SPEECH_LANG[lang] ?? "hi-IN";

  // Load browser voices and keep ref up to date
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    function populateVoices() {
      const v = window.speechSynthesis.getVoices();
      if (v.length) {
        voicesRef.current = v;
        console.log("[TTS] Voices loaded:", v.map(x => `${x.name}(${x.lang})`).join(", "));
      }
    }
    window.speechSynthesis.onvoiceschanged = populateVoices;
    populateVoices();
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  // Load user and medicines on mount
  useEffect(() => {
    (async () => {
      const meRes = await fetch("/api/auth/me");
      if (!meRes.ok) {
        router.push("/");
        return;
      }
      const { user: u } = await meRes.json();
      setUser(u);

      const medRes = await fetch("/api/medicines");
      if (medRes.ok) {
        const { medicines: m } = await medRes.json();
        setMedicines(m);
      }

      const [gcRes, ttsRes] = await Promise.all([
        fetch("/api/prescriptions/parse"),
        fetch("/api/tts"),
      ]);
      if (gcRes.ok) {
        const { available } = await gcRes.json();
        setGeminiEnabled(available);
      }
      if (ttsRes.ok) {
        const { available } = await ttsRes.json();
        setSarvamEnabled(available);
      }
    })();
  }, [router]);

  // Greet user once medicines are loaded
  useEffect(() => {
    if (!user || medicines.length === 0) return;
    const greeting = tr.greeting.replace("{name}", user.name);
    setTimeout(() => speak(greeting), 600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, medicines.length]);

  // Auto-speak medicine list when panel opens
  useEffect(() => {
    if (!showAllMeds || !user) return;
    const confirmed = medicines.filter((m) => m.confirmed);
    if (confirmed.length === 0) return;
    const names = confirmed.map((m) => m.name).join(", ");
    speak(`${tr.open_meds} ${names}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showAllMeds]);

  // Scroll response area into view after any new answer
  useEffect(() => {
    if (responseText || responseLines.length > 0) {
      scrollAnswerIntoView();
    }
  }, [responseText, responseLines.length]);

  function cleanForSpeech(text: string): string {
    return text
      .replace(/\p{Extended_Pictographic}/gu, "")
      .replace(/\u2014/g, ",")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  // Plays a browser utterance. Status returns to idle when it ends, errors or is
  // cut off (Chrome sometimes never fires onend), so the mic can't get stuck.
  function playUtterance(utt: SpeechSynthesisUtterance, onEnd?: () => void) {
    synthRef.current = utt;
    let done = false;
    const finish = () => {
      if (done || synthRef.current !== utt) return;
      done = true;
      clearTimeout(safety);
      setStatus("idle");
      if (onEnd) onEnd();
    };
    // Safety net: about 1 second per 8 characters at rate 0.88, plus 4 seconds
    const safety = setTimeout(finish, 4000 + (utt.text.length / 8) * 1000);
    utt.onend = finish;
    utt.onerror = finish;
    window.speechSynthesis.speak(utt);
  }

  async function speak(rawText: string, onEnd?: () => void) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const cleanText = cleanForSpeech(rawText);
    const now = Date.now();
    if (cleanText === lastSpeakRef.current.text && now - lastSpeakRef.current.time < 2000) {
      // Same line already playing: don't restart it, but never leave the mic stuck
      if (statusRef.current === "processing") setStatus(window.speechSynthesis.speaking ? "speaking" : "idle");
      if (onEnd && !window.speechSynthesis.speaking) onEnd();
      return;
    }
    lastSpeakRef.current = { text: cleanText, time: now };

    // Stop any ongoing speech or Sarvam audio
    window.speechSynthesis.cancel();
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }

    setResponseText(rawText);
    lastResponseRef.current = rawText;
    setStatus("speaking");

    // Find a browser voice that actually matches this language
    const voices = voicesRef.current;
    const voice = voices.find(v => v.lang === speechLang)
      ?? voices.find(v => v.lang.startsWith(speechLang.split("-")[0]));

    console.log(`[TTS] lang=${speechLang}, voices=${voices.length}, picked=${voice?.name ?? "none"}, sarvam=${sarvamEnabled}`);

    if (voice) {
      const utt = new SpeechSynthesisUtterance(cleanText);
      utt.lang = speechLang;
      utt.voice = voice;
      utt.rate = 0.88;
      utt.pitch = 1.0;
      playUtterance(utt, onEnd);
      return;
    }

    // No browser voice: try Sarvam (non-English only)
    if (sarvamEnabled && lang !== "en") {
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: cleanText, lang: speechLang }),
        });
        if (res.ok) {
          const { audio: audioB64 } = await res.json();
          const audio = new Audio(`data:audio/wav;base64,${audioB64}`);
          audioRef.current = audio;
          const finish = () => {
            if (audioRef.current !== audio) return;
            audioRef.current = null;
            setStatus("idle");
            if (onEnd) onEnd();
          };
          audio.onended = finish;
          audio.onerror = finish;
          audio.play().catch(finish);
          return;
        }
        console.error("[TTS] Sarvam failed:", res.status);
      } catch (err) {
        console.error("[TTS] Sarvam error:", err);
      }
    }

    // No browser voice and no Sarvam: fall back to English voice
    const LANG_NAMES: Partial<Record<LangCode, string>> = {
      hi: "Hindi", bn: "Bengali", mr: "Marathi", te: "Telugu",
      ta: "Tamil", gu: "Gujarati", kn: "Kannada", ml: "Malayalam",
    };

    if (lang !== "en") {
      const langName = LANG_NAMES[lang] ?? lang;
      setErrorText(`Voice in ${langName} isn't available on this device yet. Speaking in English.`);

      const engVoice = voices.find(v => v.lang === "en-US")
        ?? voices.find(v => v.lang === "en-GB")
        ?? voices.find(v => v.lang.startsWith("en"));

      if (engVoice) {
        const utt = new SpeechSynthesisUtterance(cleanText);
        utt.lang = "en-US";
        utt.voice = engVoice;
        utt.rate = 0.88;
        utt.pitch = 1.0;
        playUtterance(utt, onEnd);
        return;
      }
    }

    setStatus("idle");
    if (onEnd) onEnd();
  }

  function clearResponse() {
    setResponseText("");
    setResponseLines([]);
    setResponseMeds([]);
    setPendingNearby("");
  }

  function stopSpeaking() {
    synthRef.current = null;
    window.speechSynthesis.cancel();
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
  }

  function clearAll() {
    stopSpeaking();
    if (statusRef.current === "speaking" || statusRef.current === "confirming_diary") setStatus("idle");
    clearResponse();
    setShowAllMeds(false);
    setShowReport(false);
    setShowDiary(false);
  }

  function replayLast() {
    if (lastResponseRef.current) speak(lastResponseRef.current);
  }

  const startListening = useCallback(() => {
    if (typeof window === "undefined") return;
    const SR =
      (window as typeof window & { SpeechRecognition?: typeof SpeechRecognition; webkitSpeechRecognition?: typeof SpeechRecognition })
        .SpeechRecognition ??
      (window as typeof window & { webkitSpeechRecognition?: typeof SpeechRecognition }).webkitSpeechRecognition;

    if (!SR) {
      speak("Voice input is not supported in this browser. Please use Chrome.");
      return;
    }

    stopSpeaking();
    setStatus("listening");
    setResponseText(tr.mic_tap);
    setResponseMeds([]);
    setHeardText("");
    setErrorText("");

    const recognition = new SR();
    recognition.lang = speechLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;
    recognitionRef.current = recognition;

    // 8-second hard stop
    silenceTimerRef.current = setTimeout(() => {
      try { recognition.stop(); } catch { /* ignore */ }
      setStatus("idle");
      setResponseText("");
    }, 8000);

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      clearTimeout(silenceTimerRef.current!);
      const transcript = (event.results[0][0] as SpeechRecognitionAlternative).transcript.trim();
      processTranscript(transcript);
    };

    recognition.onerror = (event) => {
      clearTimeout(silenceTimerRef.current!);
      const errCode = (event as unknown as { error?: string }).error ?? "unknown";
      setErrorText(`Speech error: ${errCode}`);
      const newFails = failedListens + 1;
      setFailedListens(newFails);

      if (newFails >= 2) {
        setStatus("idle");
        speak(tr.quiet_place);
        setFailedListens(0);
      } else {
        speak(tr.not_heard);
        setStatus("idle");
      }
    };

    recognition.onend = () => {
      clearTimeout(silenceTimerRef.current!);
      if (statusRef.current === "listening") setStatus("idle");
    };

    recognition.start();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, speechLang, failedListens, medicines]);

  const startListeningRef = useRef(startListening);
  useEffect(() => { startListeningRef.current = startListening; }, [startListening]);

  function onMicTap() {
    if (statusRef.current === "listening") {
      clearTimeout(silenceTimerRef.current!);
      try { recognitionRef.current?.stop(); } catch { /* ignore */ }
      setStatus("idle");
      return;
    }
    if (statusRef.current === "processing") return;
    startListening();
  }

  async function resizeImage(file: File): Promise<Blob> {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const MAX = 1600;
        let { width, height } = img;
        if (width > MAX || height > MAX) {
          if (width > height) { height = Math.round(height * MAX / width); width = MAX; }
          else { width = Math.round(width * MAX / height); height = MAX; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width; canvas.height = height;
        canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => resolve(blob!), "image/jpeg", 0.85);
      };
      img.src = url;
    });
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    clearAll();
    setUploadPhase("reading");
    speak(tr.upload_reading);
    try {
      const blob = await resizeImage(file);
      const form = new FormData();
      form.append("image", blob, "prescription.jpg");
      const res = await fetch("/api/prescriptions/parse", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        console.error("[Upload]", res.status, data.error, data.detail, data.hint);
        setErrorText(`Upload: ${data.error ?? res.status}${data.detail ? ` (${data.detail})` : ""}`);
        setUploadPhase("idle");
        if (res.status === 422 || data.error === "unreadable") {
          speak(tr.upload_error);
        } else {
          speak(tr.upload_error_generic);
        }
        return;
      }
      if (!data.medicines?.length) {
        console.error("[Upload] Empty medicines array from Gemini");
        setUploadPhase("idle");
        speak(tr.upload_error);
        return;
      }
      setParsedMeds(data.medicines as ParsedMed[]);
      setUploadChecked(false);
      setUploadPhase("confirming");
      speak(tr.upload_confirm_speech);
    } catch (err) {
      console.error("[Upload] Network or unexpected error:", err);
      setErrorText(`Upload: ${String(err)}`);
      setUploadPhase("idle");
      speak(tr.upload_error_generic);
    }
  }

  function updateParsedMed(index: number, field: keyof Omit<ParsedMed, "confidence">, value: string | boolean) {
    setParsedMeds(meds => meds.map((m, i) => i === index ? { ...m, [field]: value } : m));
  }

  async function saveUploadedMeds() {
    setUploadPhase("saving");
    try {
      const res = await fetch("/api/medicines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedMeds.map(m => ({
          name: m.name, purpose: m.purpose, dose: m.dose,
          morning: m.morning, afternoon: m.afternoon, night: m.night,
          after_food: m.after_food, duration: m.duration,
        }))),
      });
      if (!res.ok) throw new Error();
      const { saved } = await res.json();
      const medRes = await fetch("/api/medicines");
      if (medRes.ok) {
        const { medicines: m } = await medRes.json();
        setMedicines(m);
      }
      setUploadPhase("idle");
      setParsedMeds([]);
      speak(tr.upload_saved.replace("{n}", String(saved)));
    } catch {
      setUploadPhase("idle");
      speak(tr.upload_error);
    }
  }

  function cleanDiaryText(raw: string): string {
    const result = raw
      // English politeness and filler: "can you", "please", "hey"
      .replace(/^((hey|hi|okay|ok)\s+)?((can|could|will|would)\s+you\s+)?(please\s+)?/i, "")
      // English "make a note (that|and)", "add to my diary (that)", "save (that)"
      .replace(/^((make|take|add)\s+a\s+note(\s+(in|to)\s+(my\s+)?diary)?|add\s+(this\s+)?to\s+(my\s+)?diary|save(\s+in\s+(my\s+)?diary)?)(\s+(that|and))?\s+/i, "")
      // English
      .replace(/^(update\s+(my\s+)?diary(\s+(that|with))?\s+|note(\s+down)?(\s+that)?\s+|write(\s+in\s+(my\s+)?diary)?(\s+that)?\s+|my\s+diary(\s+(says?|is))?\s+|record(\s+that)?\s+)/i, "")
      // Romanized Hindi with "likho," or "note karo," and a comma
      .replace(/^(meri\s+)?diary\s+(mein|me)\s+(likh(o|\s+do)?|note\s+kar(o|\s+do)?|daal\s+do)[,.\s]+(ki\s+)?/i, "")
      // Romanized Hindi
      .replace(/^(meri\s+diary\s+(mein|me)\s+(likh\s+do\s+|note\s+kar\s+)?|diary\s+mein\s+(likh\s+|note\s+)?(do\s+|kar(o)?\s+)?|note\s+kar(o)?\s+|likh\s+do\s+|apdate\s+karo\s+|update\s+karo?\s+)(ki\s+|ke\s+)?/i, "")
      // Hindi Devanagari
      .replace(/^(मेरी\s+डायरी\s+में\s+(लिखो\s+|लिख\s+दो\s+|नोट\s+करो\s+)?|डायरी\s+में\s+(लिखो\s+|लिख\s+दो\s+|नोट\s+करो\s+)?|नोट\s+करो\s+|लिख\s+दो\s+|अपडेट\s+करो\s+)(कि\s+|की\s+)?/i, "")
      // Bengali
      .replace(/^(আমার\s+ডায়েরিতে\s+|ডায়েরিতে\s+|নোট\s+করো\s+)(যে\s+)?/i, "")
      // Marathi
      .replace(/^(माझ्या\s+डायरीत\s+|डायरीत\s+|नोंद\s+कर\s+)(की\s+)?/i, "")
      // Telugu
      .replace(/^(నా\s+డైరీలో\s+|డైరీలో\s+)(అని\s+)?/i, "")
      // Tamil
      .replace(/^(என்\s+டைரியில்\s+|டைரியில்\s+)(என்று\s+)?/i, "")
      // Kannada
      .replace(/^(ನನ್ನ\s+ಡೈರಿಯಲ್ಲಿ\s+|ಡೈರಿಯಲ್ಲಿ\s+)(ಎಂದು\s+)?/i, "")
      // Malayalam
      .replace(/^(എന്റെ\s+ഡയറിയിൽ\s+|ഡയറിയിൽ\s+)(എന്ന്\s+)?/i, "")
      .trim();
    return result || raw;
  }

  function processTranscript(text: string) {
    clearAll();
    setStatus("processing");
    setHeardText(text);
    setFailedListens(0);

    // If we're waiting for a diary confirmation (use ref to avoid stale closure)
    if (pendingDiaryRef.current) {
      const diaryText = pendingDiaryRef.current;
      if (isYes(text)) {
        saveDiary(diaryText);
        return;
      }
      // "No", or a new question: drop the pending entry and carry on
      setPendingDiary("");
      pendingDiaryRef.current = "";
      if (isNo(text)) {
        setStatus("idle");
        speak(tr.unclear);
        return;
      }
    }

    const intent = detectIntent(text);
    console.log("[Bolo Dawa] heard:", text, "| intent:", intent, "| lang:", lang);
    const diaryText = intent === "diary" ? cleanDiaryText(text) : text;
    const response: VoiceResponse = buildResponse(intent, diaryText, medicines, lang);

    setResponseMeds(response.meds);
    setResponseLines(response.displayLines ?? []);

    if (response.needsDiaryConfirm) {
      setPendingDiary(diaryText);
      pendingDiaryRef.current = diaryText;
      // Ask, then listen for "haan" or "nahi" without another tap
      speak(response.text, () => startListeningRef.current());
      return;
    }

    if (response.nearbyQuery) {
      setPendingNearby(response.nearbyQuery);
      speak(response.text);
      return;
    }

    if (response.showReport) {
      setShowReport(true);
      loadDiary();
      speak(response.text);
      return;
    }

    speak(response.text);
  }

  async function saveDiary(text: string) {
    setPendingDiary("");
    pendingDiaryRef.current = "";
    try {
      await fetch("/api/diary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_text: text, english_summary: `Patient reported: ${text}` }),
      });
    } catch { /* ignore */ }
    speak(tr.diary_saved);
    // speak() transitions status to speaking then idle via utt.onend; no extra setStatus needed
  }

  async function loadDiary() {
    try {
      const res = await fetch("/api/diary");
      if (res.ok) {
        const { entries } = await res.json();
        setDiaryEntries(entries);
      }
    } catch { /* ignore */ }
  }

  function submitKeyboard() {
    const text = keyboardText.trim();
    if (!text) return;
    setKeyboardText("");
    setShowKeyboard(false);
    processTranscript(text);
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <div className="text-5xl animate-bounce mb-3">💊</div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  const isCaregiver = user.role === "caregiver";

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white max-w-lg mx-auto overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-orange-100 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💊</span>
          <div>
            <p className="font-bold text-orange-600 leading-none">{lang === "hi" ? "बोलो दवा" : "Bolo Dawa"}</p>
            <p className="text-xs text-gray-400">{user.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isCaregiver && (
            <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5">
              {tr.caregiver_badge}
            </span>
          )}
          <button onClick={logout} className="text-sm text-gray-400 hover:text-gray-600 p-2">
            {tr.logout}
          </button>
        </div>
      </header>

      {/* Scrollable content area */}
      <main ref={mainRef} className="flex-1 min-h-0 overflow-y-auto px-4 py-2">

        {/* Response / greeting area */}
        <div ref={responseAreaRef} className="mt-2 mb-4 min-h-[80px]">
          <p className="text-xs text-gray-400 italic mb-1 px-1 min-h-[1.25rem]">
            {status === "listening"
              ? "🎙 ..."
              : heardText
              ? `${tr.you_said} "${heardText}"`
              : ""}
          </p>
          {errorText && (
            <p className="text-xs text-red-400 italic mb-1 px-1">⚠ {errorText}</p>
          )}
          {responseLines.length > 0 ? (
            <div className="card bg-orange-50 border-orange-200">
              <div className="flex justify-between items-start mb-2">
                <p className="text-base font-semibold text-gray-700">{tr.current_prefix.replace("{time}", tr[getTimePeriod()])}</p>
                <button onClick={clearResponse} className="text-gray-400 text-sm hover:text-gray-600 ml-2 shrink-0">{tr.close_btn}</button>
              </div>
              <ol className="space-y-1">
                {responseLines.map((line, i) => (
                  <li key={i} className="text-base leading-snug text-gray-800">{line}</li>
                ))}
              </ol>
            </div>
          ) : responseText ? (
            <div className="card bg-orange-50 border-orange-200">
              <div className="flex justify-between items-start gap-2">
                <p className="text-xl leading-relaxed text-gray-800 font-medium flex-1">{responseText}</p>
                <button onClick={clearResponse} className="text-gray-400 text-sm hover:text-gray-600 shrink-0 mt-0.5">{tr.close_btn}</button>
              </div>
            </div>
          ) : (
            <div className="card bg-orange-50 border-orange-200">
              <p className="text-xl leading-relaxed text-gray-600">
                {tr.greeting.replace("{name}", user.name)}
              </p>
            </div>
          )}
        </div>

        {/* Medicine cards */}
        {responseMeds.length > 0 && (
          <div className="space-y-2 mb-4">
            {responseMeds.map((m) => (
              <MedicineCard key={m.id} medicine={m} lang={lang} />
            ))}
            <button onClick={() => setResponseMeds([])} className="btn-secondary w-full text-sm py-2">
              {tr.close_btn}
            </button>
          </div>
        )}

        {/* Nearby open button */}
        {pendingNearby && (
          <div className="mb-4 flex flex-col gap-2">
            <a
              href={pendingNearby}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-center inline-block"
              onClick={() => setPendingNearby("")}
            >
              🗺 {tr.maps_btn}
            </a>
            <button onClick={() => setPendingNearby("")} className="btn-secondary w-full text-sm py-2">
              {tr.close_btn}
            </button>
          </div>
        )}

        {/* Doctor Report */}
        {showReport && (
          <ReportPanel
            medicines={medicines}
            diaryEntries={diaryEntries}
            userName={user.name}
            lang={lang}
            onClose={() => setShowReport(false)}
          />
        )}

        {/* All medicines panel */}
        {showAllMeds && (
          <div className="mb-4 space-y-2">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-gray-700 text-lg">{tr.my_medicines}</h2>
              <button onClick={() => setShowAllMeds(false)} className="text-sm text-gray-500 hover:text-gray-700">
                {tr.close_btn}
              </button>
            </div>
            {medicines
              .filter((m) => m.confirmed)
              .map((m) => (
                <MedicineCard key={m.id} medicine={m} lang={lang} />
              ))}
            <button onClick={() => setShowAllMeds(false)} className="btn-secondary w-full mt-2">
              {tr.close_btn}
            </button>
          </div>
        )}

        {/* Diary panel */}
        {showDiary && (
          <DiaryPanel entries={diaryEntries} lang={lang} onClose={() => setShowDiary(false)} />
        )}

        {/* Disclaimer scrolls with the content so the controls stay compact */}
        <div className="mt-4 -mx-4">
          <Disclaimer text={tr.disclaimer} />
        </div>
      </main>

      {/* Always-visible bottom controls */}
      <div className="shrink-0 bg-white border-t border-orange-100 px-3 pb-3 pt-1 z-10">

        {/* Mic button */}
        {!isCaregiver && (
          <div className="flex flex-col items-center my-2">
            <div className="flex items-center gap-4">
              <button
                onClick={onMicTap}
                disabled={status === "processing"}
                aria-label="Mic button"
                className={`
                  relative w-20 h-20 rounded-full shadow-xl flex items-center justify-center text-4xl
                  transition-all duration-200 active:scale-90
                  ${status === "listening"
                    ? "bg-red-500 text-white pulse-ring"
                    : status === "processing"
                    ? "bg-yellow-400 text-white"
                    : status === "speaking"
                    ? "bg-green-500 text-white"
                    : "bg-orange-500 text-white hover:bg-orange-400"}
                `}
              >
                {status === "listening" ? "🎙" : status === "processing" ? "⏳" : status === "speaking" ? "🔊" : "🎙"}
              </button>

              {/* Keyboard toggle */}
              <button
                onClick={() => setShowKeyboard(!showKeyboard)}
                className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl hover:bg-gray-200 active:scale-95 transition-transform"
                aria-label="Type question"
              >
                ⌨️
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-1">
              {status === "listening"
                ? tr.mic_tap
                : status === "processing"
                ? "⏳"
                : status === "speaking"
                ? "🔊"
                : tr.mic_idle}
            </p>

            {/* Keyboard input */}
            {showKeyboard && (
              <div className="w-full mt-3 flex gap-2">
                <input
                  className="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-base outline-none focus:border-orange-400"
                  placeholder={tr.type_question}
                  value={keyboardText}
                  onChange={(e) => setKeyboardText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") submitKeyboard(); }}
                  autoFocus
                />
                <button
                  onClick={submitKeyboard}
                  className="bg-orange-500 text-white rounded-xl px-4 py-2 font-medium active:scale-95"
                >
                  ➤
                </button>
              </div>
            )}
          </div>
        )}

        {isCaregiver && (
          <div className="text-center py-6 text-gray-500 text-sm">
            👁 {tr.caregiver_view}
          </div>
        )}

        {/* Replay */}
        <div className="flex mb-2">
          <button onClick={replayLast} className="bg-white border-2 border-orange-300 text-orange-700 font-semibold rounded-xl active:scale-95 transition-transform flex-1 flex items-center justify-center gap-1 py-1.5">
            🔁 <span className="text-sm">{tr.replay}</span>
          </button>
        </div>

        {/* Quick actions in one compact row so the answer area keeps most of the screen */}
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          className="hidden"
          onChange={handleFileSelect}
        />
        <div className="grid grid-cols-5 gap-1.5">
          <button
            onClick={() => {
              const willOpen = !showAllMeds;
              clearAll();
              setShowAllMeds(willOpen);
              if (willOpen) setTimeout(() => scrollAnswerIntoView(), 150);
            }}
            className="bg-white border-2 border-orange-300 text-orange-700 rounded-xl active:scale-95 transition-transform flex flex-col items-center py-2 px-1 gap-0.5"
          >
            <span className="text-xl">💊</span>
            <span className="text-[10px] font-semibold leading-tight text-center">{tr.my_medicines}</span>
          </button>

          <button
            onClick={() => {
              const willOpen = !showDiary;
              clearAll();
              if (willOpen) loadDiary();
              setShowDiary(willOpen);
              if (willOpen) setTimeout(() => scrollAnswerIntoView(), 150);
            }}
            className="bg-white border-2 border-orange-300 text-orange-700 rounded-xl active:scale-95 transition-transform flex flex-col items-center py-2 px-1 gap-0.5"
          >
            <span className="text-xl">📔</span>
            <span className="text-[10px] font-semibold leading-tight text-center">{tr.diary_label}</span>
          </button>

          <button
            onClick={() => {
              const q = encodeURIComponent("diagnostic lab near me");
              const url = `https://www.google.com/maps/search/?api=1&query=${q}`;
              window.open(url, "_blank");
            }}
            className="bg-white border-2 border-orange-300 text-orange-700 rounded-xl active:scale-95 transition-transform flex flex-col items-center py-2 px-1 gap-0.5"
          >
            <span className="text-xl">🗺</span>
            <span className="text-[10px] font-semibold leading-tight text-center">{tr.nearby_label}</span>
          </button>

          <button
            onClick={() => {
              const willOpen = !showReport;
              clearAll();
              if (willOpen) loadDiary();
              setShowReport(willOpen);
              if (willOpen) setTimeout(() => scrollAnswerIntoView(), 150);
            }}
            className="bg-white border-2 border-orange-300 text-orange-700 rounded-xl active:scale-95 transition-transform flex flex-col items-center py-2 px-1 gap-0.5"
          >
            <span className="text-xl">📋</span>
            <span className="text-[10px] font-semibold leading-tight text-center">{tr.report_label}</span>
          </button>

          <button
            onClick={() => { if (geminiEnabled !== false) fileRef.current?.click(); }}
            disabled={geminiEnabled === false || uploadPhase !== "idle"}
            title={geminiEnabled === false ? "key not set" : undefined}
            className="bg-white border-2 border-orange-300 text-orange-700 rounded-xl active:scale-95 transition-transform flex flex-col items-center py-2 px-1 gap-0.5 disabled:opacity-40"
          >
            <span className="text-xl">📷</span>
            <span className="text-[10px] font-semibold leading-tight text-center">{tr.upload_btn}</span>
          </button>
        </div>
      </div>

      {/* Upload reading overlay */}
      {uploadPhase === "reading" && (
        <div className="fixed inset-0 z-50 bg-black/70 flex flex-col items-center justify-center gap-5">
          <div className="text-6xl animate-spin">⏳</div>
          <p className="text-white text-xl font-semibold text-center px-6">{tr.upload_reading}</p>
        </div>
      )}

      {/* Upload confirmation overlay */}
      {(uploadPhase === "confirming" || uploadPhase === "saving") && (
        <UploadConfirmPanel
          meds={parsedMeds}
          checked={uploadChecked}
          saving={uploadPhase === "saving"}
          lang={lang}
          onUpdate={updateParsedMed}
          onCheck={setUploadChecked}
          onSave={saveUploadedMeds}
          onCancel={() => { setUploadPhase("idle"); setParsedMeds([]); }}
        />
      )}

    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────

function ReportPanel({
  medicines,
  diaryEntries,
  userName,
  lang,
  onClose,
}: {
  medicines: Medicine[];
  diaryEntries: Array<{ id: number; created_at: string; user_text: string }>;
  userName: string;
  lang: LangCode;
  onClose: () => void;
}) {
  const tr = t(lang);
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="card mb-4 print:shadow-none">
      <div className="flex justify-between items-start mb-1">
        <div>
          <p className="text-sm font-semibold text-orange-600">{tr.report_heading}</p>
          <h2 className="text-lg font-bold text-gray-800">Doctor Report</h2>
          <p className="text-xs text-gray-500">
            {userName} · {today}
          </p>
        </div>
        <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-700 ml-2 mt-1 shrink-0">{tr.close_btn}</button>
      </div>

      <div className="border-t border-gray-100 pt-3 mb-3">
        <h3 className="font-semibold text-gray-700 mb-2 text-sm uppercase tracking-wide">
          Current Medicines
        </h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="pb-1">Medicine</th>
              <th className="pb-1">Purpose</th>
              <th className="pb-1">Timing</th>
            </tr>
          </thead>
          <tbody>
            {medicines
              .filter((m) => m.confirmed)
              .map((m) => {
                const times = [
                  m.morning ? "Morning" : null,
                  m.afternoon ? "Afternoon" : null,
                  m.night ? "Night" : null,
                ]
                  .filter(Boolean)
                  .join(", ");
                const food = m.after_food ? "After food" : "Before food";
                return (
                  <tr key={m.id} className="border-b border-gray-50">
                    <td className="py-1.5 font-medium">{m.name}</td>
                    <td className="py-1.5 text-gray-600">{m.purpose}</td>
                    <td className="py-1.5 text-gray-500 text-xs">
                      {times}, {food}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {diaryEntries.length > 0 && (
        <div className="border-t border-gray-100 pt-3">
          <h3 className="font-semibold text-gray-700 mb-2 text-sm uppercase tracking-wide">
            Health Diary (last 30 days)
          </h3>
          <ul className="space-y-1">
            {diaryEntries.slice(0, 10).map((e) => (
              <li key={e.id} className="text-sm flex gap-2">
                <span className="text-gray-400 shrink-0 text-xs pt-0.5">
                  {new Date(e.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </span>
                <span className="text-gray-700">{e.user_text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-3 italic">
        Generated by Bolo Dawa. AI may make errors. Verify with patient.
      </p>
    </div>
  );
}

function UploadConfirmPanel({
  meds,
  checked,
  saving,
  lang,
  onUpdate,
  onCheck,
  onSave,
  onCancel,
}: {
  meds: ParsedMed[];
  checked: boolean;
  saving: boolean;
  lang: LangCode;
  onUpdate: (i: number, field: keyof Omit<ParsedMed, "confidence">, value: string | boolean) => void;
  onCheck: (v: boolean) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const tr = t(lang);
  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center shadow-sm">
        <h2 className="font-bold text-gray-800 text-lg">📋 {tr.upload_heading}</h2>
        <button onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-700">{tr.close_btn}</button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {meds.map((m, i) => (
          <div key={i} className="border border-gray-200 rounded-xl p-3 bg-gray-50">
            <FieldRow label="Medicine name" value={m.name} conf={m.confidence.name}
              onChange={v => onUpdate(i, "name", v)} />
            <FieldRow label="Purpose" value={m.purpose} conf={m.confidence.purpose}
              onChange={v => onUpdate(i, "purpose", v)} />
            <FieldRow label="Dose" value={m.dose} conf={m.confidence.dose}
              onChange={v => onUpdate(i, "dose", v)} />
            <div className={`mb-2 rounded-lg px-2 py-1.5 ${m.confidence.timing === "low" ? "bg-yellow-50 border border-yellow-400" : ""}`}>
              <p className="text-xs text-gray-500 mb-1">Timing</p>
              <div className="flex gap-3 text-sm">
                {(["morning", "afternoon", "night"] as const).map(slot => (
                  <label key={slot} className="flex items-center gap-1">
                    <input type="checkbox" checked={m[slot] as boolean}
                      onChange={e => onUpdate(i, slot, e.target.checked)} className="w-4 h-4" />
                    <span className="capitalize">{slot}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className={`mb-2 rounded-lg px-2 py-1.5 ${m.confidence.after_food === "low" ? "bg-yellow-50 border border-yellow-400" : ""}`}>
              <p className="text-xs text-gray-500 mb-1">When to take</p>
              <div className="flex gap-3 text-sm">
                {[true, false].map(af => (
                  <label key={String(af)} className="flex items-center gap-1">
                    <input type="radio" name={`af-${i}`} checked={m.after_food === af}
                      onChange={() => onUpdate(i, "after_food", af)} />
                    <span>{af ? "After food" : "Before food"}</span>
                  </label>
                ))}
              </div>
            </div>
            <FieldRow label="Duration" value={m.duration} conf={m.confidence.duration}
              onChange={v => onUpdate(i, "duration", v)} />
          </div>
        ))}
      </div>

      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-3 space-y-2 shadow-sm">
        <label className="flex items-start gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={checked} onChange={e => onCheck(e.target.checked)}
            className="w-5 h-5 mt-0.5 accent-orange-500" />
          <span className="leading-snug">{tr.upload_check_label}</span>
        </label>
        <button
          onClick={onSave}
          disabled={!checked || saving}
          className="btn-primary w-full disabled:opacity-40"
        >
          {saving ? "⏳ ..." : tr.upload_save_btn}
        </button>
      </div>
    </div>
  );
}

function FieldRow({
  label,
  value,
  conf,
  onChange,
}: {
  label: string;
  value: string;
  conf: "high" | "medium" | "low";
  onChange: (v: string) => void;
}) {
  const isLow = conf === "low";
  return (
    <div className="mb-2">
      <label className="text-xs text-gray-500">{label}</label>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full border rounded-lg px-2 py-1.5 text-sm outline-none focus:border-orange-400 ${
          isLow ? "bg-yellow-50 border-yellow-400" : "bg-white border-gray-200"
        }`}
      />
    </div>
  );
}

function DiaryPanel({
  entries,
  lang,
  onClose,
}: {
  entries: Array<{ id: number; created_at: string; user_text: string }>;
  lang: LangCode;
  onClose: () => void;
}) {
  const tr = t(lang);
  return (
    <div className="card mb-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold text-gray-800">📔 {tr.diary_heading}</h2>
        <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-700">{tr.close_btn}</button>
      </div>
      {entries.length === 0 ? (
        <p className="text-gray-500 text-sm">(no entries)</p>
      ) : (
        <ul className="space-y-3">
          {entries.map((e) => (
            <li key={e.id} className="border-b border-gray-100 pb-2">
              <p className="text-xs text-gray-400 mb-0.5">
                {new Date(e.created_at).toLocaleDateString("hi-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="text-gray-800">{e.user_text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
