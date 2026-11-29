export type LangCode =
  | "hi"
  | "bn"
  | "mr"
  | "te"
  | "ta"
  | "gu"
  | "kn"
  | "ml"
  | "en";

export interface Translations {
  greeting: string;           // {name} placeholder
  no_medicines_now: string;
  current_prefix: string;     // "{time} ki dawa:"
  morning: string;
  afternoon: string;
  night: string;
  after_food: string;
  before_food: string;
  not_heard: string;
  unclear: string;
  diary_confirm: string;      // {text} placeholder
  diary_saved: string;
  report_ready: string;
  nearby_text: string;
  key_not_set: string;
  doctor_ask: string;
  replay: string;
  disclaimer: string;
  mic_tap: string;
  quiet_place: string;
  my_medicines: string;
  diary_label: string;
  nearby_label: string;
  report_label: string;
  login_title: string;
  login_button: string;
  demo_label: string;
  care_label: string;
  logout: string;
}

const T: Record<LangCode, Translations> = {
  hi: {
    greeting: "Namaste {name} ji 🙏 Main Bolo Dawa hoon. Dawa ke baare mein kuch bhi poochiye.",
    no_medicines_now: "Abhi koi dawa nahi hai. Agli dawa ki yaad dilauungi.",
    current_prefix: "{time} ki dawa ka samay hai.",
    morning: "Subah",
    afternoon: "Dopahar",
    night: "Raat",
    after_food: "khaane ke baad",
    before_food: "khaane se pehle",
    not_heard: "Mujhe theek se sunai nahi diya. Kya aap phir se bolenge?",
    unclear:
      "Main dawa, diary aur paas ke lab mein madad kar sakti hoon. Aap kya poochna chahte hain?",
    diary_confirm: 'Aapne kaha, "{text}". Kya main ise diary mein likh doon?',
    diary_saved: "Diary mein likh diya.",
    report_ready: "Report taiyaar hai. Doctor ko ye screen dikhaiye.",
    nearby_text:
      "Achha lab chunne ke liye doori, rating aur khulne ka samay dekhiye.",
    key_not_set:
      "Ye feature abhi demo mode mein nahi hai. Keys set karne ke baad kaam karega.",
    doctor_ask: "Doctor se poochiye.",
    replay: "Phir se suniye",
    disclaimer:
      "Bolo Dawa AI se chalti hai aur galti kar sakti hai. Koi bhi dawa lene ya badalne se pehle doctor ya pharmacist se poochiye.",
    mic_tap: "Boliye...",
    quiet_place: "Kripaya shant jagah par jaayein aur phir koshish karein.",
    my_medicines: "Meri Dawa",
    diary_label: "Diary",
    nearby_label: "Paas mein",
    report_label: "Report",
    login_title: "Namaste! Bolo Dawa mein aapka swagat hai.",
    login_button: "Login karein",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "Logout",
  },
  bn: {
    greeting:
      "নমস্কার {name} জি 🙏 আমি বলো দাওয়া। ওষুধ সম্পর্কে যে কোনো প্রশ্ন করুন।",
    no_medicines_now: "এখন কোনো ওষুধ নেই।",
    current_prefix: "{time} এর ওষুধের সময়।",
    morning: "সকাল",
    afternoon: "দুপুর",
    night: "রাত",
    after_food: "খাওয়ার পরে",
    before_food: "খাওয়ার আগে",
    not_heard:
      "আমি ঠিকমতো শুনতে পাইনি। আবার বলবেন?",
    unclear: "আমি ওষুধ, ডায়েরি এবং কাছের ল্যাব বিষয়ে সাহায্য করতে পারি।",
    diary_confirm: 'আপনি বললেন, "{text}"। ডায়েরিতে লিখব?',
    diary_saved: "ডায়েরিতে লেখা হয়েছে।",
    report_ready: "রিপোর্ট তৈরি। ডাক্তারকে এই স্ক্রিন দেখান।",
    nearby_text: "কাছের ল্যাব খুঁজুন।",
    key_not_set: "এই ফিচার ডেমো মোডে নেই।",
    doctor_ask: "ডাক্তারকে জিজ্ঞেস করুন।",
    replay: "আবার শুনুন",
    disclaimer:
      "বলো দাওয়া AI দ্বারা চালিত এবং ভুল হতে পারে। কোনো ওষুধ নেওয়ার আগে ডাক্তার বা ফার্মাসিস্টের পরামর্শ নিন।",
    mic_tap: "বলুন...",
    quiet_place: "শান্ত জায়গায় যান এবং আবার চেষ্টা করুন।",
    my_medicines: "আমার ওষুধ",
    diary_label: "ডায়েরি",
    nearby_label: "কাছে",
    report_label: "রিপোর্ট",
    login_title: "নমস্কার! বলো দাওয়ায় স্বাগতম।",
    login_button: "লগইন",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "লগআউট",
  },
  mr: {
    greeting:
      "नमस्ते {name} जी 🙏 मी बोलो दावा आहे. औषधांबद्दल काहीही विचारा.",
    no_medicines_now: "आत्ता कोणतेही औषध नाही.",
    current_prefix: "{time} च्या औषधाची वेळ आहे.",
    morning: "सकाळ",
    afternoon: "दुपार",
    night: "रात्र",
    after_food: "जेवणानंतर",
    before_food: "जेवणापूर्वी",
    not_heard: "मला नीट ऐकू आले नाही. पुन्हा सांगाल का?",
    unclear: "मी औषध, डायरी आणि जवळच्या लॅबसाठी मदत करू शकतो.",
    diary_confirm: 'तुम्ही म्हणालात, "{text}". डायरीत लिहू का?',
    diary_saved: "डायरीत लिहिले.",
    report_ready: "रिपोर्ट तयार आहे. डॉक्टरांना हे स्क्रीन दाखवा.",
    nearby_text: "जवळचे लॅब शोधा.",
    key_not_set: "हे फीचर डेमो मोडमध्ये नाही.",
    doctor_ask: "डॉक्टरांना विचारा.",
    replay: "पुन्हा ऐका",
    disclaimer:
      "बोलो दावा AI वापरते आणि चुका होऊ शकतात. कोणतेही औषध घेण्यापूर्वी डॉक्टर किंवा फार्मासिस्टला विचारा.",
    mic_tap: "बोला...",
    quiet_place: "शांत जागी जा आणि पुन्हा प्रयत्न करा.",
    my_medicines: "माझी औषधे",
    diary_label: "डायरी",
    nearby_label: "जवळ",
    report_label: "रिपोर्ट",
    login_title: "नमस्ते! बोलो दावामध्ये स्वागत आहे.",
    login_button: "लॉगिन करा",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "लॉगआउट",
  },
  te: {
    greeting:
      "నమస్కారం {name} గారు 🙏 నేను బోలో దావా. మందుల గురించి ఏదైనా అడగండి.",
    no_medicines_now: "ఇప్పుడు మందులు లేవు.",
    current_prefix: "{time} మందుల సమయం.",
    morning: "ఉదయం",
    afternoon: "మధ్యాహ్నం",
    night: "రాత్రి",
    after_food: "భోజనం తర్వాత",
    before_food: "భోజనానికి ముందు",
    not_heard: "నాకు సరిగ్గా వినబడలేదు. మళ్ళీ చెప్పగలరా?",
    unclear: "నేను మందులు, డైరీ మరియు దగ్గరలో ల్యాబ్ విషయంలో సహాయం చేయగలను.",
    diary_confirm: 'మీరు చెప్పారు, "{text}". డైరీలో రాయనా?',
    diary_saved: "డైరీలో రాయబడింది.",
    report_ready: "రిపోర్ట్ సిద్ధంగా ఉంది. డాక్టర్‌కు ఈ స్క్రీన్ చూపించండి.",
    nearby_text: "దగ్గరలో ల్యాబ్ వెతకండి.",
    key_not_set: "ఈ ఫీచర్ డెమో మోడ్‌లో లేదు.",
    doctor_ask: "డాక్టర్‌ను అడగండి.",
    replay: "మళ్ళీ వినండి",
    disclaimer:
      "బోలో దావా AI ద్వారా నడుస్తుంది మరియు తప్పులు చేయవచ్చు. ఏ మందు తీసుకోవడానికి ముందు డాక్టర్ లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.",
    mic_tap: "చెప్పండి...",
    quiet_place: "నిశ్శబ్ద ప్రదేశానికి వెళ్ళి మళ్ళీ ప్రయత్నించండి.",
    my_medicines: "నా మందులు",
    diary_label: "డైరీ",
    nearby_label: "దగ్గరలో",
    report_label: "రిపోర్ట్",
    login_title: "నమస్కారం! బోలో దావాకు స్వాగతం.",
    login_button: "లాగిన్",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "లాగ్అవుట్",
  },
  ta: {
    greeting:
      "வணக்கம் {name} 🙏 நான் போலோ தாவா. மருந்துகள் பற்றி எதுவும் கேளுங்கள்.",
    no_medicines_now: "இப்போது மருந்துகள் இல்லை.",
    current_prefix: "{time} மருந்து நேரம்.",
    morning: "காலை",
    afternoon: "மதியம்",
    night: "இரவு",
    after_food: "சாப்பிட்ட பிறகு",
    before_food: "சாப்பிடுவதற்கு முன்",
    not_heard: "சரியாக கேட்கவில்லை. மீண்டும் சொல்லுங்கள்.",
    unclear: "மருந்துகள், டைரி மற்றும் அருகில் உள்ள ஆய்வகத்தில் உதவ முடியும்.",
    diary_confirm: 'நீங்கள் சொன்னீர்கள், "{text}". டைரியில் எழுதவா?',
    diary_saved: "டைரியில் எழுதப்பட்டது.",
    report_ready: "அறிக்கை தயார். இந்த திரையை மருத்துவரிடம் காட்டுங்கள்.",
    nearby_text: "அருகில் உள்ள ஆய்வகம் தேடுங்கள்.",
    key_not_set: "இந்த அம்சம் டெமோ பயன்முறையில் இல்லை.",
    doctor_ask: "மருத்துவரிடம் கேளுங்கள்.",
    replay: "மீண்டும் கேளுங்கள்",
    disclaimer:
      "போலோ தாவா AI ஆல் இயக்கப்படுகிறது, தவறுகள் நிகழலாம். எந்த மருந்தும் எடுப்பதற்கு முன் மருத்துவர் அல்லது மருந்தாளரிடம் கலந்தாலோசியுங்கள்.",
    mic_tap: "பேசுங்கள்...",
    quiet_place: "அமைதியான இடத்திற்கு சென்று மீண்டும் முயற்சிக்கவும்.",
    my_medicines: "என் மருந்துகள்",
    diary_label: "டைரி",
    nearby_label: "அருகில்",
    report_label: "அறிக்கை",
    login_title: "வணக்கம்! போலோ தாவாவிற்கு வரவேற்கிறோம்.",
    login_button: "உள்நுழைக",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "வெளியேறு",
  },
  gu: {
    greeting:
      "નમસ્તે {name} જી 🙏 હું બોલો દવા છું. દવા વિશે કંઈ પણ પૂછો.",
    no_medicines_now: "અત્યારે કોઈ દવા નથી.",
    current_prefix: "{time} ની દવાનો સમય છે.",
    morning: "સવાર",
    afternoon: "બપોર",
    night: "રાત",
    after_food: "ખાધા પછી",
    before_food: "ખાતા પહેલા",
    not_heard: "મને સ્પષ્ટ સંભળાયું નહીં. ફરી બોલશો?",
    unclear: "હું દવા, ડાયરી અને નજીકની લેબ માટે મદદ કરી શકું છું.",
    diary_confirm: 'આપે કહ્યું, "{text}". ડાયરીમાં લખું?',
    diary_saved: "ડાયરીમાં લખ્યું.",
    report_ready: "રિપોર્ટ તૈયાર છે. ડૉક્ટરને આ સ્ક્રીન બતાવો.",
    nearby_text: "નજીકની લેબ શોધો.",
    key_not_set: "આ ફીચર ડેમો મોડમાં નથી.",
    doctor_ask: "ડૉક્ટરને પૂછો.",
    replay: "ફરી સાંભળો",
    disclaimer:
      "બોલો દવા AI થી ચાલે છે અને ભૂલ કરી શકે છે. કોઈ પણ દવા લેતા પહેલા ડૉક્ટર કે ફાર્માસિસ્ટને પૂછો.",
    mic_tap: "બોલો...",
    quiet_place: "શાંત જગ્યાએ જઈ ફરી પ્રયાસ કરો.",
    my_medicines: "મારી દવા",
    diary_label: "ડાયરી",
    nearby_label: "નજીક",
    report_label: "રિપોર્ટ",
    login_title: "નમસ્તે! બોલો દવામાં સ્વાગત છે.",
    login_button: "લૉગિન",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "લૉગઆઉટ",
  },
  kn: {
    greeting:
      "ನಮಸ್ಕಾರ {name} ಅವರೇ 🙏 ನಾನು ಬೋಲೋ ದಾವಾ. ಔಷಧಗಳ ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ.",
    no_medicines_now: "ಈಗ ಯಾವ ಔಷಧವೂ ಇಲ್ಲ.",
    current_prefix: "{time} ಔಷಧದ ಸಮಯ.",
    morning: "ಬೆಳಿಗ್ಗೆ",
    afternoon: "ಮಧ್ಯಾಹ್ನ",
    night: "ರಾತ್ರಿ",
    after_food: "ಊಟದ ನಂತರ",
    before_food: "ಊಟಕ್ಕೆ ಮೊದಲು",
    not_heard: "ನನಗೆ ಸರಿಯಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಹೇಳುತ್ತೀರಾ?",
    unclear: "ನಾನು ಔಷಧಗಳು, ಡೈರಿ ಮತ್ತು ಹತ್ತಿರದ ಲ್ಯಾಬ್‌ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
    diary_confirm: 'ನೀವು ಹೇಳಿದಿರಿ, "{text}". ಡೈರಿಯಲ್ಲಿ ಬರೆಯಲೇ?',
    diary_saved: "ಡೈರಿಯಲ್ಲಿ ಬರೆಯಲಾಗಿದೆ.",
    report_ready: "ವರದಿ ಸಿದ್ಧ. ವೈದ್ಯರಿಗೆ ಈ ಪರದೆ ತೋರಿಸಿ.",
    nearby_text: "ಹತ್ತಿರದ ಲ್ಯಾಬ್ ಹುಡುಕಿ.",
    key_not_set: "ಈ ಫೀಚರ್ ಡೆಮೊ ಮೋಡ್‌ನಲ್ಲಿಲ್ಲ.",
    doctor_ask: "ವೈದ್ಯರನ್ನು ಕೇಳಿ.",
    replay: "ಮತ್ತೆ ಕೇಳಿ",
    disclaimer:
      "ಬೋಲೋ ದಾವಾ AI ಆಧಾರಿತ ಮತ್ತು ತಪ್ಪು ಮಾಡಬಹುದು. ಯಾವುದೇ ಔಷಧ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ವೈದ್ಯರು ಅಥವಾ ಫಾರ್ಮಾಸಿಸ್ಟ್ ಅವರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    mic_tap: "ಹೇಳಿ...",
    quiet_place: "ಶಾಂತ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    my_medicines: "ನನ್ನ ಔಷಧ",
    diary_label: "ಡೈರಿ",
    nearby_label: "ಹತ್ತಿರ",
    report_label: "ವರದಿ",
    login_title: "ನಮಸ್ಕಾರ! ಬೋಲೋ ದಾವಾಗೆ ಸ್ವಾಗತ.",
    login_button: "ಲಾಗಿನ್",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "ಲಾಗ್‌ಔಟ್",
  },
  ml: {
    greeting:
      "നമസ്കാരം {name} 🙏 ഞാൻ ബോലോ ദാവ. മരുന്നുകളെ കുറിച്ച് എന്തും ചോദിക്കൂ.",
    no_medicines_now: "ഇപ്പോൾ മരുന്നുകൾ ഇല്ല.",
    current_prefix: "{time} മരുന്നിന്റെ സമയം.",
    morning: "രാവിലെ",
    afternoon: "ഉച്ചയ്ക്ക്",
    night: "രാത്രി",
    after_food: "ഭക്ഷണം കഴിച്ചതിന് ശേഷം",
    before_food: "ഭക്ഷണത്തിന് മുൻപ്",
    not_heard: "എനിക്ക് ശരിയായി കേൾക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും പറയൂ?",
    unclear: "മരുന്നുകൾ, ഡയറി, അടുത്തുള്ള ലാബ് എന്നിവ കാര്യങ്ങളിൽ ഞാൻ സഹായിക്കും.",
    diary_confirm: 'നിങ്ങൾ പറഞ്ഞു, "{text}". ഡയറിയിൽ എഴുതട്ടേ?',
    diary_saved: "ഡയറിയിൽ എഴുതി.",
    report_ready: "റിപ്പോർട്ട് തയ്യാർ. ഡോക്ടർക്ക് ഈ സ്ക്രീൻ കാണിക്കൂ.",
    nearby_text: "അടുത്തുള്ള ലാബ് നോക്കൂ.",
    key_not_set: "ഈ ഫീച്ചർ ഡെമോ മോഡിൽ ഇല്ല.",
    doctor_ask: "ഡോക്ടറോട് ചോദിക്കൂ.",
    replay: "വീണ്ടും കേൾക്കൂ",
    disclaimer:
      "ബോലോ ദാവ AI ഉപയോഗിക്കുന്നു, തെറ്റുകൾ ഉണ്ടാകാം. ഏതെങ്കിലും മരുന്ന് കഴിക്കുന്നതിന് മുൻപ് ഡോക്ടറോ ഫാർമസിസ്റ്റോ ഉപദേശം തേടൂ.",
    mic_tap: "പറയൂ...",
    quiet_place: "ശാന്തമായ സ്ഥലത്ത് പോകൂ, വീണ്ടും ശ്രമിക്കൂ.",
    my_medicines: "എന്റെ മരുന്നുകൾ",
    diary_label: "ഡയറി",
    nearby_label: "അടുത്ത്",
    report_label: "റിപ്പോർട്ട്",
    login_title: "നമസ്കാരം! ബോലോ ദാവയിലേക്ക് സ്വാഗതം.",
    login_button: "ലോഗിൻ",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "ലോഗ്‌ഔട്ട്",
  },
  en: {
    greeting:
      "Hello {name} 🙏 I am Bolo Dawa. Ask me anything about your medicines.",
    no_medicines_now: "No medicines scheduled right now.",
    current_prefix: "It is time for your {time} medicines.",
    morning: "Morning",
    afternoon: "Afternoon",
    night: "Night",
    after_food: "after food",
    before_food: "before food",
    not_heard: "I could not hear you clearly. Can you please say it again?",
    unclear:
      "I can help with medicines, diary entries and nearby labs. What would you like?",
    diary_confirm: 'You said, "{text}". Shall I save this in your diary?',
    diary_saved: "Saved to your diary.",
    report_ready: "Report is ready. Show this screen to your doctor.",
    nearby_text: "Here are some options nearby. You can filter by distance, rating and opening hours.",
    key_not_set:
      "This feature needs an API key. It is unavailable in demo mode.",
    doctor_ask: "Please consult your doctor.",
    replay: "Play again",
    disclaimer:
      "Bolo Dawa is powered by AI and may make mistakes. Consult your doctor or pharmacist before taking or changing any medicine.",
    mic_tap: "Listening...",
    quiet_place: "Please move to a quieter place and try again.",
    my_medicines: "My Medicines",
    diary_label: "Diary",
    nearby_label: "Nearby",
    report_label: "Report",
    login_title: "Hello! Welcome to Bolo Dawa.",
    login_button: "Login",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "Logout",
  },
};

export function t(lang: string): Translations {
  return T[(lang as LangCode) in T ? (lang as LangCode) : "hi"];
}

/** Browser speech recognition language tag */
export const SPEECH_LANG: Record<LangCode, string> = {
  hi: "hi-IN",
  bn: "bn-IN",
  mr: "mr-IN",
  te: "te-IN",
  ta: "ta-IN",
  gu: "gu-IN",
  kn: "kn-IN",
  ml: "ml-IN",
  en: "en-IN",
};

/** Human-readable language names in their own script */
export const LANG_NAMES: Record<LangCode, string> = {
  hi: "हिन्दी",
  bn: "বাংলা",
  mr: "मराठी",
  te: "తెలుగు",
  ta: "தமிழ்",
  gu: "ગુજરાતી",
  kn: "ಕನ್ನಡ",
  ml: "മലയാളം",
  en: "English",
};

export const ALL_LANGS: LangCode[] = ["hi", "en", "bn", "mr", "te", "ta", "gu", "kn", "ml"];
