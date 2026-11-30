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
  current_prefix: string;     // "{time}" placeholder
  morning: string;
  afternoon: string;
  night: string;
  meds_of_time: string;       // connector: "की दवा:" placed after time word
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
  you_said: string;           // "आपने कहा:" — shown above response
  one_tablet: string;
  ongoing: string;
  as_needed: string;
  caregiver_view: string;
  caregiver_badge: string;
  choose_language: string;
  tap_to_hear: string;
  continue_btn: string;
  type_question: string;
  open_meds: string;
  close_btn: string;
  maps_btn: string;
  report_heading: string;
  diary_heading: string;
}

export const T: Record<LangCode, Translations> = {
  hi: {
    greeting: "नमस्ते {name} जी 🙏 मैं बोलो दवा हूँ। अपनी दवाइयों के बारे में कुछ भी पूछिए।",
    no_medicines_now: "अभी कोई दवा नहीं है।",
    current_prefix: "{time} की दवाएँ:",
    morning: "सुबह",
    afternoon: "दोपहर",
    night: "रात",
    meds_of_time: "की दवा:",
    after_food: "खाने के बाद",
    before_food: "खाने से पहले",
    not_heard: "मुझे ठीक से सुनाई नहीं दिया। क्या आप फिर से बोल सकते हैं?",
    unclear:
      "मैं आपकी दवाइयों, डायरी और पास के लैब के बारे में बता सकती हूँ। आप क्या जानना चाहते हैं?",
    diary_confirm: 'आपने कहा, "{text}"। क्या मैं इसे डायरी में लिख दूँ?',
    diary_saved: "डायरी में लिख दिया।",
    report_ready: "रिपोर्ट तैयार है। डॉक्टर को यह स्क्रीन दिखाइए।",
    nearby_text:
      "अच्छा लैब चुनने के लिए दूरी, रेटिंग और खुलने का समय देखिए। नीचे 'नक्शे में देखें' बटन दबाइए।",
    key_not_set:
      "यह सुविधा अभी डेमो मोड में नहीं है।",
    doctor_ask: "डॉक्टर से पूछिए।",
    replay: "फिर से सुनिए",
    disclaimer:
      "बोलो दवा AI से चलती है और गलती कर सकती है। कोई भी दवा लेने या बदलने से पहले डॉक्टर या फार्मासिस्ट से पूछिए।",
    mic_tap: "बोलिए...",
    quiet_place: "कृपया शांत जगह पर जाइए और फिर कोशिश कीजिए।",
    my_medicines: "मेरी दवाएँ",
    diary_label: "डायरी",
    nearby_label: "पास में",
    report_label: "रिपोर्ट",
    login_title: "नमस्ते! बोलो दवा में आपका स्वागत है।",
    login_button: "लॉगिन करें",
    demo_label: "Demo User (Ramesh Sharma)",
    care_label: "Caregiver (Priya)",
    logout: "बाहर निकलें",
    you_said: "आपने कहा:",
    one_tablet: "१ गोली",
    ongoing: "नियमित",
    as_needed: "ज़रूरत पड़े तब",
    caregiver_view: "देखभालकर्ता का दृश्य — केवल पढ़ने के लिए",
    caregiver_badge: "देखभालकर्ता",
    choose_language: "अपनी भाषा चुनिए",
    tap_to_hear: "सुनने के लिए टैप करें",
    continue_btn: "जारी रखें",
    type_question: "सवाल टाइप करें",
    open_meds: "ये रहीं आपकी दवाइयाँ, जो आपको लेनी हैं।",
    close_btn: "बंद करें",
    maps_btn: "नक्शे में देखें",
    report_heading: "डॉक्टर के लिए रिपोर्ट",
    diary_heading: "सेहत डायरी",
  },
  bn: {
    greeting:
      "নমস্কার {name} জি 🙏 আমি বলো দাওয়া। ওষুধ সম্পর্কে যে কোনো প্রশ্ন করুন।",
    no_medicines_now: "এখন কোনো ওষুধ নেই।",
    current_prefix: "{time} এর ওষুধের সময়।",
    morning: "সকাল",
    afternoon: "দুপুর",
    night: "রাত",
    meds_of_time: "এর ওষুধ:",
    after_food: "খাওয়ার পরে",
    before_food: "খাওয়ার আগে",
    not_heard:
      "আমি ঠিকমতো শুনতে পাইনি। আবার বলবেন?",
    unclear: "আমি ওষুধ, ডায়েরি এবং কাছের ল্যাব বিষয়ে সাহায্য করতে পারি।",
    diary_confirm: 'আপনি বললেন, "{text}"। ডায়েরিতে লিখব?',
    diary_saved: "ডায়েরিতে লেখা হয়েছে।",
    report_ready: "রিপোর্ট তৈরি। ডাক্তারকে এই স্ক্রিন দেখান।",
    nearby_text: "ভালো ল্যাব বেছে নিতে দূরত্ব, রেটিং এবং খোলার সময় দেখুন। নিচে 'মানচিত্রে দেখুন' বোতামটি চাপুন।",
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
    you_said: "আপনি বললেন:",
    one_tablet: "১ টি ট্যাবলেট",
    ongoing: "চলমান",
    as_needed: "প্রয়োজনে",
    caregiver_view: "পরিচর্যাকারীর দৃশ্য — শুধু পড়ার জন্য",
    caregiver_badge: "পরিচর্যাকারী",
    choose_language: "আপনার ভাষা বেছে নিন",
    tap_to_hear: "শুনতে ট্যাপ করুন",
    continue_btn: "এগিয়ে যান",
    type_question: "প্রশ্ন টাইপ করুন",
    open_meds: "এই নিন আপনার ওষুধের তালিকা।",
    close_btn: "বন্ধ করুন",
    maps_btn: "মানচিত্রে দেখুন",
    report_heading: "ডাক্তারের জন্য রিপোর্ট",
    diary_heading: "স্বাস্থ্য ডায়েরি",
  },
  mr: {
    greeting:
      "नमस्ते {name} जी 🙏 मी बोलो दावा आहे. औषधांबद्दल काहीही विचारा.",
    no_medicines_now: "आत्ता कोणतेही औषध नाही.",
    current_prefix: "{time} च्या औषधाची वेळ आहे.",
    morning: "सकाळ",
    afternoon: "दुपार",
    night: "रात्र",
    meds_of_time: "ची औषधे:",
    after_food: "जेवणानंतर",
    before_food: "जेवणापूर्वी",
    not_heard: "मला नीट ऐकू आले नाही. पुन्हा सांगाल का?",
    unclear: "मी औषध, डायरी आणि जवळच्या लॅबसाठी मदत करू शकतो.",
    diary_confirm: 'तुम्ही म्हणालात, "{text}". डायरीत लिहू का?',
    diary_saved: "डायरीत लिहिले.",
    report_ready: "रिपोर्ट तयार आहे. डॉक्टरांना हे स्क्रीन दाखवा.",
    nearby_text: "चांगली लॅब निवडण्यासाठी अंतर, रेटिंग आणि वेळ पाहा. खाली 'नकाशात पाहा' बटण दाबा.",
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
    logout: "बाहेर पडा",
    you_said: "तुम्ही म्हणालात:",
    one_tablet: "१ गोळी",
    ongoing: "नियमित",
    as_needed: "गरज असेल तेव्हा",
    caregiver_view: "काळजीवाहकाचे दृश्य — फक्त वाचण्यासाठी",
    caregiver_badge: "काळजीवाहक",
    choose_language: "तुमची भाषा निवडा",
    tap_to_hear: "ऐकण्यासाठी टॅप करा",
    continue_btn: "पुढे जा",
    type_question: "प्रश्न टाइप करा",
    open_meds: "ह्या घ्या तुमच्या औषधींची यादी.",
    close_btn: "बंद करा",
    maps_btn: "नकाशात पाहा",
    report_heading: "डॉक्टरांसाठी अहवाल",
    diary_heading: "आरोग्य डायरी",
  },
  te: {
    greeting:
      "నమస్కారం {name} గారు 🙏 నేను బోలో దావా. మందుల గురించి ఏదైనా అడగండి.",
    no_medicines_now: "ఇప్పుడు మందులు లేవు.",
    current_prefix: "{time} మందుల సమయం.",
    morning: "ఉదయం",
    afternoon: "మధ్యాహ్నం",
    night: "రాత్రి",
    meds_of_time: "మందులు:",
    after_food: "భోజనం తర్వాత",
    before_food: "భోజనానికి ముందు",
    not_heard: "నాకు సరిగ్గా వినబడలేదు. మళ్ళీ చెప్పగలరా?",
    unclear: "నేను మందులు, డైరీ మరియు దగ్గరలో ల్యాబ్ విషయంలో సహాయం చేయగలను.",
    diary_confirm: 'మీరు చెప్పారు, "{text}". డైరీలో రాయనా?',
    diary_saved: "డైరీలో రాయబడింది.",
    report_ready: "రిపోర్ట్ సిద్ధంగా ఉంది. డాక్టర్‌కు ఈ స్క్రీన్ చూపించండి.",
    nearby_text: "మంచి ల్యాబ్ ఎంచుకోవడానికి దూరం, రేటింగ్ చూడండి. 'మ్యాప్లో చూడండి' బటన్ నొక్కండి.",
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
    you_said: "మీరు చెప్పారు:",
    one_tablet: "1 మాత్ర",
    ongoing: "కొనసాగుతోంది",
    as_needed: "అవసరమైనప్పుడు",
    caregiver_view: "సంరక్షకుని వీక్షణ — చదవడానికి మాత్రమే",
    caregiver_badge: "సంరక్షకుడు",
    choose_language: "మీ భాష ఎంచుకోండి",
    tap_to_hear: "వినడానికి నొక్కండి",
    continue_btn: "కొనసాగించండి",
    type_question: "ప్రశ్న టైప్ చేయండి",
    open_meds: "మీకు తీసుకోవలసిన మందులు ఇవి.",
    close_btn: "మూసివేయండి",
    maps_btn: "మ్యాప్లో చూడండి",
    report_heading: "డాక్టర్ కోసం రిపోర్ట్",
    diary_heading: "ఆరోగ్య డైరీ",
  },
  ta: {
    greeting:
      "வணக்கம் {name} 🙏 நான் போலோ தாவா. மருந்துகள் பற்றி எதுவும் கேளுங்கள்.",
    no_medicines_now: "இப்போது மருந்துகள் இல்லை.",
    current_prefix: "{time} மருந்து நேரம்.",
    morning: "காலை",
    afternoon: "மதியம்",
    night: "இரவு",
    meds_of_time: "மருந்துகள்:",
    after_food: "சாப்பிட்ட பிறகு",
    before_food: "சாப்பிடுவதற்கு முன்",
    not_heard: "சரியாக கேட்கவில்லை. மீண்டும் சொல்லுங்கள்.",
    unclear: "மருந்துகள், டைரி மற்றும் அருகில் உள்ள ஆய்வகத்தில் உதவ முடியும்.",
    diary_confirm: 'நீங்கள் சொன்னீர்கள், "{text}". டைரியில் எழுதவா?',
    diary_saved: "டைரியில் எழுதப்பட்டது.",
    report_ready: "அறிக்கை தயார். இந்த திரையை மருத்துவரிடம் காட்டுங்கள்.",
    nearby_text: "நல்ல ஆய்வகம் தேர்வு செய்ய தூரம், மதிப்பீடு பாருங்கள். 'வரைபடத்தில் பாருங்கள்' பொத்தானை அழுத்துங்கள்.",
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
    you_said: "நீங்கள் சொன்னீர்கள்:",
    one_tablet: "1 மாத்திரை",
    ongoing: "தொடர்ந்து",
    as_needed: "தேவைப்படும்போது",
    caregiver_view: "பராமரிப்பாளர் பார்வை — படிக்க மட்டும்",
    caregiver_badge: "பராமரிப்பாளர்",
    choose_language: "உங்கள் மொழியை தேர்வு செய்யுங்கள்",
    tap_to_hear: "கேட்க தட்டுங்கள்",
    continue_btn: "தொடர்க",
    type_question: "கேள்வி தட்டச்சு செய்யுங்கள்",
    open_meds: "நீங்கள் எடுக்க வேண்டிய மருந்துகள் இவை.",
    close_btn: "மூடு",
    maps_btn: "வரைபடத்தில் பாருங்கள்",
    report_heading: "மருத்துவருக்கான அறிக்கை",
    diary_heading: "உடல்நலக் குறிப்பேடு",
  },
  gu: {
    greeting:
      "નમસ્તે {name} જી 🙏 હું બોલો દવા છું. દવા વિશે કંઈ પણ પૂછો.",
    no_medicines_now: "અત્યારે કોઈ દવા નથી.",
    current_prefix: "{time} ની દવાનો સમય છે.",
    morning: "સવાર",
    afternoon: "બપોર",
    night: "રાત",
    meds_of_time: "ની દવા:",
    after_food: "ખાધા પછી",
    before_food: "ખાતા પહેલા",
    not_heard: "મને સ્પષ્ટ સંભળાયું નહીં. ફરી બોલશો?",
    unclear: "હું દવા, ડાયરી અને નજીકની લેબ માટે મદદ કરી શકું છું.",
    diary_confirm: 'આપે કહ્યું, "{text}". ડાયરીમાં લખું?',
    diary_saved: "ડાયરીમાં લખ્યું.",
    report_ready: "રિપોર્ટ તૈયાર છે. ડૉક્ટરને આ સ્ક્રીન બતાવો.",
    nearby_text: "સારી લૅબ પસંદ કરવા અંતર, રેટિંગ જુઓ. 'નક્શામાં જુઓ' બટન દબાઓ.",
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
    logout: "બહાર નીકળો",
    you_said: "આપે કહ્યું:",
    one_tablet: "1 ગોળી",
    ongoing: "ચાલુ",
    as_needed: "જ્યારે જરૂર હોય",
    caregiver_view: "સંભાળ-રાખનારાનો દૃષ્ટિ — ફક્ત વાંચવા માટે",
    caregiver_badge: "સંભાળ-રાખનારા",
    choose_language: "તમારી ભાષા પસંદ કરો",
    tap_to_hear: "સાંભળવા ટૅપ કરો",
    continue_btn: "આગળ જાઓ",
    type_question: "સવાલ ટાઇપ કરો",
    open_meds: "આ રહ્યાં તમારે લેવાની દવા.",
    close_btn: "બંધ કરો",
    maps_btn: "નક્શામાં જુઓ",
    report_heading: "ડૉક્ટર માટે રિપોર્ટ",
    diary_heading: "આરોગ્ય ડાયરી",
  },
  kn: {
    greeting:
      "ನಮಸ್ಕಾರ {name} ಅವರೇ 🙏 ನಾನು ಬೋಲೋ ದಾವಾ. ಔಷಧಗಳ ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ.",
    no_medicines_now: "ಈಗ ಯಾವ ಔಷಧವೂ ಇಲ್ಲ.",
    current_prefix: "{time} ಔಷಧದ ಸಮಯ.",
    morning: "ಬೆಳಿಗ್ಗೆ",
    afternoon: "ಮಧ್ಯಾಹ್ನ",
    night: "ರಾತ್ರಿ",
    meds_of_time: "ಔಷಧ:",
    after_food: "ಊಟದ ನಂತರ",
    before_food: "ಊಟಕ್ಕೆ ಮೊದಲು",
    not_heard: "ನನಗೆ ಸರಿಯಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಹೇಳುತ್ತೀರಾ?",
    unclear: "ನಾನು ಔಷಧಗಳು, ಡೈರಿ ಮತ್ತು ಹತ್ತಿರದ ಲ್ಯಾಬ್‌ಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
    diary_confirm: 'ನೀವು ಹೇಳಿದಿರಿ, "{text}". ಡೈರಿಯಲ್ಲಿ ಬರೆಯಲೇ?',
    diary_saved: "ಡೈರಿಯಲ್ಲಿ ಬರೆಯಲಾಗಿದೆ.",
    report_ready: "ವರದಿ ಸಿದ್ಧ. ವೈದ್ಯರಿಗೆ ಈ ಪರದೆ ತೋರಿಸಿ.",
    nearby_text: "ಉತ್ತಮ ಲ್ಯಾಬ್ ಆರಿಸಲು ದೂರ, ರೇಟಿಂಗ್ ನೋಡಿ. 'ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ' ಗುಂಡಿ ಒತ್ತಿ.",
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
    logout: "ಹೊರಗೆ ಹೋಗಿ",
    you_said: "ನೀವು ಹೇಳಿದಿರಿ:",
    one_tablet: "1 ಮಾತ್ರೆ",
    ongoing: "ನಿರಂತರ",
    as_needed: "ಅಗತ್ಯ ಬಿದ್ದಾಗ",
    caregiver_view: "ಆರೈಕೆದಾರ ದೃಶ್ಯ — ಓದಲು ಮಾತ್ರ",
    caregiver_badge: "ಆರೈಕೆದಾರ",
    choose_language: "ನಿಮ್ಮ ಭಾಷೆ ಆರಿಸಿ",
    tap_to_hear: "ಕೇಳಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    continue_btn: "ಮುಂದುವರಿಸಿ",
    type_question: "ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ",
    open_meds: "ನೀವು ತೆಗೆದುಕೊಳ್ಳಬೇಕಾದ ಔಷಧ ಇವು.",
    close_btn: "ಮುಚ್ಚಿರಿ",
    maps_btn: "ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ",
    report_heading: "ವೈದ್ಯರಿಗಾಗಿ ವರದಿ",
    diary_heading: "ಆರೋಗ್ಯ ದಿನಚರಿ",
  },
  ml: {
    greeting:
      "നമസ്കാരം {name} 🙏 ഞാൻ ബോലോ ദാവ. മരുന്നുകളെ കുറിച്ച് എന്തും ചോദിക്കൂ.",
    no_medicines_now: "ഇപ്പോൾ മരുന്നുകൾ ഇല്ല.",
    current_prefix: "{time} മരുന്നിന്റെ സമയം.",
    morning: "രാവിലെ",
    afternoon: "ഉച്ചയ്ക്ക്",
    night: "രാത്രി",
    meds_of_time: "മരുന്ന്:",
    after_food: "ഭക്ഷണം കഴിച്ചതിന് ശേഷം",
    before_food: "ഭക്ഷണത്തിന് മുൻപ്",
    not_heard: "എനിക്ക് ശരിയായി കേൾക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും പറയൂ?",
    unclear: "മരുന്നുകൾ, ഡയറി, അടുത്തുള്ള ലാബ് എന്നിവ കാര്യങ്ങളിൽ ഞാൻ സഹായിക്കും.",
    diary_confirm: 'നിങ്ങൾ പറഞ്ഞു, "{text}". ഡയറിയിൽ എഴുതട്ടേ?',
    diary_saved: "ഡയറിയിൽ എഴുതി.",
    report_ready: "റിപ്പോർട്ട് തയ്യാർ. ഡോക്ടർക്ക് ഈ സ്ക്രീൻ കാണിക്കൂ.",
    nearby_text: "നല്ല ലാബ് തിരഞ്ഞെടുക്കാൻ ദൂരം, റേറ്റിംഗ് നോക്കൂ. 'ഭൂപടത്തിൽ കാണൂ' ബട്ടൺ ടാപ്പ് ചെയ്യൂ.",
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
    logout: "പുറത്ത് കടക്കൂ",
    you_said: "നിങ്ങൾ പറഞ്ഞു:",
    one_tablet: "1 ഗുളിക",
    ongoing: "തുടരുന്നു",
    as_needed: "ആവശ്യമുള്ളപ്പോൾ",
    caregiver_view: "പരിചരിക്കുന്നയാളുടെ കാഴ്ച — വായിക്കാൻ മാത്രം",
    caregiver_badge: "പരിചരിക്കുന്നയാൾ",
    choose_language: "നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കൂ",
    tap_to_hear: "കേൾക്കാൻ ടാപ്പ് ചെയ്യൂ",
    continue_btn: "തുടരുക",
    type_question: "ചോദ്യം ടൈപ്പ് ചെയ്യൂ",
    open_meds: "ഇതാ നിങ്ങൾ കഴിക്കേണ്ട മരുന്നുകൾ.",
    close_btn: "അടയ്ക്കൂ",
    maps_btn: "ഭൂപടത്തിൽ കാണൂ",
    report_heading: "ഡോക്ടർക്കായി റിപ്പോർട്ട്",
    diary_heading: "ആരോഗ്യ ഡയറി",
  },
  en: {
    greeting:
      "Hello {name} 🙏 I am Bolo Dawa. Ask me anything about your medicines.",
    no_medicines_now: "No medicines scheduled right now.",
    current_prefix: "It is time for your {time} medicines.",
    morning: "Morning",
    afternoon: "Afternoon",
    night: "Night",
    meds_of_time: "medicines:",
    after_food: "after food",
    before_food: "before food",
    not_heard: "I could not hear you clearly. Can you please say it again?",
    unclear:
      "I can help with medicines, diary entries and nearby labs. What would you like?",
    diary_confirm: 'You said, "{text}". Shall I save this in your diary?',
    diary_saved: "Saved to your diary.",
    report_ready: "Report is ready. Show this screen to your doctor.",
    nearby_text: "To find a good lab, check distance, rating, and opening hours. Tap the 'Open in Maps' button below.",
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
    logout: "Sign out",
    you_said: "You said:",
    one_tablet: "1 tablet",
    ongoing: "Ongoing",
    as_needed: "As needed",
    caregiver_view: "Caregiver view — read only",
    caregiver_badge: "Caregiver",
    choose_language: "Choose your language",
    tap_to_hear: "Tap to hear a sample",
    continue_btn: "Continue",
    type_question: "Type a question",
    open_meds: "Here are the medicines you need to take.",
    close_btn: "Close",
    maps_btn: "Open in Maps",
    report_heading: "Report for Doctor",
    diary_heading: "Health Diary",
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

/** Maps English purpose strings (from DB) to native script per language */
export const PURPOSE_MAP: Record<string, Partial<Record<LangCode, string>>> = {
  "Diabetes (sugar) medicine": {
    hi: "शुगर की दवा", bn: "ডায়াবেটিসের ওষুধ", mr: "साखरेची औषध",
    te: "షుగర్ మందు", ta: "சர்க்கரை மருந்து", gu: "ખાંડ ની દવા",
    kn: "ಸಕ್ಕರೆ ಔಷಧ", ml: "പ്രമേഹ മരുന്ന്", en: "Diabetes medicine",
  },
  "Blood pressure medicine": {
    hi: "बीपी की दवा", bn: "রক্তচাপের ওষুধ", mr: "रक्तदाबाचे औषध",
    te: "బీపీ మందు", ta: "ரத்த அழுத்த மருந்து", gu: "BP ની દવા",
    kn: "ರಕ್ತದೊತ್ತಡ ಔಷಧ", ml: "ബിപി മരുന്ന്", en: "Blood pressure medicine",
  },
  "Cholesterol medicine": {
    hi: "कोलेस्ट्रॉल की दवा", bn: "কোলেস্টেরলের ওষুধ", mr: "कोलेस्टेरॉलचे औषध",
    te: "కొలెస్ట్రాల్ మందు", ta: "கொலஸ்ட்ரால் மருந்து", gu: "કોલેસ્ટ્રોલ ની દવા",
    kn: "ಕೊಲೆಸ್ಟ್ರಾಲ್ ಔಷಧ", ml: "കൊളസ്ട്രോൾ മരുന്ന്", en: "Cholesterol medicine",
  },
  "Stomach / acidity medicine": {
    hi: "पेट और एसिडिटी की दवा", bn: "পেট ও অ্যাসিডিটির ওষুধ", mr: "पोट आणि आम्लपित्ताचे औषध",
    te: "కడుపు మందు", ta: "வயிறு மருந்து", gu: "પેટ ની દવા",
    kn: "ಹೊಟ್ಟೆ ಔಷಧ", ml: "വയറ്റ് മരുന്ന്", en: "Stomach & acidity medicine",
  },
};
