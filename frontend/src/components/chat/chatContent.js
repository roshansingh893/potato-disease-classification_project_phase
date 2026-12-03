// KisanAI - Chat Assistant Localization & Suggested Questions
// Tailored to Indian potato farmers across English, Hindi, Punjabi, and Dogri.

export const CHAT_TRANSLATIONS = {
  en: {
    title: "Talk to KisanAI",
    subtitle: "Real-time conversational farming intelligence grounded in ICAR & CPRI verified potato agronomy.",
    activeCrop: "Crop: Potato",
    recentDiagnosis: "Detected Condition:",
    confidence: "Confidence",
    noScanContext: "General Agronomy Mode (No active scan detected)",
    suggestedHeading: "Suggested Questions for You",
    inputPlaceholder: "Ask or speak your question (blights, irrigation, soil nutrition)...",
    send: "Send",
    newChat: "New Chat",
    thinking: "KisanAI is consulting ICAR-CPRI knowledge base...",
    sourcesTitle: "Verified Agricultural Sources Used",
    listenMessage: "Listen",
    stopMessage: "Stop",
    micStart: "Tap to Speak",
    micListening: "Listening... speak now",
    micStop: "Stop",
    micCancel: "Cancel",
    autoSpeakOn: "Auto-Speak: ON",
    autoSpeakOff: "Auto-Speak: OFF",
    voiceSupported: "Voice input active",
    voiceNotSupported: "Voice input requires Google Chrome or Microsoft Edge.",
    dogriVoiceNote: "Dogri voice synthesis utilizes northern Hindi regional vocal cadence.",
    errorNetwork: "Could not connect to the KisanAI server. Please make sure the backend is running and try again.",
    retry: "Retry",
    safetyNotice: "Important: KisanAI answers are grounded strictly in ICAR and CPRI publications. Never use unverified chemical mixtures. For chemical prescriptions, consult your local KVK.",
    welcomeMessage: (disease) => {
      if (disease && disease !== "Healthy") {
        return `Namaste! I see you recently diagnosed **${disease}** on your potato crop. How can I help you manage your field today? You can ask about cultural sanitation, irrigation adjustments, or KVK escalation.`;
      }
      if (disease === "Healthy") {
        return "Namaste! Your potato crop was diagnosed as healthy. I can help you with balanced NPK nutrition, furrow irrigation timing, and routine field scouting schedules to keep it thriving.";
      }
      return "Namaste! I am KisanAI, your conversational farming assistant. Ask me any question about blights, soil preparation, certified seed varieties, or weather protection.";
    },
  },
  hi: {
    title: "किसानएआई से बात करें",
    subtitle: "आईसीएआर और सीपीआरआई प्रमाणित आलू कृषि ज्ञान पर आधारित वास्तविक समय संवादात्मक सहायक।",
    activeCrop: "फसल: आलू",
    recentDiagnosis: "हाल ही में जाँचा गया रोग:",
    confidence: "सटीकता",
    noScanContext: "सामान्य कृषि मोड (कोई सक्रिय स्कैन नहीं)",
    suggestedHeading: "आपके लिए सुझाए गए प्रश्न",
    inputPlaceholder: "बोलकर या लिखकर पूछें (झुलसा रोग, सिंचाई, पोटाश खाद या मौसम)...",
    send: "भेजें",
    newChat: "नई बातचीत",
    thinking: "किसानएआई सीपीआरआई ज्ञानकोष से जानकारी जुटा रहा है...",
    sourcesTitle: "सत्यापित कृषि स्रोत",
    listenMessage: "सुनें",
    stopMessage: "रोकें",
    micStart: "बोलकर पूछें",
    micListening: "सुन रहा हूँ... बोलिए",
    micStop: "रोकें",
    micCancel: "रद्द करें",
    autoSpeakOn: "आवाज़: चालू",
    autoSpeakOff: "आवाज़: बंद",
    voiceSupported: "माइक सक्रिय है",
    voiceNotSupported: "बोलकर पूछने के लिए गूगल क्रोम या एज ब्राउज़र का उपयोग करें।",
    dogriVoiceNote: "डोगरी क्षेत्रीय आवाज़ सक्रिय है।",
    errorNetwork: "किसानएआई सर्वर से संपर्क नहीं हो पाया। कृपया नेटवर्क जांचें और पुनः प्रयास करें।",
    retry: "पुनः प्रयास",
    safetyNotice: "सूचना: सभी उत्तर केंद्रीय आलू अनुसंधान संस्थान (सीपीआरआई) के दिशानिर्देशों पर आधारित हैं। रासायनिक दवाई छिड़कने से पहले नजदीकी केवीके से पुष्टि करें।",
    welcomeMessage: (disease) => {
      if (disease && disease !== "Healthy") {
        return `नमस्ते! आपकी फसल में हाल ही में **${disease}** की पहचान हुई है। आज मैं आपके खेत की देखभाल में कैसे मदद कर सकता हूँ? आप पत्तियों की छंटाई, सिंचाई के समय या रोकथाम के बारे में पूछ सकते हैं।`;
      }
      if (disease === "Healthy") {
        return "नमस्ते! आपकी आलू की फसल स्वस्थ पाई गई है। फसल को आगे भी सुरक्षित रखने के लिए पोटाश खाद, जल निकासी और नियमित निरीक्षण के बारे में पूछ सकते हैं।";
      }
      return "नमस्ते किसान भाई! मैं किसानएआई हूँ, आपका आलू कृषि सहायक। झुलसा रोग, क्यारियों की तैयारी, प्रमाणित बीज या मौसम से बचाव के बारे में कोई भी प्रश्न पूछें।";
    },
  },
  pa: {
    title: "ਕਿਸਾਨ-ਏਆਈ ਨਾਲ ਗੱਲ ਕਰੋ",
    subtitle: "ਆਈ.ਸੀ.ਏ.ਆਰ. ਅਤੇ ਸੀ.ਪੀ.ਆਰ.ਆਈ. ਦੁਆਰਾ ਪ੍ਰਮਾਣਿਤ ਆਲੂ ਖੇਤੀ ਸਲਾਹਕਾਰ।",
    activeCrop: "ਫਸਲ: ਆਲੂ",
    recentDiagnosis: "ਤਾਜ਼ਾ ਜਾਂਚ:",
    confidence: "ਭਰੋਸੇਯੋਗਤਾ",
    noScanContext: "ਆਮ ਖੇਤੀ ਜਾਣਕਾਰੀ ਮੋਡ",
    suggestedHeading: "ਤੁਹਾਡੇ ਲਈ ਸੁਝਾਏ ਗਏ ਸਵਾਲ",
    inputPlaceholder: "ਬੋਲ ਕੇ ਜਾਂ ਲਿਖ ਕੇ ਪੁੱਛੋ (ਝੁਲਸ ਰੋਗ, ਪਾਣੀ, ਖਾਦ)...",
    send: "ਭੇਜੋ",
    newChat: "ਨਵੀਂ ਗੱਲਬਾਤ",
    thinking: "ਕਿਸਾਨ-ਏਆਈ ਖੇਤੀ ਮਾਹਿਰਾਂ ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ...",
    sourcesTitle: "ਪ੍ਰਮਾਣਿਤ ਖੇਤੀਬਾੜੀ ਦਸਤਾਵੇਜ਼",
    listenMessage: "ਸੁਣੋ",
    stopMessage: "ਬੰਦ ਕਰੋ",
    micStart: "ਬੋਲ ਕੇ ਪੁੱਛੋ",
    micListening: "ਸੁਣ ਰਿਹਾ ਹਾਂ... ਬੋਲੋ ਜੀ",
    micStop: "ਰੋਕੋ",
    micCancel: "ਰੱਦ ਕਰੋ",
    autoSpeakOn: "ਅਵਾਜ਼: ਚਾਲੂ",
    autoSpeakOff: "ਅਵਾਜ਼: ਬੰਦ",
    voiceSupported: "ਮਾਈਕ੍ਰੋਫੋਨ ਚਾਲੂ ਹੈ",
    voiceNotSupported: "ਅਵਾਜ਼ ਦੀ ਵਰਤੋਂ ਲਈ ਕ੍ਰੋਮ ਬ੍ਰਾਊਜ਼ਰ ਵਰਤੋ।",
    dogriVoiceNote: "ਖੇਤਰੀ ਅਵਾਜ਼ ਸਰਗਰਮ ਹੈ।",
    errorNetwork: "ਸਰਵਰ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    retry: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼",
    safetyNotice: "ਸੂਚਨਾ: ਦਵਾਈਆਂ ਦੀ ਵਰਤੋਂ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਨੇੜਲੇ ਕੇਵੀਕੇ (KVK) ਨਾਲ ਸਲਾਹ ਜ਼ਰੂਰ ਕਰੋ।",
    welcomeMessage: (disease) => {
      if (disease && disease !== "Healthy") {
        return `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਤੁਹਾਡੀ ਫਸਲ ਵਿੱਚ **${disease}** ਦੇ ਲੱਛਣ ਮਿਲੇ ਹਨ। ਮੈਂ ਇਸ ਰੋਗ ਦੀ ਰੋਕਥਾਮ ਅਤੇ ਸੰਭਾਲ ਬਾਰੇ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?`;
      }
      return "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਕਿਸਾਨ ਵੀਰੋ! ਮੈਂ ਕਿਸਾਨ-ਏਆਈ ਹਾਂ। ਆਲੂਆਂ ਦੀ ਫਸਲ ਦੀ ਦੇਖਭਾਲ, ਝੁਲਸ ਰੋਗ ਅਤੇ ਖਾਦ-ਪਾਣੀ ਸੰਬੰਧੀ ਕੋਈ ਵੀ ਸਵਾਲ ਪੁੱਛੋ।";
    },
  },
  doi: {
    title: "किसानएआई कन्ने गल्ल करो",
    subtitle: "आईसीएआर ते सीपीआरआई दे प्रमाणित ज्ञान पर आधारित खेती मददगार।",
    activeCrop: "फसल: आलू",
    recentDiagnosis: "रोग दी जांच:",
    confidence: "सटीकता",
    noScanContext: "आम खेती मोड",
    suggestedHeading: "तुंदे लेई जरूरी सवाल",
    inputPlaceholder: "बोली ते जां लिखी ते पुच्छो (झुलसा, पानी जां खाद)...",
    send: "भेजो",
    newChat: "नमीं गल्लबात",
    thinking: "किसानएआई जानकारी लब्भदा करदा ऐ...",
    sourcesTitle: "प्रमाणित सरकारी स्रोत",
    listenMessage: "सुनो",
    stopMessage: "रोको",
    micStart: "बोली यै पुच्छो",
    micListening: "सुन्दा करदा ऐ... बोलो",
    micStop: "रोको",
    micCancel: "रद्द करो",
    autoSpeakOn: "आवाज़: चालू",
    autoSpeakOff: "आवाज़: बंद",
    voiceSupported: "माइक चालू ऐ",
    voiceNotSupported: "आवाज़ लेई गूगल क्रोम दा इस्तेमाल करो।",
    dogriVoiceNote: "डोगरी लेई क्षेत्रीय आवाज़ लागू ऐ।",
    errorNetwork: "सर्वर कन्नै राबता नेई होई सकेआ। दुबारा कोशिश करो।",
    retry: "मुड़ कोशश",
    safetyNotice: "सूचना: कोई बी स्प्रे करने शा पैह्ले नजदीकी केवीके कन्नै सलाह जरूर लओ।",
    welcomeMessage: (disease) => {
      if (disease && disease !== "Healthy") {
        return `नमस्ते! तुंदी फसल च **${disease}** दिक्खेआ गेआ ऐ। इस बीमारी दी रोकथाम लेई पुच्छी सकदे ओ।`;
      }
      return "नमस्ते किसान भराओ! मैं किसानएआई हां। आलू दी फसल दी संभाल लेई कोई बी सवाल पुच्छो।";
    },
  },
  bn: {
    title: "কিষাণ এআই-এর সাথে কথা বলুন",
    subtitle: "আইসিএআর এবং সিপিআরআই অনুমোদিত আলু চাষের তথ্যের উপর ভিত্তি করে তৈরি বাস্তব সময়ের পরামর্শক।",
    activeCrop: "ফসল: আলু",
    recentDiagnosis: "চিহ্নিত রোগ:",
    confidence: "নির্ভুলতা",
    noScanContext: "সাধারণ কৃষি মোড",
    suggestedHeading: "আপনার জন্য প্রস্তাবিত প্রশ্নাবলী",
    inputPlaceholder: "প্রশ্ন লিখুন বা মুখে বলুন (ব্লাইট রোগ, সেচ, সার ব্যবস্থাপনা)...",
    send: "পাঠান",
    newChat: "নতুন আলাপ",
    thinking: "কিষাণ এআই আইসিএআর-সিপিআরআই তথ্যভাণ্ডার যাচাই করছে...",
    sourcesTitle: "যাচাইকৃত সরকারি কৃষি উৎস",
    listenMessage: "শুনুন",
    stopMessage: "থামান",
    micStart: "মুখে বলুন",
    micListening: "শুনছি... কথা বলুন",
    micStop: "থামান",
    micCancel: "বাতিল",
    autoSpeakOn: "স্বয়ংক্রিয় কণ্ঠ: চালু",
    autoSpeakOff: "স্বয়ংক্রিয় কণ্ঠ: বন্ধ",
    voiceSupported: "মাইক্রোফোন সক্রিয় আছে",
    voiceNotSupported: "ভয়েস ইনপুটের জন্য গুগল ক্রোম বা এজ ব্রাউজার ব্যবহার করুন।",
    dogriVoiceNote: "ভয়েস ইঞ্জিন সক্রিয় আছে।",
    errorNetwork: "কিষাণ এআই সার্ভারের সাথে সংযোগ করা সম্ভব হয়নি। অনুগ্রহ করে পুনরায় চেষ্টা করুন।",
    retry: "পুনরায় চেষ্টা",
    safetyNotice: "সতর্কতা: যেকোনো ওষুধ ব্যবহারের পূর্বে আপনার স্থানীয় কৃষি বিজ্ঞান কেন্দ্র (KVK) বা কৃষি আধিকারিকের সাথে পরামর্শ করুন।",
    welcomeMessage: (disease) => {
      if (disease && disease !== "Healthy") {
        return `নমস্কার! আপনার ফসলে সম্প্রতি **${disease}** শনাক্ত হয়েছে। এই রোগ দমন ও ক্ষেত ব্যবস্থাপনায় আমি কীভাবে সাহায্য করতে পারি?`;
      }
      if (disease === "Healthy") {
        return "নমস্কার! আপনার আলুর ক্ষেত সম্পূর্ণ সুস্থ রয়েছে। সঠিক পুষ্টি, সেচ এবং নজরদারি সম্পর্কে যেকোনো প্রশ্ন করতে পারেন।";
      }
      return "নমস্কার কৃষক বন্ধু! আমি কিষাণ এআই, আপনার আলু চাষের সহকারী। ব্লাইট রোগ, সার ব্যবস্থাপনা, বা বীজ শোধন সম্পর্কে যেকোনো প্রশ্ন করুন।";
    },
  },
  te: {
    title: "కిసాన్ ఏఐతో మాట్లాడండి",
    subtitle: "ICAR మరియు CPRI ధృవీకరించిన బంగాళాదుంప వ్యవసాయ విజ్ఞానంతో కూడిన నిజ-సమయ సహాయకుడు.",
    activeCrop: "పంట: బంగాళాదుంప",
    recentDiagnosis: "గుర్తించిన వ్యాధి:",
    confidence: "ఖచ్చితత్వం",
    noScanContext: "సాధారణ వ్యవసాయ మోడ్",
    suggestedHeading: "మీ కోసం సూచించిన ప్రశ్నలు",
    inputPlaceholder: "ప్రశ్నను టైప్ చేయండి లేదా మాట్లాడండి (తెగుళ్లు, నీటి యాజమాన్యం, ఎరువులు)...",
    send: "పంపండి",
    newChat: "కొత్త సంభాషణ",
    thinking: "కిసాన్ ఏఐ ధృవీకరించిన వ్యవసాయ సమాచారాన్ని పరిశీలిస్తోంది...",
    sourcesTitle: "ధృవీకరించబడిన వ్యవసాయ ఆధారాలు",
    listenMessage: "వినండి",
    stopMessage: "ఆపండి",
    micStart: "మాట్లాడటానికి నొక్కండి",
    micListening: "వింటోంది... ఇప్పుడు మాట్లాడండి",
    micStop: "ఆపండి",
    micCancel: "రద్దు",
    autoSpeakOn: "స్వయంచాలక వాయిస్: ఆన్",
    autoSpeakOff: "స్వయంచాలక వాయిస్: ఆఫ్",
    voiceSupported: "వాయిస్ ఇన్‌పుట్ సక్రియంగా ఉంది",
    voiceNotSupported: "వాయిస్ ఇన్‌పుట్ కోసం గూగుల్ క్రోమ్ లేదా ఎడ్జ్ బ్రౌజర్ ఉపయోగించండి.",
    dogriVoiceNote: "వాయిస్ ఇంజిన్ సక్రియంగా ఉంది.",
    errorNetwork: "కిసాన్ ఏఐ సర్వర్‌తో కనెక్ట్ కాలేకపోయింది. దయచేసి మళ్లీ ప్రయత్నించండి.",
    retry: "మళ్లీ ప్రయత్నించండి",
    safetyNotice: "ముఖ్య గమనిక: ఏదైనా రసాయన మందు పిచికారీ చేసే ముందు మీ సమీప కృషి విజ్ఞాన కేంద్రం (KVK) నిపుణులను సంప్రదించండి.",
    welcomeMessage: (disease) => {
      if (disease && disease !== "Healthy") {
        return `నమస్కారం! మీ పంటలో ఇటీవల **${disease}** ఉన్నట్లు నిర్ధారించబడింది. మీ పొలాన్ని రక్షించుకోవడానికి నేను మీకు ఎలా సహాయపడగలను?`;
      }
      if (disease === "Healthy") {
        return "నమస్కారం! మీ బంగాళాదుంప పంట ఆరోగ్యంగా ఉంది. సరైన ఎరువులు, నీటి యాజమాన్యం గురించి మీరు ఏవైనా సలహాలు అడగవచ్చు.";
      }
      return "నమస్కారం రైతు సోదరులారా! నేను మీ కిసాన్ ఏఐ సహాయకుడిని. తెగుళ్లు, విత్తన శుద్ధి లేదా పంట సంరక్షణ గురించి ఏదైనా అడగండి.";
    },
  },
  mr: {
    title: "किसान एआय शी बोला",
    subtitle: "आयसीएआर आणि सीपीआरआय प्रमाणित बटाटा शेती तंत्रज्ञानावर आधारित कृषी सहाय्यक.",
    activeCrop: "पीक: बटाटा",
    recentDiagnosis: "निदान झालेला रोग:",
    confidence: "अचूकता",
    noScanContext: "सामान्य शेती सल्ला मोड",
    suggestedHeading: "तुमच्यासाठी सुचवलेले प्रश्न",
    inputPlaceholder: "प्रश्न विचारा किंवा बोला (करपा रोग, पाणी व्यवस्थापन, खते)...",
    send: "पाठवा",
    newChat: "नवीन संभाषण",
    thinking: "किसान एआय सीपीआरआय ज्ञानभांडारातून माहिती शोधत आहे...",
    sourcesTitle: "प्रमाणित कृषी संदर्भ",
    listenMessage: "ऐका",
    stopMessage: "थांबवा",
    micStart: "बोलून विचारा",
    micListening: "ऐकत आहे... बोला",
    micStop: "थांबवा",
    micCancel: "रद्द करा",
    autoSpeakOn: "आवाज: चालू",
    autoSpeakOff: "आवाज: बंद",
    voiceSupported: "माइक सक्रिय आहे",
    voiceNotSupported: "व्हॉइस इनपुटसाठी गुगल क्रोम किंवा मायक्रोसॉफ्ट एज वापरा.",
    dogriVoiceNote: "व्हॉइस इंजिन सक्रिय आहे.",
    errorNetwork: "किसान एआय सर्व्हरशी संपर्क होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.",
    retry: "पुन्हा प्रयत्न",
    safetyNotice: "महत्त्वाची सूचना: कोणतीही रासायनिक फवारणी करण्यापूर्वी आपल्या नजीकच्या कृषी विज्ञान केंद्र (KVK) किंवा कृषी अधिकाऱ्यांचा सल्ला घ्या.",
    welcomeMessage: (disease) => {
      if (disease && disease !== "Healthy") {
        return `नमस्कार! आपल्या पिकामध्ये **${disease}** ची लक्षणे आढळली आहेत. या रोगाचे नियंत्रण व शेत व्यवस्थापनासाठी मी कशी मदत करू?`;
      }
      if (disease === "Healthy") {
        return "नमस्कार! आपले बटाटा पीक निरोगी आहे. निरोगी पिकासाठी खत व्यवस्थापन, सिंचन आणि पुढील काळजीविषयी आपण विचारू शकता.";
      }
      return "नमस्कार शेतकरी मित्र! मी किसान एआय आहे, आपला बटाटा शेती सहाय्यक. करपा रोग, बेणे प्रक्रिया, खत किंवा सिंचनाविषयी कोणताही प्रश्न विचारा.";
    },
  },
};

export const SUGGESTED_QUESTIONS_BY_CONTEXT = {
  "Early Blight": {
    en: [
      "What are the visible symptoms of Early Blight?",
      "Why do lower leaves develop concentric target rings?",
      "How does plant spacing prevent Alternaria fungal spread?",
      "What cultural practices should I take before considering chemicals?",
    ],
    hi: [
      "अगेती झुलसा के मुख्य लक्षण क्या हैं?",
      "निचली पत्तियों पर गोल छल्ले क्यों बनते हैं?",
      "पौधों के बीच दूरी रखने से बीमारी कैसे रुकती है?",
      "दवाई छिड़कने से पहले कौन से जैविक तरीके अपनाएं?",
    ],
    pa: [
      "ਅਗੇਤੀ ਝੁਲਸ ਰੋਗ ਦੇ ਮੁੱਖ ਲੱਛਣ ਕੀ ਹਨ?",
      "ਪੌਦਿਆਂ ਵਿਚਕਾਰ ਫਾਸਲਾ ਰੱਖਣ ਨਾਲ ਕੀ ਫਾਇਦਾ ਹੁੰਦਾ ਹੈ?",
      "ਸਪਰੇਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੇ ਦੇਸੀ ਤਰੀਕੇ ਵਰਤੀਏ?",
    ],
    doi: [
      "अगेती झुलसा दे खास लक्षण केह् न?",
      "बूटे च दूरी रक्खने कन्नै बीमारी किन्नै रुकदी ऐ?",
      "दवाई शा पैह्ले केह्दे देसी उपाय करिये?",
    ],
    bn: [
      "আলি ব্লাইট (আগাম ধসা) রোগের প্রধান লক্ষণ কী?",
      "গাছের মধ্যে সঠিক দূরত্ব রাখলে রোগ কীভাবে কমে?",
      "কীটনাশক স্প্রে করার আগে কোন জৈব ব্যবস্থা নেওয়া উচিত?",
    ],
    te: [
      "ముందస్తు తెగులు (Early Blight) ప్రధాన లక్షణాలు ఏమిటి?",
      "మొక్కల మధ్య సరైన దూరం ఉంచడం వల్ల తెగులు ఎలా తగ్గుతుంది?",
      "మందులు పిచికారీ చేసే ముందు ఎలాంటి జాగ్రత్తలు తీసుకోవాలి?",
    ],
    mr: [
      "अगेती करपा (Early Blight) रोगाची मुख्य लक्षणे कोणती?",
      "झाडांमध्ये योग्य अंतर ठेवल्याने रोगाचा प्रसार कसा रोखता येतो?",
      "रासायनिक फवारणीपूर्वी कोणते जैविक उपाय करावेत?",
    ],
  },
  "Late Blight": {
    en: [
      "What weather conditions trigger a late blight outbreak?",
      "How does high soil ridging protect potato tubers?",
      "Why are cull piles dangerous for late blight?",
      "What varieties are certified resistant by CPRI?",
    ],
    hi: [
      "पछेती झुलसा किस तरह के मौसम में फैलता है?",
      "आलू पर ऊंची मिट्टी चढ़ाने से कंद कैसे सुरक्षित रहते हैं?",
      "खेत के किनारे फेंके गए खराब आलू क्यों खतरनाक हैं?",
      "सीपीआरआई द्वारा प्रमाणित कौन सी किस्में रोगरोधी हैं?",
    ],
    pa: [
      "ਪਛੇਤੀ ਝੁਲਸ ਕਿਸ ਮੌਸਮ ਵਿੱਚ ਜ਼ਿਆਦਾ ਫੈਲਦੀ ਹੈ?",
      "ਆਲੂਆਂ 'ਤੇ ਮਿੱਟੀ ਚਾੜ੍ਹਨ ਨਾਲ ਕੀ ਬਚਾਅ ਹੁੰਦਾ ਹੈ?",
      "ਕਿਹੜੀਆਂ ਆਲੂ ਦੀਆਂ ਕਿਸਮਾਂ ਬਿਮਾਰੀ ਦਾ ਮੁਕਾਬਲਾ ਕਰ ਸਕਦੀਆਂ ਹਨ?",
    ],
    doi: [
      "पछेती झुलसा केह्दे मौसम च फैलदा ऐ?",
      "आलू पर मट्टी चाड़्हने दा केह् फायदा ऐ?",
      "केह्दी वैरायटी रोगरोधी ऐ?",
    ],
    bn: [
      "নাবি ধসা (Late Blight) কোন ধরণের আবহাওয়ায় দ্রুত ছড়ায়?",
      "আলুর ওপর উঁচু করে মাটি দিলে কীভাবে কন্দ রক্ষা পায়?",
      "সিপিআরআই অনুমোদিত রোগ প্রতিরোধী জাত কোনগুলি?",
    ],
    te: [
      "లేట్ బ్లైట్ తెగులు వ్యాప్తి చెందడానికి అనుకూలమైన వాతావరణం ఏమిటి?",
      "మొక్క మొదట్లో మట్టిని ఎత్తుగా చేయడం వల్ల దుంపలు ఎలా రక్షించబడతాయి?",
      "CPRI ధృవీకరించిన వ్యాధి నిరోధక రకాలు ఏవి?",
    ],
    mr: [
      "पिच्छेती करपा (Late Blight) कोणत्या हवामानात वेगाने पसरतो?",
      "झाडाच्या बुंध्याशी भर लावल्याने बटाट्याचे कंद कसे सुरक्षित राहतात?",
      "सीपीआरआय प्रमाणित रोगप्रतिकारक जाती कोणत्या?",
    ],
  },
  Healthy: {
    en: [
      "How does potassium (MOP) strengthen potato plants?",
      "What is the best irrigation schedule for healthy tubers?",
      "Why should I avoid excess urea in late stages?",
      "What is dehaulming and when should it be done?",
    ],
    hi: [
      "पोटाश खाद आलू के पौधों को कैसे मजबूत बनाती है?",
      "अच्छे कंद बनने के लिए पानी लगाने का सही नियम क्या है?",
      "अंतिम दिनों में अधिक यूरिया डालने से क्या नुकसान होता है?",
      "खुदाई से पहले बेल काटना (डिहॉल्मिंग) क्यों जरूरी है?",
    ],
    pa: [
      "ਪੋਟਾਸ਼ ਖਾਦ ਆਲੂਆਂ ਨੂੰ ਕਿਵੇਂ ਤਾਕਤ ਦਿੰਦੀ ਹੈ?",
      "ਪਾਣੀ ਲਗਾਉਣ ਦਾ ਸਹੀ ਸਮਾਂ ਕੀ ਹੈ?",
      "ਆਲੂ ਪੁੱਟਣ ਤੋਂ ਪਹਿਲਾਂ ਵੇਲਾਂ ਕਿਉਂ ਕੱਟਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?",
    ],
    doi: [
      "पोटाश खाद दा आलू च केह् असर होंदा ऐ?",
      "पानी लाने दा सही तरीका केह् ऐ?",
      "बेल कद्दण दी लोड कदूं पोंदी ऐ?",
    ],
    bn: [
      "পটাশ সার আলুর গাছকে কীভাবে রোগ প্রতিরোধী করে তোলে?",
      "আলু কন্দ বৃদ্ধির জন্য সঠিক সেচ পদ্ধতি কী?",
      "ফসল তোলার পূর্বে ডালপালা ছাঁটাই (Dehaulming) কেন প্রয়োজন?",
    ],
    te: [
      "పొటాష్ ఎరువులు బంగాళాదుంప మొక్కను ఎలా బలోపేతం చేస్తాయి?",
      "ఆరోగ్యకరమైన దుంపల కోసం ఉత్తమ నీటి పారుదల షెడ్యూల్ ఏమిటి?",
      "దుంపలు తవ్వే ముందు పై కొమ్మలను ఎందుకు తొలగించాలి (Dehaulming)?",
    ],
    mr: [
      "पोटॅश खतामुळे बटाटा पिकाची रोगप्रतिकारशक्ती कशी वाढते?",
      "चांगल्या उत्पादनासाठी सिंचनाचे योग्य वेळापत्रक काय आहे?",
      "काढणीपूर्वी वेल कापणे (Dehaulming) का गरजेचे आहे?",
    ],
  },
  Default: {
    en: [
      "Why are my potato leaves turning yellow?",
      "What causes Early Blight vs Late Blight?",
      "What happens if I water potato plants too frequently?",
      "Explain crop rotation to me like I am a beginner.",
      "How should I monitor my crop after winter rainfall?",
    ],
    hi: [
      "आलू के पत्ते पीले क्यों पड़ रहे हैं?",
      "अगेती और पछेती झुलसा में क्या अंतर है?",
      "फसल में अधिक पानी लगाने से क्या नुकसान होता है?",
      "सरल शब्दों में फसल चक्र (क्रॉप रोटेशन) समझाइए।",
      "बारिश के बाद आलू की फसल की निगरानी कैसे करें?",
    ],
    pa: [
      "ਮੇਰੇ ਆਲੂ ਦੇ ਪੱਤੇ ਪੀਲੇ ਹੋ ਰਹੇ ਹਨ, ਕੀ ਕਰਾਂ?",
      "ਅਗੇਤੀ ਅਤੇ ਪਛੇਤੀ ਝੁਲਸ ਵਿੱਚ ਕੀ ਫ਼ਰਕ ਹੈ?",
      "ਬਹੁਤ ਜ਼ਿਆਦਾ ਪਾਣੀ ਲਗਾਉਣ ਦੇ ਕੀ ਨੁਕਸਾਨ ਹਨ?",
      "ਸੌਖੇ ਤਰੀਕੇ ਨਾਲ ਫ਼ਸਲੀ ਚੱਕਰ ਸਮਝਾਓ।",
    ],
    doi: [
      "आलू दे पत्ते पीले क्यों पोंदे करदे न?",
      "झुलसा रोग शा फसल गी किन्नै बचाइये?",
      "जादा पानी लाने कन्नै केह् नुकसान होंदा ऐ?",
      "फसल चक्र दे नियम दस्सो।",
    ],
    bn: [
      "আলুর পাতা হলুদ হয়ে যাচ্ছে কেন?",
      "আগাম ধসা ও নাবি ধসার মধ্যে পার্থক্য কী?",
      "জমিতে অতিরিক্ত জল জমে থাকলে কী ক্ষতি হয়?",
      "সহজ ভাষায় শস্য পর্যায়ক্রম (Crop Rotation) বুঝিয়ে বলুন।",
    ],
    te: [
      "నా బంగాళాదుంప ఆకులు ఎందుకు పసుపు రంగులోకి మారుతున్నాయి?",
      "ముందస్తు మరియు లేట్ బ్లైట్ తెగుళ్ల మధ్య తేడా ఏమిటి?",
      "పొలంలో ఎక్కువ నీరు నిల్వ ఉంటే ఎలాంటి నష్టం జరుగుతుంది?",
      "సులభమైన శైలిలో పంట మార్పిడి (Crop Rotation) గురించి వివరించండి.",
    ],
    mr: [
      "बटाट्याची पाने पिवळी का पडत आहेत?",
      "अगेती आणि पिच्छेती करपा रोगात काय फरक आहे?",
      "जास्त पाणी दिल्यास पिकाचे काय नुकसान होते?",
      "सोप्या भाषेत पीक फेरपालट (Crop Rotation) समजावून सांगा.",
    ],
  },
};
