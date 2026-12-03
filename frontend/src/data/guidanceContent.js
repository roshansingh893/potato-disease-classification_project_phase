// KisanAI - Verified Agricultural Content & Multi-Dialect Translations
// Sources: ICAR - Central Potato Research Institute (CPRI, Shimla), KVK extension protocols,
// PAU (Punjab Agricultural University), and SKUAST (Jammu & Kashmir).
// Strictly non-fabricated agronomic recommendations.

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English", bcp47: "en-IN" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", bcp47: "hi-IN" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", bcp47: "pa-IN" },
  { code: "doi", name: "Dogri", nativeName: "डोगरी", bcp47: "hi-IN" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", bcp47: "bn-IN" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", bcp47: "te-IN" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", bcp47: "mr-IN" },
];

export const UI_TRANSLATIONS = {
  en: {
    pageTitle: "Disease Treatment & Farming Guidance",
    pageSubtitle: "Practical, safe, and ICAR-verified steps to protect your potato harvest.",
    selectedCondition: "Current Crop Condition",
    switchCondition: "Switch Condition",
    listenGuide: "Listen to Summary",
    stopAudio: "Stop Audio",
    playingAudio: "Playing...",
    audioNotSupported: "Audio narration is not supported in this browser.",
    dogriVoiceNote: "Dogri audio is read in northern regional dialect.",
    tabOverview: "Disease Overview",
    tabSteps: "Your Next Steps",
    tabAdvisory: "Safe Practices & Advisory",
    tabHelp: "Need More Help?",
    symptomsTitle: "Visible Symptoms to Spot",
    conditionsTitle: "Weather & Conditions Encouraging Disease",
    whenToCallTitle: "When to Consult an Expert",
    nextStepsHeading: "Your Next Steps",
    nextStepsSub: "Actionable tasks to perform in your field today. Check each step as you complete it.",
    markCompleted: "Done",
    pending: "Pending",
    listenStep: "Listen",
    culturalTitle: "Cultural & Preventive Field Hygiene",
    chemicalTitle: "Safe Chemical Advisory & Regulation",
    chemicalWarning: "Important Safety Notice: Chemical fungicides must be applied strictly in accordance with registered label directions and under the advice of your local Krishi Vigyan Kendra (KVK) or Block Agriculture Officer. KisanAI does not prescribe arbitrary chemical mixtures or unverified schedules.",
    kvkActionBtn: "Locate Your Nearest KVK",
    kccCallBtn: "Call Kisan Call Center (1800-180-1551)",
    askAIBtn: "Ask KisanAI Assistant",
    verifiedSourceLabel: "Source: ICAR - Central Potato Research Institute (CPRI) Guidelines",
    healthyBanner: "Excellent! Your potato canopy appears healthy and free of active blight symptoms.",
  },
  hi: {
    pageTitle: "रोग उपचार एवं कृषि मार्गदर्शन",
    pageSubtitle: "अपनी आलू की फसल को सुरक्षित रखने के लिए व्यावहारिक, सुरक्षित और आईसीएआर-सत्यापित कदम।",
    selectedCondition: "वर्तमान फसल स्थिति",
    switchCondition: "स्थिति बदलें",
    listenGuide: "सारांश सुनें",
    stopAudio: "ऑडियो रोकें",
    playingAudio: "सुनाई दे रहा है...",
    audioNotSupported: "इस ब्राउज़र में ऑडियो मार्गदर्शन उपलब्ध नहीं है।",
    dogriVoiceNote: "ऑडियो क्षेत्रीय हिंदी आवाज में सुनाया जा रहा है।",
    tabOverview: "रोग की जानकारी",
    tabSteps: "आपके अगले कदम",
    tabAdvisory: "सुरक्षित कृषि सलाह",
    tabHelp: "अधिक सहायता चाहिए?",
    symptomsTitle: "खेत में दिखने वाले लक्षण",
    conditionsTitle: "रोग बढ़ाने वाला मौसम व परिस्थितियाँ",
    whenToCallTitle: "कृषि वैज्ञानिक से कब संपर्क करें",
    nextStepsHeading: "आपके अगले कदम",
    nextStepsSub: "आज अपने खेत में किए जाने वाले जरूरी काम। पूरा होने पर चेक करें।",
    markCompleted: "पूर्ण",
    pending: "बाकी है",
    listenStep: "सुनें",
    culturalTitle: "जैविक व खेत स्वच्छता के उपाय",
    chemicalTitle: "सुरक्षित रसायन सलाह एवं नियम",
    chemicalWarning: "महत्वपूर्ण सुरक्षा सूचना: रासायनिक फफूंदनाशकों का उपयोग केवल अपने नजदीकी कृषि विज्ञान केंद्र (केवीके) या कृषि प्रसार अधिकारी की सलाह से ही करें। किसानएआई मनगढ़ंत दवाइयों या खुराक की सिफारिश नहीं करता।",
    kvkActionBtn: "नजदीकी केवीके खोजें",
    kccCallBtn: "किसान कॉल सेंटर (1800-180-1551) पर बात करें",
    askAIBtn: "किसानएआई से पूछें",
    verifiedSourceLabel: "स्रोत: आईसीएआर - केंद्रीय आलू अनुसंधान संस्थान (सीपीआरआई) दिशानिर्देश",
    healthyBanner: "बहुत बढ़िया! आपकी आलू की पत्तियां स्वस्थ हैं और किसी रोग के लक्षण नहीं दिख रहे हैं।",
  },
  pa: {
    pageTitle: "ਬਿਮਾਰੀ ਦਾ ਇਲਾਜ ਅਤੇ ਖੇਤੀ ਸਲਾਹ",
    pageSubtitle: "ਆਪਣੀ ਆਲੂ ਦੀ ਫਸਲ ਨੂੰ ਬਚਾਉਣ ਲਈ ਵਿਹਾਰਕ, ਸੁਰੱਖਿਅਤ ਅਤੇ ਖੇਤੀ ਮਾਹਿਰਾਂ ਦੁਆਰਾ ਪ੍ਰਮਾਣਿਤ ਕਦਮ।",
    selectedCondition: "ਮੌਜੂਦਾ ਫਸਲ ਦੀ ਸਥਿਤੀ",
    switchCondition: "ਸਥਿਤੀ ਬਦਲੋ",
    listenGuide: "ਸਾਰ ਸੁਣੋ",
    stopAudio: "ਆਵਾਜ਼ ਬੰਦ ਕਰੋ",
    playingAudio: "ਚੱਲ ਰਿਹਾ ਹੈ...",
    audioNotSupported: "ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਆਡੀਓ ਸਹਾਇਤਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
    dogriVoiceNote: "ਪੰਜਾਬੀ ਖੇਤਰੀ ਲਹਿਜ਼ੇ ਵਿੱਚ ਸੁਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ।",
    tabOverview: "ਬਿਮਾਰੀ ਬਾਰੇ ਜਾਣਕਾਰੀ",
    tabSteps: "ਤੁਹਾਡੇ ਅਗਲੇ ਕਦਮ",
    tabAdvisory: "ਸੁਰੱਖਿਅਤ ਖੇਤੀ ਸਲਾਹ",
    tabHelp: "ਹੋਰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?",
    symptomsTitle: "ਖੇਤ ਵਿੱਚ ਦਿਖਣ ਵਾਲੇ ਲੱਛਣ",
    conditionsTitle: "ਬਿਮਾਰੀ ਵਧਾਉਣ ਵਾਲਾ ਮੌਸਮ ਅਤੇ ਹਾਲਾਤ",
    whenToCallTitle: "ਮਾਹਿਰਾਂ ਨਾਲ ਕਦੋਂ ਰਾਬਤਾ ਕਾਇਮ ਕਰਨਾ ਹੈ",
    nextStepsHeading: "ਤੁਹਾਡੇ ਅਗਲੇ ਕਦਮ",
    nextStepsSub: "ਅੱਜ ਆਪਣੇ ਖੇਤ ਵਿੱਚ ਕਰਨ ਵਾਲੇ ਜ਼ਰੂਰੀ ਕੰਮ। ਕੰਮ ਪੂਰਾ ਹੋਣ 'ਤੇ ਨਿਸ਼ਾਨ ਲਗਾਓ।",
    markCompleted: "ਮੁਕੰਮਲ",
    pending: "ਬਾਕੀ",
    listenStep: "ਸੁਣੋ",
    culturalTitle: "ਖੇਤੀ ਸਫ਼ਾਈ ਅਤੇ ਦੇਖਭਾਲ ਦੇ ਤਰੀਕੇ",
    chemicalTitle: "ਸੁਰੱਖਿਅਤ ਦਵਾਈਆਂ ਦੀ ਵਰਤੋਂ ਬਾਰੇ ਹਦਾਇਤਾਂ",
    chemicalWarning: "ਜ਼ਰੂਰੀ ਚੇਤਾਵਨੀ: ਉੱਲੀਨਾਸ਼ਕ ਦਵਾਈਆਂ ਦੀ ਵਰਤੋਂ ਸਿਰਫ਼ ਕੇਵੀਕੇ (KVK) ਜਾਂ ਖੇਤੀਬਾੜੀ ਅਧਿਕਾਰੀ ਦੀ ਸਲਾਹ ਨਾਲ ਹੀ ਕਰੋ। ਕਿਸਾਨ-ਏਆਈ ਅਣ-ਪ੍ਰਮਾਣਿਤ ਦਵਾਈਆਂ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਨਹੀਂ ਕਰਦਾ।",
    kvkActionBtn: "ਨੇੜਲਾ ਕੇਵੀਕੇ (KVK) ਲੱਭੋ",
    kccCallBtn: "ਕਿਸਾਨ ਕਾਲ ਸੈਂਟਰ (1800-180-1551) 'ਤੇ ਕਾਲ ਕਰੋ",
    askAIBtn: "ਕਿਸਾਨ-ਏਆਈ ਤੋਂ ਪੁੱਛੋ",
    verifiedSourceLabel: "ਸਰੋਤ: ਆਈ.ਸੀ.ਏ.ਆਰ. - ਕੇਂਦਰੀ ਆਲੂ ਖੋਜ ਸੰਸਥਾ (CPRI)",
    healthyBanner: "ਬਹੁਤ ਵਧੀਆ! ਤੁਹਾਡੀ ਆਲੂ ਦੀ ਫਸਲ ਸਿਹਤਮੰਦ ਹੈ ਅਤੇ ਕੋਈ ਝੁਲਸ ਰੋਗ ਨਹੀਂ ਹੈ।",
  },
  doi: {
    pageTitle: "रोग इलाज ते खेती सलाह",
    pageSubtitle: "अपनी आलू दी फसल गी बचाने लेई सीधे, सुरक्षित ते आईसीएआर दे तसदीक शुदा कदम।",
    selectedCondition: "मौजूदा फसल दी हालत",
    switchCondition: "हालत बदलो",
    listenGuide: "खुलासा सुनो",
    stopAudio: "आवाज बंद करो",
    playingAudio: "सुनाई देआ करदा ऐ...",
    audioNotSupported: "इस ब्राउज़र च आवाज दी सुविधा नेई ऐ।",
    dogriVoiceNote: "डोगरी बोलचाल दे लहजे च आवाज।",
    tabOverview: "रोग दी जानकारी",
    tabSteps: "तुंदे अग्ले कदम",
    tabAdvisory: "सुरक्षित खेती सलाह",
    tabHelp: "होर मदद चाहिदी ऐ?",
    symptomsTitle: "खेत च दिक्खने आले लक्षण",
    conditionsTitle: "रोग बधाने आला मौसम ते मौसमी असर",
    whenToCallTitle: "खेती माहिर कन्ने कदूं गल्ल करिए",
    nextStepsHeading: "तुंदे अग्ले कदम",
    nextStepsSub: "अज्ज अपने खेत च करने आह्ले जरूरी कम्म। कम्म होई गेया तां टिक करो।",
    markCompleted: "पूरा",
    pending: "बाकी",
    listenStep: "सुनो",
    culturalTitle: "खेत दी सफाई ते बचाव दे तरीके",
    chemicalTitle: "सुरक्षित दवाईयां दी सलाह",
    chemicalWarning: "ज़रूरी सूचना: कोई बी फफूंदनाशक दवाई छड़कने शा पैह्ले स्थानीय कृषि विज्ञान केंद्र (KVK) जां खेती अफसर कन्ने सलाह ज़रूर लओ।",
    kvkActionBtn: "नेड़े दा केवीके (KVK) लब्भो",
    kccCallBtn: "किसान कॉल सेंटर (1800-180-1551) पर फोन करो",
    askAIBtn: "किसानएआई कन्ने पुच्छो",
    verifiedSourceLabel: "स्रोत: आईसीएआर - केंद्रीय आलू अनुसंधान संस्थान (सीपीआरआई)",
    healthyBanner: "बड़ा चंगा! तुंदी आलू दी फसल पूरी तरियां निरोग ऐ ते कोई बीमारी नेई दिक्खी।",
  },
  bn: {
    pageTitle: "রোগ চিকিৎসা ও কৃষি নির্দেশিকা",
    pageSubtitle: "আপনার আলুর ফলন সুরক্ষিত রাখতে ব্যবহারিক, নিরাপদ ও আইসিএআর-যাচাইকৃত পদক্ষেপ।",
    selectedCondition: "বর্তমান ফসলের অবস্থা",
    switchCondition: "রোগ পরিবর্তন করুন",
    listenGuide: "সারাংশ শুনুন",
    stopAudio: "অডিও থামান",
    playingAudio: "বাজছে...",
    audioNotSupported: "এই ব্রাউজারে অডিও উপলব্ধ নয়।",
    dogriVoiceNote: "আঞ্চলিক অডিও সক্রিয়।",
    tabOverview: "রোগের পরিচিতি",
    tabSteps: "আপনার করণীয় পদক্ষেপ",
    tabAdvisory: "নিরাপদ কৃষি পরামর্শ",
    tabHelp: "বিশেষজ্ঞের সহায়তা",
    symptomsTitle: "ক্ষেতে দৃশ্যমান লক্ষণসমূহ",
    conditionsTitle: "অনুকূল আবহাওয়া ও পরিবেশ",
    whenToCallTitle: "কখন বিশেষজ্ঞের পরামর্শ নেবেন",
    nextStepsHeading: "আপনার করণীয় পদক্ষেপ",
    nextStepsSub: "আজই আপনার ক্ষেতে সম্পাদনের উপযোগী কাজ। সম্পন্ন হলে চিহ্নিত করুন।",
    markCompleted: "সম্পন্ন",
    pending: "বাকি",
    listenStep: "শুনুন",
    culturalTitle: "জৈব ও প্রতিরোধমূলক ক্ষেত ব্যবস্থাপনা",
    chemicalTitle: "নিরাপদ রাসায়নিক পরামর্শ ও সতর্কতা",
    chemicalWarning: "জরুরি সতর্কবার্তা: কোনো রাসায়নিক ছত্রাকনাশক স্প্রে করার আগে স্থানীয় কৃষি বিজ্ঞান কেন্দ্র (KVK) বা কৃষি আধিকারিকের সাথে পরামর্শ করুন। কিষাণ এআই কোনো অপরীক্ষিত ওষুধ ব্যবহারে উৎসাহ দেয় না।",
    kvkActionBtn: "নিকটস্থ কেভিকে খুঁজুন",
    kccCallBtn: "কিষাণ কল সেন্টারে ফোন করুন (1800-180-1551)",
    askAIBtn: "কিষাণ এআই-কে জিজ্ঞাসা করুন",
    verifiedSourceLabel: "উৎস: আইসিএআর - কেন্দ্রীয় আলু গবেষণা সংস্থা (সিপিআরআই)",
    healthyBanner: "চমৎকার! আপনার আলুর ক্ষেত সম্পূর্ণ সুস্থ এবং রোগমুক্ত দেখা যাচ্ছে।",
  },
  te: {
    pageTitle: "వ్యాధి నివారణ & వ్యవసాయ మార్గదర్శకాలు",
    pageSubtitle: "మీ బంగాళాదుంప పంటను సంరక్షించడానికి ఆచరణాత్మక, సురక్షితమైన మరియు ICAR ధృవీకరించిన చర్యలు.",
    selectedCondition: "ప్రస్తుత పంట పరిస్థితి",
    switchCondition: "పరిస్థితిని మార్చండి",
    listenGuide: "సారాంశం వినండి",
    stopAudio: "ఆడియో ఆపండి",
    playingAudio: "ప్లే అవుతోంది...",
    audioNotSupported: "ఈ బ్రౌజర్‌లో ఆడియో అందుబాటులో లేదు.",
    dogriVoiceNote: "వాయిస్ ఇంజిన్ సక్రియంగా ఉంది.",
    tabOverview: "వ్యాధి వివరాలు",
    tabSteps: "తదుపరి చర్యలు",
    tabAdvisory: "సురక్షిత వ్యవసాయ సలహా",
    tabHelp: "మరింత సహాయం కావాలా?",
    symptomsTitle: "కనిపించే లక్షణాలు",
    conditionsTitle: "వ్యాధిని ప్రోత్సహించే వాతావరణ పరిస్థితులు",
    whenToCallTitle: "నిపుణులను ఎప్పుడు సంప్రదించాలి",
    nextStepsHeading: "మీ తదుపరి చర్యలు",
    nextStepsSub: "ఈ రోజు మీ పొలంలో చేయవలసిన పనులు. పూర్తయిన తర్వాత గుర్తించండి.",
    markCompleted: "పూర్తయింది",
    pending: "పెండింగ్",
    listenStep: "వినండి",
    culturalTitle: "క్షేత్ర పరిశుభ్రత & నివారణ చర్యలు",
    chemicalTitle: "సురక్షిత రసాయన సలహా & నియంత్రణ",
    chemicalWarning: "ముఖ్యమైన భద్రతా నోటీసు: ఏదైనా రసాయన మందు పిచికారీ చేయడానికి ముందు స్థానిక కృషి విజ్ఞాన కేంద్రం (KVK) లేదా వ్యవసాయ అధికారితో సంప్రదించండి.",
    kvkActionBtn: "సమీప KVKను కనుగొనండి",
    kccCallBtn: "కిసాన్ కాల్ సెంటర్‌కు కాల్ చేయండి (1800-180-1551)",
    askAIBtn: "కిసాన్ ఏఐని అడగండి",
    verifiedSourceLabel: "మూలం: ICAR - కేంద్ర బంగాళాదుంప పరిశోధనా సంస్థ (CPRI)",
    healthyBanner: "అద్భుతం! మీ బంగాళాదుంప పంట ఆరోగ్యంగా మరియు తెగుళ్లు లేకుండా కనిపిస్తోంది.",
  },
  mr: {
    pageTitle: "रोग उपचार व कृषी मार्गदर्शन",
    pageSubtitle: "आपले बटाटा पीक सुरक्षित ठेवण्यासाठी व्यावहारिक, सुरक्षित आणि आयसीएआर-प्रमाणित उपाय.",
    selectedCondition: "सध्याची पीक स्थिती",
    switchCondition: "स्थिती बदला",
    listenGuide: "सारांश ऐका",
    stopAudio: "ऑडिओ थांबवा",
    playingAudio: "वाजत आहे...",
    audioNotSupported: "या ब्राउझरमध्ये ऑडिओ सुविधा उपलब्ध नाही.",
    dogriVoiceNote: "व्हॉइस इंजिन सक्रिय आहे.",
    tabOverview: "रोगाची माहिती",
    tabSteps: "पुढील पावले",
    tabAdvisory: "सुरक्षित कृषी सल्ला",
    tabHelp: "अधिक मदत हवी आहे?",
    symptomsTitle: "पिकावर दिसणारी लक्षणे",
    conditionsTitle: "रोग वाढवणारे हवामान व परिस्थिती",
    whenToCallTitle: "तज्ञांचा सल्ला कधी घ्यावा",
    nextStepsHeading: "तुमची पुढील पावले",
    nextStepsSub: "आज शेतात करावयाची कामे. पूर्ण झाल्यावर खूण करा.",
    markCompleted: "पूर्ण",
    pending: "प्रलंबित",
    listenStep: "ऐका",
    culturalTitle: "सांस्कृतिक व प्रतिबंधात्मक स्वच्छता",
    chemicalTitle: "सुरक्षित रासायनिक सल्ला व नियमन",
    chemicalWarning: "महत्त्वाची सूचना: कोणतीही रासायनिक बुरशीनाशक फवारणी करण्यापूर्वी आपल्या स्थानिक कृषी विज्ञान केंद्र (KVK) किंवा कृषी अधिकाऱ्यांचा सल्ला घ्या.",
    kvkActionBtn: "जवळचे केव्हीके (KVK) शोधा",
    kccCallBtn: "किसान कॉल सेंटरला फोन करा (1800-180-1551)",
    askAIBtn: "किसान एआयला विचारा",
    verifiedSourceLabel: "स्रोत: आयसीएआर - केंद्रीय बटाटा संशोधन संस्था (सीपीआरआय)",
    healthyBanner: "उत्कृष्ट! आपले बटाटा पीक निरोगी असून त्यावर कोणत्याही रोगाची लक्षणे दिसत नाहीत.",
  },
};

export const DISEASE_GUIDANCE = {
  "Early Blight": {
    scientificName: "Alternaria solani",
    imageKey: "early_blight",
    badgeType: "warning",
    translations: {
      en: {
        title: "Early Blight",
        vernacularName: "Agheti Jhulsa (अगेती झुलसा)",
        summary:
          "Early Blight is a fungal infection caused by Alternaria solani. It primarily attacks older lower leaves first, causing dry circular spots that resemble an archery target board.",
        audioSummary:
          "Early Blight is detected. This is a fungal disease that starts on lower leaves with dark target-board spots. Do not panic. Remove affected lower leaves, stop overhead sprinkling, and keep your field well-ventilated.",
        symptoms: [
          "Dark brown or black oval spots with concentric rings ('target-board' pattern) on older lower leaves.",
          "Yellowing (chlorosis) halo tissue surrounding individual dry spots.",
          "Premature leaf drop starting from the bottom of the plant moving upward.",
          "In severe cases, stem collar lesions and dark sunken spots on exposed tubers.",
        ],
        conditions: [
          "Warm daytime temperatures between 24°C and 30°C.",
          "Alternating wet and dry periods (morning dew followed by hot dry afternoons).",
          "Dense, poorly spaced plant canopies with limited airflow.",
          "Crops under nutrient stress, especially low nitrogen or potassium.",
        ],
        whenToCall: [
          "If target spots spread rapidly to upper young leaves within 48 to 72 hours.",
          "If more than 15% of plants in your plot show bottom-leaf yellowing and leaf loss.",
          "Before applying any curative chemical fungicide to confirm the proper formulation.",
        ],
        nextSteps: [
          {
            id: "eb-step-1",
            title: "Prune Infected Lower Leaves",
            desc: "Carefully snip off heavily spotted bottom leaves showing target rings. Place them directly in a bag and destroy them away from the field. Do not drop them in the soil furrow.",
            audio: "Step one: Carefully snip off heavily spotted lower leaves. Place them in a bag and burn or bury them far away from the field.",
          },
          {
            id: "eb-step-2",
            title: "Switch to Furrow or Drip Irrigation",
            desc: "Avoid overhead sprinkler irrigation which keeps foliage wet for hours. Irrigate in furrows early in the morning so the sun quickly dries leaf surfaces.",
            audio: "Step two: Avoid overhead sprinklers. Water through furrows early in the morning so leaves dry quickly in sunlight.",
          },
          {
            id: "eb-step-3",
            title: "Disinfect Field Cutting Tools",
            desc: "Wipe sickles, pruning shears, and footwear with a mild disinfectant or soapy water after working in infected plots to avoid carrying fungal spores into healthy rows.",
            audio: "Step three: Wash your tools and footwear with soap water so fungal spores do not spread to healthy potato plots.",
          },
          {
            id: "eb-step-4",
            title: "Plan Crop Rotation for Next Season",
            desc: "Alternaria spores survive in soil debris. Do not plant potatoes, tomatoes, or brinjals in this exact plot next season. Rotate with wheat, mustard, or pulses.",
            audio: "Step four: Rotate your crop next season with wheat, mustard, or pulses. Avoid planting tomato or brinjal on this plot.",
          },
        ],
        culturalPractices: [
          "Space rows at 60 cm and plants at 20 cm to promote vigorous cross-canopy airflow.",
          "Apply balanced NPK fertilizer according to soil test recommendations; avoid excessive nitrogen late in vegetative growth.",
          "Clear and burn post-harvest potato haulms and weed hosts (like Solanum nigrum) around field borders.",
          "Maintain proper hilling (mounding soil around potato bases) to prevent fungal spores from washing into root zones.",
        ],
        chemicalAdvisory: [
          "Consult your local KVK or Block Agriculture Officer before spraying any chemical fungicide.",
          "Standard preventive contact fungicides (e.g., Mancozeb 75% WP @ 2-2.5 g/L water) are recommended by ICAR only at early onset before widespread necrosis.",
          "Always wear protective clothing, rubber gloves, and a face mask during any chemical preparation or application.",
          "Observe a mandatory Pre-Harvest Interval (PHI) of at least 14 days between final spray and potato harvest.",
        ],
      },
      hi: {
        title: "अगेती झुलसा",
        vernacularName: "अर्ली ब्लाइट (Alternaria solani)",
        summary:
          "अगेती झुलसा एक फफूंद जनित रोग है। यह सबसे पहले पौधे की निचली पुरानी पत्तियों पर गोल भूरे-काले धब्बे बनाता है, जो तीरंदाजी के निशाने जैसे छल्लेदार दिखते हैं।",
        audioSummary:
          "आपकी फसल में अगेती झुलसा के लक्षण हैं। यह बीमारी निचली पत्तियों पर छल्लेदार धब्बों से शुरू होती है। घबराएं नहीं। ग्रसित निचली पत्तियों को तोड़कर खेत से दूर नष्ट करें और ऊपर से पानी छिड़कना बंद करें।",
        symptoms: [
          "पुरानी निचली पत्तियों पर भूरे-काले छल्लेदार गोल धब्बे (टारगेट बोर्ड की तरह)।",
          "धब्बों के चारों ओर पत्ती का पीला पड़ना।",
          "पौधे के निचले हिस्से से पत्तियों का सूखकर गिरना।",
          "गंभीर स्थिति में तने पर गहरे घाव और आलू के कंदों पर काले धंसे हुए निशान।",
        ],
        conditions: [
          "दिन का तापमान 24°C से 30°C के बीच होना।",
          "सुबह ओस या नमी और दोपहर में तेज धूप का बारी-बारी होना।",
          "पौधों के बीच कम दूरी और हवा का सही संचार न होना।",
          "मिट्टी में पोटाश या नाइट्रोजन की कमी से कमजोर पौधे।",
        ],
        whenToCall: [
          "यदि धब्बे 48 से 72 घंटों के भीतर नई ऊपरी पत्तियों पर फैलने लगें।",
          "यदि खेत के 15% से अधिक पौधों की निचली पत्तियां पीली पड़कर गिरने लगें।",
          "कोई भी रासायनिक दवा छिड़कने से पहले सही दवा और मात्रा की पुष्टि हेतु।",
        ],
        nextSteps: [
          {
            id: "eb-step-1",
            title: "बीमार निचली पत्तियों को हटाएं",
            desc: "छल्लेदार धब्बों वाली निचली पत्तियों को सावधानी से तोड़ें। उन्हें थैली में भरकर खेत से दूर ले जाकर नष्ट करें या जमीन में दबाएं।",
            audio: "पहला कदम: धब्बे वाली निचली पत्तियों को तोड़कर थैले में रखें और खेत से दूर गड्ढे में दबाएं।",
          },
          {
            id: "eb-step-2",
            title: "नाली द्वारा सुबह सिंचाई करें",
            desc: "फव्वारे या ऊपर से पानी देने से बचें। सुबह के समय क्यारियों/नालियों में पानी दें ताकि दिन की धूप में पत्तियां जल्दी सूख जाएं।",
            audio: "दूसरा कदम: ऊपर से पानी न छिड़कें। सुबह के समय नाली से पानी दें ताकि पत्तियां धूप में जल्दी सूख सकें।",
          },
          {
            id: "eb-step-3",
            title: "खेत के औजारों को साफ रखें",
            desc: "बीमार क्यारी में काम करने के बाद खुरपी, दरांती और जूते साबुन के पानी से धोएं ताकि फफूंद के बीजाणु स्वस्थ पौधों तक न पहुंचें।",
            audio: "तीसरा कदम: खुरपी और औजारों को साबुन पानी से धोएं ताकि बीमारी दूसरे स्वस्थ पौधों में न फैले।",
          },
          {
            id: "eb-step-4",
            title: "अगली फसल में फसल चक्र अपनाएं",
            desc: "इस खेत में अगले साल आलू, टमाटर या बैंगन न लगाएं। गेहूं, सरसों या दालों की फसल लगाएं ताकि फफूंद समाप्त हो सके।",
            audio: "चौथा कदम: अगले मौसम में इस खेत में आलू या टमाटर न लगाएं। गेहूं या सरसों की फसल लगाएं।",
          },
        ],
        culturalPractices: [
          "कतार से कतार की दूरी 60 सेमी और पौधे से पौधे की दूरी 20 सेमी रखें ताकि धूप और हवा मिल सके।",
          "संतुलित खाद का प्रयोग करें; अंतिम अवस्था में अधिक यूरिया देने से बचें।",
          "फसल कटाई के बाद खेत से पुरानी पत्तियों और खरपतवार को पूरी तरह साफ करें।",
          "आलू पर मिट्टी अच्छी तरह चढ़ाएं (मट्टी चढ़ाना) ताकि फफूंद के अंश कंदों तक न पहुंचें।",
        ],
        chemicalAdvisory: [
          "किसी भी रासायनिक फफूंदनाशक का प्रयोग करने से पहले अपने नजदीकी कृषि विज्ञान केंद्र (केवीके) से संपर्क करें।",
          "आईसीएआर दिशानिर्देशों के अनुसार रोग के शुरुआती लक्षण दिखने पर संपर्क फफूंदनाशक (जैसे मैंकोजेब 75% WP @ 2-2.5 ग्राम प्रति लीटर पानी) का परामर्श दिया जाता है।",
          "दवाई बनाते और छिड़कते समय रबर के दस्ताने और मास्क जरूर पहनें।",
          "आलू की खुदाई से कम से कम 14 दिन पहले किसी भी प्रकार का रासायनिक छिड़काव बंद कर दें।",
        ],
      },
      pa: {
        title: "ਅਗੇਤਾ ਝੁਲਸ ਰੋਗ",
        vernacularName: "ਅਗੇਤਾ ਝੁਲਸਾ (Alternaria solani)",
        summary:
          "ਅਗੇਤਾ ਝੁਲਸ ਰੋਗ ਉੱਲੀ ਕਾਰਨ ਹੁੰਦਾ ਹੈ। ਇਹ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਬੂਟੇ ਦੇ ਹੇਠਲੇ ਪੁਰਾਣੇ ਪੱਤਿਆਂ 'ਤੇ ਗੋਲ ਭੂਰੇ-ਕਾਲੇ ਨਿਸ਼ਾਨ ਬਣਾਉਂਦਾ ਹੈ ਜੋ ਨਿਸ਼ਾਨੇਬਾਜ਼ੀ ਵਾਲੇ ਬੋਰਡ ਵਾਂਗ ਗੋਲ ਚੱਕਰਾਂ ਵਰਗੇ ਦਿਸਦੇ ਹਨ।",
        audioSummary:
          "ਤੁਹਾਡੀ ਫਸਲ ਵਿੱਚ ਅਗੇਤੇ ਝੁਲਸ ਰੋਗ ਦੇ ਲੱਛਣ ਹਨ। ਇਹ ਬਿਮਾਰੀ ਹੇਠਲੇ ਪੱਤਿਆਂ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ। ਘਬਰਾਓ ਨਾ। ਬਿਮਾਰ ਪੱਤਿਆਂ ਨੂੰ ਤੋੜ ਕੇ ਖੇਤ ਤੋਂ ਦੂਰ ਦਬਾ ਦਿਓ ਅਤੇ ਪੱਤਿਆਂ 'ਤੇ ਪਾਣੀ ਛਿੜਕਣਾ ਬੰਦ ਕਰੋ।",
        symptoms: [
          "ਹੇਠਲੇ ਪੁਰਾਣੇ ਪੱਤਿਆਂ ਉੱਤੇ ਗੋਲ ਚੱਕਰਾਂ ਵਾਲੇ ਭੂਰੇ-ਕਾਲੇ ਦਾਗ਼।",
          "ਦਾਗ਼ਾਂ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਪੱਤੇ ਦਾ ਪੀਲਾ ਪੈਣਾ।",
          "ਹੇਠਲੇ ਪੱਤਿਆਂ ਦਾ ਸੁੱਕ ਕੇ ਝੜਨਾ।",
          "ਗੰਭੀਰ ਹਾਲਤ ਵਿੱਚ ਤਣੇ ਉੱਤੇ ਕਾਲੇ ਜ਼ਖ਼ਮ।"
        ],
        conditions: [
          "ਦਿਨ ਦਾ ਤਾਪਮਾਨ 24°C ਤੋਂ 30°C ਦੇ ਵਿਚਕਾਰ ਹੋਣਾ।",
          "ਸਵੇਰੇ ਤਰੇਲ ਅਤੇ ਬਾਅਦ ਦੁਪਹਿਰ ਤੇਜ਼ ਧੁੱਪ ਦਾ ਹੋਣਾ।",
          "ਬੂਟਿਆਂ ਦਾ ਸੰਘਣਾ ਹੋਣਾ ਅਤੇ ਹਵਾ ਦਾ ਸਹੀ ਲਾਂਘਾ ਨਾ ਹੋਣਾ।"
        ],
        whenToCall: [
          "ਜੇਕਰ ਦਾਗ਼ 2-3 ਦਿਨਾਂ ਵਿੱਚ ਉੱਪਰਲੇ ਨਵੇਂ ਪੱਤਿਆਂ ਵੱਲ ਵਧਣ ਲੱਗਣ।",
          "ਜੇਕਰ 15% ਤੋਂ ਵੱਧ ਬੂਟਿਆਂ ਦੇ ਪੱਤੇ ਪੀਲੇ ਪੈ ਜਾਣ।",
          "ਕੋਈ ਵੀ ਸਪਰੇਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮਾਹਿਰਾਂ ਦੀ ਸਲਾਹ ਲੈਣ ਲਈ।"
        ],
        nextSteps: [
          {
            id: "eb-step-1",
            title: "ਬਿਮਾਰ ਪੱਤੇ ਤੋੜੋ",
            desc: "ਦਾਗ਼ਾਂ ਵਾਲੇ ਹੇਠਲੇ ਪੱਤਿਆਂ ਨੂੰ ਤੋੜ ਕੇ ਲਿਫ਼ਾਫ਼ੇ ਵਿੱਚ ਪਾਓ ਅਤੇ ਖੇਤ ਤੋਂ ਬਾਹਰ ਟੋਏ ਵਿੱਚ ਦਬਾ ਦਿਓ।",
            audio: "ਪਹਿਲਾ ਕਦਮ: ਬਿਮਾਰ ਪੱਤੇ ਤੋੜ ਕੇ ਖੇਤ ਤੋਂ ਦੂਰ ਟੋਏ ਵਿੱਚ ਦਬਾਓ।",
          },
          {
            id: "eb-step-2",
            title: "ਸਵੇਰ ਵੇਲੇ ਖਾਲੀਆਂ ਰਾਹੀਂ ਪਾਣੀ ਲਗਾਓ",
            desc: "ਫੁਹਾਰੇ ਰਾਹੀਂ ਪਾਣੀ ਨਾ ਲਗਾਓ। ਸਵੇਰ ਵੇਲੇ ਖਾਲੀਆਂ ਰਾਹੀਂ ਪਾਣੀ ਦਿਓ ਤਾਂ ਜੋ ਧੁੱਪ ਨਾਲ ਪੱਤੇ ਸੁੱਕ ਜਾਣ।",
            audio: "ਦੂਜਾ ਕਦਮ: ਫੁਹਾਰੇ ਨਾਲ ਪਾਣੀ ਨਾ ਲਾਓ, ਸਵੇਰ ਵੇਲੇ ਖਾਲੀਆਂ ਰਾਹੀਂ ਪਾਣੀ ਦਿਓ।",
          },
          {
            id: "eb-step-3",
            title: "ਸੰਦਾਂ ਦੀ ਸਫ਼ਾਈ",
            desc: "ਬਿਮਾਰ ਖੇਤ ਵਿੱਚ ਕੰਮ ਕਰਨ ਤੋਂ ਬਾਅਦ ਖੁਰਪੀ ਅਤੇ ਸੰਦਾਂ ਨੂੰ ਸਾਬਣ ਵਾਲੇ ਪਾਣੀ ਨਾਲ ਧੋਵੋ।",
            audio: "ਤੀਜਾ ਕਦਮ: ਖੁਰਪੀ ਅਤੇ ਸੰਦਾਂ ਨੂੰ ਸਾਬਣ ਨਾਲ ਧੋਵੋ ਤਾਂ ਜੋ ਬਿਮਾਰੀ ਨਾ ਫੈਲੇ।",
          },
          {
            id: "eb-step-4",
            title: "ਅਗਲੇ ਸਾਲ ਫਸਲੀ ਚੱਕਰ ਅਪਣਾਓ",
            desc: "ਅਗਲੇ ਸਾਲ ਇਸ ਖੇਤ ਵਿੱਚ ਆਲੂ ਜਾਂ ਟਮਾਟਰ ਨਾ ਲਗਾਓ। ਕਣਕ ਜਾਂ ਸਰ੍ਹੋਂ ਦੀ ਬਿਜਾਈ ਕਰੋ।",
            audio: "ਚੌਥਾ ਕਦਮ: ਅਗਲੇ ਸਾਲ ਇਸ ਖੇਤ ਵਿੱਚ ਕਣਕ ਜਾਂ ਸਰ੍ਹੋਂ ਬੀਜੋ।",
          },
        ],
        culturalPractices: [
          "ਕਤਾਰਾਂ ਵਿਚਕਾਰ 60 ਸੈਂਟੀਮੀਟਰ ਦੀ ਵਿੱਥ ਰੱਖੋ ਤਾਂ ਜੋ ਹਵਾ ਲੱਗਦੀ ਰਹੇ।",
          "ਸੰਤੁਲਿਤ ਖਾਦ ਦੀ ਵਰਤੋਂ ਕਰੋ, ਆਖ਼ਰੀ ਦਿਨਾਂ ਵਿੱਚ ਜ਼ਿਆਦਾ ਯੂਰੀਆ ਨਾ ਪਾਓ।",
          "ਆਲੂਆਂ 'ਤੇ ਮਿੱਟੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਚਾੜ੍ਹੋ।"
        ],
        chemicalAdvisory: [
          "ਕੋਈ ਵੀ ਉੱਲੀਨਾਸ਼ਕ ਵਰਤਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਨੇੜਲੇ ਕੇਵੀਕੇ (KVK) ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
          "ਲੱਛਣ ਦਿਖਣ 'ਤੇ ਮਾਹਿਰਾਂ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਅਨੁਸਾਰ ਹੀ ਸਪਰੇਅ ਕਰੋ।",
          "ਦਵਾਈ ਛਿੜਕਣ ਵੇਲੇ ਮਾਸਕ ਅਤੇ ਦਸਤਾਨੇ ਜ਼ਰੂਰ ਪਹਿਨੋ।"
        ],
      },
      doi: {
        title: "अगेती झुलसा",
        vernacularName: "अगेती झुलसा रोग (Alternaria solani)",
        summary:
          "अगेती झुलसा इक फफूंद दी बीमारी ऐ। एह् सबने शा पैह्ले बूटे दे थल्लड़े पुराने पत्तें पर गोल भूरे-काले दाग़ बनांदी ऐ जेहड़े निशाने आले गोल चक्रे थ्होंदे न।",
        audioSummary:
          "तुंदी फसल च अगेती झुलसा दे लक्षण न। एह् थल्लड़े पत्तें थमां शुरू होंदी ऐ। परेशान मत होओ। बीमार पत्तें गी तोड़ीयै खेत शा दूर दबाइयो।",
        symptoms: [
          "थल्लड़े पुराने पत्तें पर भूरे-काले गोल दाग़।",
          "दाग़ें दे आले-दुआले पत्तें दा पीला पोना।",
          "थल्लड़े पत्तें दा सुक्कीयै झड़ना।"
        ],
        conditions: [
          "दिन दा तापमान 24 लेई 30 डिग्री होना।",
          "सवेरे तरील ते बाद च धूप निकलना।",
          "बूटें दे बिच्च हवा नेईं लग्गना।"
        ],
        whenToCall: [
          "जेकर दाग़ 2-3 दिनें च उप्परले नमें पत्तें तगर पुज्जी जान।",
          "जेकर खेत च 15% शा मते बूटें दे पत्ते पीले पौने लग्गन।"
        ],
        nextSteps: [
          {
            id: "eb-step-1",
            title: "बीमार पत्ते तोड़ो",
            desc: "दाग़ें आले थल्लड़े पत्तें गी तोड़ीयै लिफ़ाफ़े च पाओ ते खेत शा दूर टोए च दबाइयो।",
            audio: "पैह् ला कदम: बीमार पत्ते तोड़ीयै खेत शा दूर टोए च दबाओ।",
          },
          {
            id: "eb-step-2",
            title: "नाली राएं सवेरे पानी लाओ",
            desc: "उप्पर शा पानी मत छिड़को। सवेरे नालियें राएं पानी लाओ तां जे पत्ते धूपै कन्ने सुक्की जान।",
            audio: "दूआ कदम: उप्पर शा पानी मत पाओ, सवेरे नाली च पानी लाओ।",
          },
          {
            id: "eb-step-3",
            title: "औजारें गी साफ रक्खो",
            desc: "खेत च कम्म करने दे बाद खुरपी ते औजारें गी साबन दे पानी कन्ने धोवो।",
            audio: "त्रीया कदम: औजारें गी साबन दे पानी कन्ने धोवो।",
          },
          {
            id: "eb-step-4",
            title: "अग्ले ब’रे फसल बदलो",
            desc: "अग्ले ब’रे इस खेत च आलू जां टमाटर मत लाओ, कनक जां सर्हों लाओ।",
            audio: "चौथा कदम: अग्ले ब’रे इस खेत च कनक जां सर्हों बीजो।",
          },
        ],
        culturalPractices: [
          "बूटें दे बश्कार 60 सेंटीमीटर दी दूरी रक्खो तां जे हवा लग्गे।",
          "आलू पर मट्टी चंगी चाढ़ो तां जे बीमारी कंदें तगर नेईं पुज्जे।"
        ],
        chemicalAdvisory: [
          "कोई बी दवाई छड़कने शा पैह्ले नजदीकी केवीके (KVK) जां खेती अफसर कन्ने सलाह लओ।",
          "दवाई छड़कने बेले मूंह पर कपड़ा जां मास्क ज़रूर बन्हो।"
        ],
      },
    },
  },
  "Late Blight": {
    scientificName: "Phytophthora infestans",
    imageKey: "late_blight",
    badgeType: "danger",
    translations: {
      en: {
        title: "Late Blight",
        vernacularName: "Pichheti Jhulsa (पछेती झुलसा)",
        summary:
          "Late Blight is a highly destructive oomycete disease caused by Phytophthora infestans. Under cool and foggy conditions, it can destroy an entire potato canopy within a week.",
        audioSummary:
          "Late Blight detected. Attention! This is an aggressive blight that spreads rapidly in cool, humid weather. Immediately scout low areas, inspect leaf undersides for white fungal mold, and contact your local KVK without delay.",
        symptoms: [
          "Irregular water-soaked pale green to dark brown lesions at leaf tips and margins.",
          "Rapid purplish-black blighting and foul decaying odor in damp fields.",
          "Fine white cottony fungal growth visible on the undersides of leaves during high humidity (early mornings).",
          "Sunken reddish-brown dry or wet rot on potato tubers extending into the flesh.",
        ],
        conditions: [
          "Cool temperatures between 12°C and 20°C.",
          "High relative humidity (> 90%) or prolonged fog, rain, and heavy morning dew exceeding 8-10 hours.",
          "Cloudy, overcast skies with low sunlight.",
          "Waterlogged fields and low-lying hollows.",
        ],
        whenToCall: [
          "Immediately upon confirming water-soaked spots with white underside mildew.",
          "If weather forecasts predict 48+ hours of continuous rain or dense winter fog.",
          "Before taking community-level spraying actions across neighboring plots.",
        ],
        nextSteps: [
          {
            id: "lb-step-1",
            title: "Rogue & Isolate Infected Plants",
            desc: "Quickly pull out severely diseased plants showing water-soaked rot. Enclose them in plastic sacks inside the field and bury them deeply outside the plot. Do not throw on cull piles.",
            audio: "Step one: Carefully pull out infected plants showing water-soaked rot. Put them in plastic bags and bury them deeply away from your fields.",
          },
          {
            id: "lb-step-2",
            title: "High Ridging Around Potato Tubers",
            desc: "Earth up soil mounds (earthing up) around the base of your plants immediately. High soil ridges act as a barrier to stop fungal zoospores from washing down into developing tubers during rain.",
            audio: "Step two: Mound more soil around the stems. High ridges prevent rainwater from washing fungal spores down to your potatoes.",
          },
          {
            id: "lb-step-3",
            title: "Halt Afternoon Overhead Watering",
            desc: "Cease all late afternoon or sprinkler irrigation immediately. Prolonged night-time foliage wetness triggers explosive spore release.",
            audio: "Step three: Stop evening irrigation immediately. Leaves must not stay wet through the cold night.",
          },
          {
            id: "lb-step-4",
            title: "Report Outbreak to Nearest KVK / Ag Officer",
            desc: "Late Blight moves across village clusters via wind. Contact your local Krishi Vigyan Kendra immediately for the approved emergency regional spray advisory.",
            audio: "Step four: Alert your local KVK or agricultural office right away. Late blight spreads across whole villages by wind.",
          },
        ],
        culturalPractices: [
          "Plant CPRI-certified blight-resistant varieties (such as Kufri Girdhari, Kufri Himalini, Kufri Jyoti, or Kufri Pukhraj).",
          "Eliminate volunteer potato plants and cull tuber piles before planting season; cull piles are the primary winter source of spores.",
          "Scout fields at least 3 times a week during cold, foggy winter weeks, prioritizing shaded corners and depressional pockets.",
          "Harvest tubers only 10-15 days after killing the vines (dehaulming) to allow tuber skin to harden and avoid contact with live foliage spores.",
        ],
        chemicalAdvisory: [
          "Late Blight requires immediate technical guidance from your local KVK agronomist.",
          "ICAR-CPRI recommends preventive protective sprays before disease appearance when weather conditions become favorable (cool and humid).",
          "If disease has already appeared, systematic curative fungicides recommended by your state agricultural university must be used strictly per label guidelines.",
          "Never spray during strong winds or right before rain, and wear certified protective safety gear at all times.",
        ],
      },
      hi: {
        title: "पछेती झुलसा",
        vernacularName: "लेट ब्लाइट (Phytophthora infestans)",
        summary:
          "पछेती झुलसा आलू का सबसे घातक रोग है जो फाइटोफ्थोरा इन्फेस्टन्स फफूंद के कारण होता है। ठंडा और कोहरे वाले मौसम में यह रोग कुछ ही दिनों में पूरी फसल को नष्ट कर सकता है।",
        audioSummary:
          "सावधान! पछेती झुलसा रोग की पहचान हुई है। यह ठंडे और कोहरे वाले मौसम में बहुत तेजी से फैलता है। तुरंत ग्रसित पौधों को हटाएं, आलू पर मिट्टी चढ़ाएं और बिना देरी अपने नजदीकी केवीके से संपर्क करें।",
        symptoms: [
          "पत्तियों के किनारों पर पानी से भीगे हुए भूरे-काले धब्बे।",
          "सुबह के समय अधिक नमी में पत्तियों के नीचे सफेद रंग की फफूंद (कपास जैसी रुई) दिखाई देना।",
          "पत्तियों का तेजी से झुलसना और खेत से सड़ी हुई सड़ांध आना।",
          "आलू के कंदों पर तांबे जैसे भूरे-बैंगनी धब्बे और गूदे का सड़ना।",
        ],
        conditions: [
          "ठंडा मौसम (तापमान 12°C से 20°C के बीच)।",
          "लगातार कोहरा, रिमझिम बारिश या 90% से अधिक नमी का बना रहना।",
          "बादल छाए रहना और धूप न निकलना।",
          "खेत में पानी का भराव होना।",
        ],
        whenToCall: [
          "पत्ती के नीचे सफेद फफूंद दिखते ही बिना किसी देरी के।",
          "मौसम विभाग द्वारा लगातार बारिश या घने कोहरे की चेतावनी मिलने पर।",
          "पूरे गांव या पड़ोस के खेतों में एक साथ रोकथाम के उपाय करने हेतु।",
        ],
        nextSteps: [
          {
            id: "lb-step-1",
            title: "बीमार पौधों को उखाड़कर नष्ट करें",
            desc: "अत्यधिक सड़े हुए पौधों को तुरंत उखाड़ें। उन्हें खेत के अंदर ही प्लास्टिक बोरी में बंद करें और खेत से दूर गहरे गड्ढे में दबाएं।",
            audio: "पहला कदम: ग्रसित पौधों को तुरंत उखाड़कर प्लास्टिक की बोरी में रखें और खेत से दूर गहरे गड्ढे में दबाएं।",
          },
          {
            id: "lb-step-2",
            title: "पौधों पर ऊंची मिट्टी चढ़ाएं",
            desc: "आलू के पौधों की जड़ों पर तुरंत ऊंची मिट्टी चढ़ाएं। इससे बारिश के पानी के साथ फफूंद के बीजाणु नीचे कंदों तक नहीं पहुंच पाएंगे।",
            audio: "दूसरा कदम: पौधों पर तुरंत ऊंची मिट्टी चढ़ाएं ताकि बारिश के पानी से बीमारी कंदों तक न पहुंचे।",
          },
          {
            id: "lb-step-3",
            title: "दोपहर बाद सिंचाई बंद करें",
            desc: "शाम के समय पानी देना तुरंत बंद करें। रातभर पत्तियों का गीला रहना रोग के बीजाणुओं को बेतहाशा फैलाता है।",
            audio: "तीसरा कदम: शाम के समय पानी देना बंद करें। पत्तियां रात में गीली नहीं रहनी चाहिए।",
          },
          {
            id: "lb-step-4",
            title: "केवीके या कृषि अधिकारी को सूचित करें",
            desc: "पछेती झुलसा हवा के जरिए पूरे इलाके में फैलता है। तुरंत अपने नजदीकी केवीके से आपातकालीन छिड़काव की सलाह लें।",
            audio: "चौथा कदम: अपने नजदीकी केवीके या कृषि केंद्र को तुरंत बताएं। यह रोग हवा से पूरे गांव में फैल सकता है।",
          },
        ],
        culturalPractices: [
          "हमेशा सीपीआरआई द्वारा प्रमाणित रोगरोधी किस्में (जैसे कुफरी गिरधारी, कुफरी ज्योति, कुफरी पुखराज) ही लगाएं।",
          "खेत के आसपास पिछले साल के फेंके हुए सड़े आलू के ढेरों को नष्ट करें; वे ही रोग के प्राथमिक स्रोत होते हैं।",
          "कोहरे वाले दिनों में सप्ताह में कम से कम 3 बार खेत का निरीक्षण करें।",
          "खुदाई से 10-15 दिन पहले पौधों की बेल काट दें (डिहॉल्मिंग) ताकि कंदों का छिलका सख्त हो जाए।",
        ],
        chemicalAdvisory: [
          "पछेती झुलसा के लिए तुरंत अपने नजदीकी केवीके कृषि वैज्ञानिक से संपर्क करें।",
          "आईसीएआर दिशानिर्देशों के अनुसार अनुकूल मौसम (ठंड व नमी) बनते ही रोग आने से पहले सुरक्षात्मक छिड़काव जरूरी होता है।",
          "रोग आ जाने पर विश्वविद्यालय द्वारा अनुशंसित प्रणालीगत (सिस्टमिक) दवाइयों का ही प्रयोग करें।",
          "तेज हवा या बारिश से ठीक पहले छिड़काव न करें और सुरक्षा किट जरूर पहनें।",
        ],
      },
      pa: {
        title: "ਪਛੇਤਾ ਝੁਲਸ ਰੋਗ",
        vernacularName: "ਪਛੇਤਾ ਝੁਲਸਾ (Phytophthora infestans)",
        summary:
          "ਪਛੇਤਾ ਝੁਲਸ ਰੋਗ ਆਲੂ ਦਾ ਸਭ ਤੋਂ ਖ਼ਤਰਨਾਕ ਰੋਗ ਹੈ। ਠੰਢੇ ਅਤੇ ਧੁੰਦ ਵਾਲੇ ਮੌਸਮ ਵਿੱਚ ਇਹ ਬਿਮਾਰੀ ਕੁਝ ਹੀ ਦਿਨਾਂ ਵਿੱਚ ਸਾਰੀ ਫਸਲ ਨੂੰ ਤਬਾਹ ਕਰ ਸਕਦੀ ਹੈ।",
        audioSummary:
          "ਸਾਵਧਾਨ! ਪਛੇਤੇ ਝੁਲਸ ਰੋਗ ਦੇ ਲੱਛਣ ਮਿਲੇ ਹਨ। ਠੰਢ ਅਤੇ ਧੁੰਦ ਵਿੱਚ ਇਹ ਬਹੁਤ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦਾ ਹੈ। ਬਿਮਾਰ ਬੂਟਿਆਂ ਨੂੰ ਤੁਰੰਤ ਹਟਾਓ, ਮਿੱਟੀ ਚਾੜ੍ਹੋ ਅਤੇ ਆਪਣੇ ਨੇੜਲੇ ਕੇਵੀਕੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
        symptoms: [
          "ਪੱਤਿਆਂ ਦੇ ਕਿਨਾਰਿਆਂ 'ਤੇ ਪਾਣੀ ਭਿੱਜੇ ਭੂਰੇ-ਕਾਲੇ ਦਾਗ਼।",
          "ਸਵੇਰ ਵੇਲੇ ਪੱਤਿਆਂ ਦੇ ਹੇਠਾਂ ਚਿੱਟੀ ਰੂੰ ਵਰਗੀ ਉੱਲੀ ਦਾ ਦਿਖਾਈ ਦੇਣਾ।",
          "ਪੱਤਿਆਂ ਦਾ ਤੇਜ਼ੀ ਨਾਲ ਸੜਨਾ ਅਤੇ ਬਦਬੂ ਆਉਣਾ।",
          "ਆਲੂਆਂ ਦੇ ਗੁੱਦੇ ਦਾ ਅੰਦਰੋਂ ਸੜਨਾ।"
        ],
        conditions: [
          "ਤਾਪਮਾਨ 12°C ਤੋਂ 20°C ਦੇ ਵਿਚਕਾਰ ਹੋਣਾ।",
          "ਲਗਾਤਾਰ ਧੁੰਦ, ਬੱਦਲਵਾਈ ਜਾਂ 90% ਤੋਂ ਵੱਧ ਨਮੀ ਰਹਿਣਾ।",
          "ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਦਾ ਖੜ੍ਹਨਾ।"
        ],
        whenToCall: [
          "ਪੱਤੇ ਹੇਠਾਂ ਚਿੱਟੀ ਉੱਲੀ ਦਿਖਦੇ ਸਾਰ ਹੀ।",
          "ਧੁੰਦ ਅਤੇ ਮੀਂਹ ਦੀ ਚਿਤਾਵਨੀ ਮਿਲਣ 'ਤੇ।",
          "ਸਾਰੇ ਇਲਾਕੇ ਵਿੱਚ ਰੋਕਥਾਮ ਲਈ ਸਾਂਝੀ ਸਲਾਹ ਲੈਣ ਲਈ।"
        ],
        nextSteps: [
          {
            id: "lb-step-1",
            title: "ਬਿਮਾਰ ਬੂਟੇ ਪੁੱਟ ਕੇ ਦਬਾਓ",
            desc: "ਸੜੇ ਹੋਏ ਬੂਟਿਆਂ ਨੂੰ ਖੇਤ ਵਿੱਚ ਹੀ ਬੋਰੀ ਵਿੱਚ ਬੰਦ ਕਰਕੇ ਖੇਤ ਤੋਂ ਦੂਰ ਡੂੰਘੇ ਟੋਏ ਵਿੱਚ ਦਬਾਓ।",
            audio: "ਪਹਿਲਾ ਕਦਮ: ਬਿਮਾਰ ਬੂਟਿਆਂ ਨੂੰ ਪੁੱਟ ਕੇ ਖੇਤ ਤੋਂ ਦੂਰ ਡੂੰਘੇ ਟੋਏ ਵਿੱਚ ਦਬਾਓ।",
          },
          {
            id: "lb-step-2",
            title: "ਬੂਟਿਆਂ 'ਤੇ ਉੱਚੀ ਮਿੱਟੀ ਚਾੜ੍ਹੋ",
            desc: "ਆਲੂਆਂ 'ਤੇ ਤੁਰੰਤ ਉੱਚੀ ਮਿੱਟੀ ਚਾੜ੍ਹੋ ਤਾਂ ਜੋ ਮੀਂਹ ਦਾ ਪਾਣੀ ਬਿਮਾਰੀ ਨੂੰ ਹੇਠਾਂ ਆਲੂਆਂ ਤੱਕ ਨਾ ਲੈ ਜਾਵੇ।",
            audio: "ਦੂਜਾ ਕਦਮ: ਬੂਟਿਆਂ 'ਤੇ ਉੱਚੀ ਮਿੱਟੀ ਚਾੜ੍ਹੋ ਤਾਂ ਜੋ ਆਲੂ ਬਚ ਸਕਣ।",
          },
          {
            id: "lb-step-3",
            title: "ਸ਼ਾਮ ਵੇਲੇ ਪਾਣੀ ਲਾਉਣਾ ਬੰਦ ਕਰੋ",
            desc: "ਸ਼ਾਮ ਦੇ ਸਮੇਂ ਪਾਣੀ ਨਾ ਲਗਾਓ। ਰਾਤ ਵੇਲੇ ਪੱਤੇ ਗਿੱਲੇ ਰਹਿਣ ਨਾਲ ਬਿਮਾਰੀ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦੀ ਹੈ।",
            audio: "ਤੀਜਾ ਕਦਮ: ਸ਼ਾਮ ਨੂੰ ਪਾਣੀ ਨਾ ਦਿਓ, ਰਾਤ ਨੂੰ ਪੱਤੇ ਗਿੱਲੇ ਨਹੀਂ ਰਹਿਣੇ ਚਾਹੀਦੇ।",
          },
          {
            id: "lb-step-4",
            title: "ਕੇਵੀਕੇ (KVK) ਨੂੰ ਤੁਰੰਤ ਸੂਚਿਤ ਕਰੋ",
            desc: "ਇਹ ਬਿਮਾਰੀ ਹਵਾ ਰਾਹੀਂ ਪੂਰੇ ਇਲਾਕੇ ਵਿੱਚ ਫੈਲਦੀ ਹੈ। ਆਪਣੇ ਨੇੜਲੇ ਕੇਵੀਕੇ ਤੋਂ ਤੁਰੰਤ ਸਲਾਹ ਲਵੋ।",
            audio: "ਚੌਥਾ ਕਦਮ: ਆਪਣੇ ਨੇੜਲੇ ਕੇਵੀਕੇ ਨਾਲ ਤੁਰੰਤ ਰਾਬਤਾ ਕਾਇਮ ਕਰੋ।",
          },
        ],
        culturalPractices: [
          "ਹਮੇਸ਼ਾ ਬਿਮਾਰੀ-ਰਹਿਤ ਅਤੇ ਪ੍ਰਮਾਣਿਤ ਕਿਸਮਾਂ (ਜਿਵੇਂ ਕੁਫ਼ਰੀ ਜੋਤੀ, ਕੁਫ਼ਰੀ ਪੁਖਰਾਜ) ਹੀ ਬੀਜੋ।",
          "ਪੁਰਾਣੇ ਸੜੇ ਆਲੂਆਂ ਦੇ ਢੇਰ ਖ਼ਤਮ ਕਰੋ।",
          "ਧੁੰਦ ਵਾਲੇ ਦਿਨਾਂ ਵਿੱਚ ਹਫ਼ਤੇ ਵਿੱਚ ਤਿੰਨ ਵਾਰ ਖੇਤ ਦਾ ਚੱਕਰ ਲਗਾਓ।"
        ],
        chemicalAdvisory: [
          "ਪਛੇਤੇ ਝੁਲਸ ਰੋਗ ਲਈ ਤੁਰੰਤ ਕੇਵੀਕੇ ਜਾਂ ਖੇਤੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਲਵੋ।",
          "ਮੌਸਮ ਖ਼ਰਾਬ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀਆਂ ਦਵਾਈਆਂ ਦਾ ਛਿੜਕਾਅ ਕਰੋ।",
          "ਸਪਰੇਅ ਕਰਦੇ ਸਮੇਂ ਮਾਸਕ ਅਤੇ ਦਸਤਾਨੇ ਜ਼ਰੂਰ ਪਹਿਨੋ।"
        ],
      },
      doi: {
        title: "पछेती झुलसा",
        vernacularName: "पछेती झुलसा रोग (Phytophthora infestans)",
        summary:
          "पछेती झुलसा आलू दी सबने शा खतरनाक बीमारी ऐ। ठंड ते धुंध आले मौसम च एह् बीमारी कुझें गै दिश्शें च पूरी फसल गी तबाह करी सकदी ऐ।",
        audioSummary:
          "होशियार! पछेती झुलसा दे लक्षण दिक्खे न। ठंड ते धुंध च एह् बीमारी बड़ी तेजी कन्ने फैलदी ऐ। बीमार बूटें गी फौरन कड्डो ते केवीके कन्ने गल्ल करो।",
        symptoms: [
          "पत्तें दे कंडे पर पानी भरे भूरे-काले दाग़।",
          "सवेरे पत्तें दे थल्ले चिट्टी रुं जैसी फफूंद दिक्खना।",
          "पत्तें दा जल्दी कन्ने सड़ना।"
        ],
        conditions: [
          "तापमान 12 लेई 20 डिग्री दे बश्कार होना।",
          "लगातार धुंध, झड़ी जां नमी रैहना।"
        ],
        whenToCall: [
          "पत्ती दे थल्ले चिट्टी फफूंद दिक्खदे गै।",
          "धुंध ते बारिश दी चेतावनी मिलने पर।"
        ],
        nextSteps: [
          {
            id: "lb-step-1",
            title: "बीमार बूटें गी कड्ढी यै दबाओ",
            desc: "सड़े दे बूटें गी खेत च गै बोरी च बंद करियै खेत शा दूर गहरे टोए च दबाइयो।",
            audio: "पैह् ला कदम: बीमार बूटें गी कड्ढी यै खेत शा दूर टोए च दबाओ।",
          },
          {
            id: "lb-step-2",
            title: "बूटें पर मट्टी चाढ़ो",
            desc: "आलू दे बूटें पर फौरन ऊंची मट्टी चाढ़ो तां जे बीमारी कंदें तगर नेईं पुज्जे।",
            audio: "दूआ कदम: बूटें पर फौरन ऊंची मट्टी चाढ़ो।",
          },
          {
            id: "lb-step-3",
            title: "संजै पानी मत लाओ",
            desc: "संजै बेले पानी मत लाओ, रातै पत्ते गिल्ले रैह्ने कन्ने बीमारी फैलदी ऐ।",
            audio: "त्रीया कदम: संजै पानी मत लाओ।",
          },
          {
            id: "lb-step-4",
            title: "केवीके कन्ने फौरन गल्ल करो",
            desc: "एह् बीमारी हवा कन्ने सारे पिंड च फैलदी ऐ, फौरन केवीके कन्ने सलाह लओ।",
            audio: "चौथा कदम: अपने नजदीकी केवीके कन्ने फौरन सलाह लओ।",
          },
        ],
        culturalPractices: [
          "हमेशा चंगी किस्म दे बीज गै बरतो।",
          "सड़े दे आलूएं दे ढेर खेत शा दूर रक्खो।"
        ],
        chemicalAdvisory: [
          "दवाई छड़कने शा पैह्ले नजदीकी केवीके जां खेती अफसर कन्ने सलाह ज़रूर लओ।",
          "दवाई छड़कने बेले मुंह पर मास्क ज़रूर बन्हो।"
        ],
      },
    },
  },
  Healthy: {
    scientificName: "Solanum tuberosum (Healthy Foliage)",
    imageKey: "healthy_leaf",
    badgeType: "healthy",
    translations: {
      en: {
        title: "Healthy Potato Canopy",
        vernacularName: "Nirog Fasal (निरोग फसल)",
        summary:
          "Your potato plants show healthy green foliage with no detectable blight lesions. Continue proactive field hygiene and balanced crop management to safeguard your expected harvest.",
        audioSummary:
          "Great news! Your potato plants are healthy and vibrant. Keep your crop protected by maintaining regular field inspections, watering in the early morning, and providing balanced nutrients.",
        symptoms: [
          "Uniform dark green foliage with active photosynthetic growth.",
          "Absence of dark concentric spots or water-soaked necrotic edges.",
          "Clean leaf undersides without cottony mold or powdery spore growth.",
          "Firm stems and vigorous canopy development.",
        ],
        conditions: [
          "Optimal sunny weather with moderate daytime temperatures (18°C–24°C).",
          "Well-drained loose loamy soil preventing standing puddles.",
          "Balanced nutrient availability supporting natural plant vigor.",
        ],
        whenToCall: [
          "If sudden unseasonal cold rains or thick fog persist for more than 48 hours.",
          "For routine soil testing or seasonal certified seed selection for future plantings.",
        ],
        nextSteps: [
          {
            id: "hl-step-1",
            title: "Maintain Bi-Weekly Field Scouting",
            desc: "Walk your field in a zig-zag pattern twice every week early in the morning. Check leaf undersides in shaded low-lying pockets to catch any early spore deposits before they spread.",
            audio: "Step one: Walk your field twice a week in the early morning. Check shaded leaf undersides to make sure no new spots appear.",
          },
          {
            id: "hl-step-2",
            title: "Balanced Potassium & Nitrogen Top-Dressing",
            desc: "Ensure adequate potassium nutrition. Potassium strengthens plant cell walls and natural resistance to foliar blights. Avoid excessive late nitrogen which causes soft, disease-prone foliage.",
            audio: "Step two: Ensure balanced potassium fertilizer. Potassium strengthens plant cells against disease. Avoid too much urea late in the season.",
          },
          {
            id: "hl-step-3",
            title: "Monitor Soil Drainage & Ridge Integrity",
            desc: "Inspect furrows to ensure excess irrigation water drains away freely. Re-form soil mounds around developing tubers to keep them shaded and aerated.",
            audio: "Step three: Make sure water drains freely without waterlogging. Mound loose soil well around developing potatoes.",
          },
          {
            id: "hl-step-4",
            title: "Keep KisanAI Ready for Routine Checkups",
            desc: "Snap and upload photos of random foliage every 10–14 days. Routine monitoring ensures any unexpected infection is treated within its first 24 hours.",
            audio: "Step four: Take a fresh leaf photo with KisanAI every two weeks to keep your crop verified healthy throughout the season.",
          },
        ],
        culturalPractices: [
          "Irrigate early in the morning so sun evaporates surface water before nighttime.",
          "Keep field borders clear of wild weeds like black nightshade (makoy) which harbor potato pests.",
          "Avoid damaging plant stems or foliage during weeding, as open wounds invite fungal entry.",
          "Plan timely dehaulming 10-12 days before anticipated harvest to ensure mature tuber skin.",
        ],
        chemicalAdvisory: [
          "No curative chemical fungicides are required for healthy crops.",
          "Routine blanket chemical spraying on healthy crops wastes money, harms beneficial soil organisms, and leads to chemical resistance.",
          "Only consider certified organic preventive tonics or bio-fungicides (e.g. Trichoderma) after consultation with your KVK agronomist.",
        ],
      },
      hi: {
        title: "स्वस्थ आलू की फसल",
        vernacularName: "निरोग फसल (Solanum tuberosum)",
        summary:
          "आपकी आलू की फसल बिल्कुल स्वस्थ और हरी-भरी है। इसमें झुलसा रोग का कोई लक्षण नहीं है। अपनी फसल को आगे भी सुरक्षित रखने के लिए नियमित निगरानी और संतुलित खाद-पानी का ध्यान रखें।",
        audioSummary:
          "बहुत बढ़िया खबर! आपकी आलू की फसल पूरी तरह स्वस्थ है। खेत की नियमित जांच करते रहें, सुबह के समय पानी दें और संतुलित खाद का प्रयोग करें ताकि फसल हमेशा सुरक्षित रहे।",
        symptoms: [
          "पत्तियां पूरी तरह हरी और सक्रिय रूप से बढ़ती हुई।",
          "पत्तियों पर कोई भूरे या काले छल्लेदार धब्बे नहीं।",
          "पत्ती के नीचे कोई फफूंद या जाला नहीं।",
          "मजबूत तना और घनी स्वस्थ पत्तियां।",
        ],
        conditions: [
          "धूप वाला अनुकूल मौसम (तापमान 18°C से 24°C)।",
          "अच्छी जल निकासी वाली भुरभुरी मिट्टी।",
          "संतुलित पोषक तत्व जो फसल की रोग प्रतिरोधक क्षमता बढ़ाते हैं।",
        ],
        whenToCall: [
          "यदि मौसम में अचानक बदलाव आए और लगातार दो दिन तक घना कोहरा या बारिश रहे।",
          "आगामी फसल के लिए मिट्टी परीक्षण या प्रमाणित बीज की जानकारी हेतु।",
        ],
        nextSteps: [
          {
            id: "hl-step-1",
            title: "सप्ताह में दो बार खेत का मुआयना करें",
            desc: "हफ्ते में दो बार सुबह के समय खेत में टेढ़े-मेढ़े रास्ते पर चलकर पौधों की निचली पत्तियों की जांच करें ताकि किसी भी नए लक्षण का तुरंत पता चल सके।",
            audio: "पहला कदम: हफ्ते में दो बार सुबह खेत में घूमें और निचली पत्तियों की जांच करते रहें।",
          },
          {
            id: "hl-step-2",
            title: "पोटाश और नाइट्रोजन का संतुलित प्रयोग",
            desc: "फसल को पर्याप्त पोटाश दें। पोटाश पौधों की कोशिकाओं को मजबूत बनाकर बीमारियों से लड़ने की ताकत देता है। बाद के दिनों में अधिक यूरिया देने से बचें।",
            audio: "दूसरा कदम: पोटाश खाद का सही उपयोग करें जो पौधे को ताकत देती है। अधिक यूरिया डालने से बचें।",
          },
          {
            id: "hl-step-3",
            title: "जल निकासी व मिट्टी चढ़ाने की जांच",
            desc: "खेत की नालियों में पानी रुकने न दें। कंदों के चारों ओर अच्छी मिट्टी चढ़ाकर रखें ताकि आलू धूप और अतिरिक्त पानी से बचे रहें।",
            audio: "तीसरा कदम: खेत में पानी जमा न होने दें और आलू पर अच्छी मिट्टी चढ़ाकर रखें।",
          },
          {
            id: "hl-step-4",
            title: "किसानएआई से समय-समय पर जांच करें",
            desc: "हर 10-14 दिन में किसी पत्ती की फोटो किसानएआई पर अपलोड करके जांचते रहें ताकि फसल कटाई तक पूरी तरह सुरक्षित रहे।",
            audio: "चौथा कदम: हर दो हफ्ते में किसानएआई से पत्ती की जांच करते रहें ताकि फसल सुरक्षित बनी रहे।",
          },
        ],
        culturalPractices: [
          "सिंचाई सुबह के समय करें ताकि दिन की धूप में पत्तियां सूख जाएं।",
          "खेत की मेड़ों को मकोय और खरपतवार से साफ रखें।",
          "निराई-गुड़ाई के समय पौधों की जड़ों और तनों को चोट न पहुंचाएं।",
          "खुदाई से 10-12 दिन पहले बेल की कटाई (डिहॉल्मिंग) कर दें ताकि छिलका पक्का हो सके।",
        ],
        chemicalAdvisory: [
          "स्वस्थ फसल पर किसी भी प्रकार के रासायनिक फफूंदनाशक छिड़काव की आवश्यकता नहीं है।",
          "बिना बीमारी के दवाई छिड़कने से पैसा बर्बाद होता है और मिट्टी के मित्र कीट मर जाते हैं।",
          "जैविक सुरक्षा (जैसे ट्राइकोडर्मा) के उपयोग के लिए अपने केवीके से जानकारी लें।",
        ],
      },
      pa: {
        title: "ਤੰਦਰੁਸਤ ਆਲੂ ਦੀ ਫਸਲ",
        vernacularName: "ਨਿਰੋਗ ਫਸਲ",
        summary:
          "ਤੁਹਾਡੀ ਆਲੂ ਦੀ ਫਸਲ ਬਿਲਕੁਲ ਸਿਹਤਮੰਦ ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ ਝੁਲਸ ਰੋਗ ਦਾ ਕੋਈ ਲੱਛਣ ਨਹੀਂ ਹੈ। ਨਿਯਮਤ ਨਿਗਰਾਨੀ ਅਤੇ ਸੰਤੁਲਿਤ ਖਾਦ-ਪਾਣੀ ਨਾਲ ਫਸਲ ਨੂੰ ਸੁਰੱਖਿਅਤ ਰੱਖੋ।",
        audioSummary:
          "ਵਧੀਆ ਖ਼ਬਰ! ਤੁਹਾਡੀ ਆਲੂ ਦੀ ਫਸਲ ਬਿਲਕੁਲ ਤੰਦਰੁਸਤ ਹੈ। ਖੇਤ ਦਾ ਲਗਾਤਾਰ ਗੇੜਾ ਮਾਰਦੇ ਰਹੋ, ਸਵੇਰ ਵੇਲੇ ਪਾਣੀ ਦਿਓ ਅਤੇ ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਦਿਓ।",
        symptoms: [
          "ਪੱਤੇ ਬਿਲਕੁਲ ਹਰੇ-ਭਰੇ ਅਤੇ ਸਾਫ਼ ਹਨ।",
          "ਪੱਤਿਆਂ 'ਤੇ ਕੋਈ ਕਾਲੇ ਜਾਂ ਭੂਰੇ ਦਾਗ਼ ਨਹੀਂ ਹਨ।",
          "ਤਣੇ ਮਜ਼ਬੂਤ ਅਤੇ ਸਿਹਤਮੰਦ ਹਨ।"
        ],
        conditions: [
          "ਧੁੱਪ ਵਾਲਾ ਚੰਗਾ ਮੌਸਮ (18°C ਤੋਂ 24°C)।",
          "ਚੰਗੇ ਜਲ ਨਿਕਾਸ ਵਾਲੀ ਜ਼ਮੀਨ।"
        ],
        whenToCall: [
          "ਜੇਕਰ ਲਗਾਤਾਰ ਦੋ ਦਿਨ ਸੰਘਣੀ ਧੁੰਦ ਜਾਂ ਮੀਂਹ ਪਵੇ।",
          "ਮਿੱਟੀ ਦੀ ਪਰਖ ਜਾਂ ਨਵੇਂ ਬੀਜਾਂ ਦੀ ਜਾਣਕਾਰੀ ਲਈ।"
        ],
        nextSteps: [
          {
            id: "hl-step-1",
            title: "ਹਫ਼ਤੇ ਵਿੱਚ ਦੋ ਵਾਰ ਖੇਤ ਦਾ ਦੌਰਾ ਕਰੋ",
            desc: "ਸਵੇਰ ਵੇਲੇ ਖੇਤ ਵਿੱਚ ਚੱਕਰ ਲਗਾ ਕੇ ਹੇਠਲੇ ਪੱਤਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ।",
            audio: "ਪਹਿਲਾ ਕਦਮ: ਹਫ਼ਤੇ ਵਿੱਚ ਦੋ ਵਾਰ ਸਵੇਰੇ ਖੇਤ ਦਾ ਗੇੜਾ ਮਾਰੋ।",
          },
          {
            id: "hl-step-2",
            title: "ਪੋਟਾਸ਼ ਅਤੇ ਖੁਰਾਕ ਦਾ ਸੰਤੁਲਨ",
            desc: "ਪੋਟਾਸ਼ ਖਾਦ ਬੂਟੇ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦੀ ਹੈ। ਪਿਛੇਤੇ ਦਿਨਾਂ ਵਿੱਚ ਵੱਧ ਯੂਰੀਆ ਨਾ ਪਾਓ।",
            audio: "ਦੂਜਾ ਕਦਮ: ਪੋਟਾਸ਼ ਖਾਦ ਦੀ ਸਹੀ ਵਰਤੋਂ ਕਰੋ, ਵੱਧ ਯੂਰੀਆ ਨਾ ਪਾਓ।",
          },
          {
            id: "hl-step-3",
            title: "ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਅਤੇ ਮਿੱਟੀ ਚਾੜ੍ਹਨਾ",
            desc: "ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਨਾ ਹੋਣ ਦਿਓ ਅਤੇ ਆਲੂਆਂ 'ਤੇ ਮਿੱਟੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਚਾੜ੍ਹੋ।",
            audio: "ਤੀਜਾ ਕਦਮ: ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਨਾ ਖੜ੍ਹਨ ਦਿਓ ਅਤੇ ਮਿੱਟੀ ਚਾੜ੍ਹੋ।",
          },
          {
            id: "hl-step-4",
            title: "ਕਿਸਾਨ-ਏਆਈ ਨਾਲ ਨਿਯਮਤ ਜਾਂਚ",
            desc: "ਹਰ ਦੋ ਹਫ਼ਤਿਆਂ ਬਾਅਦ ਕਿਸਾਨ-ਏਆਈ 'ਤੇ ਪੱਤੇ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰਕੇ ਜਾਂਚਦੇ ਰਹੋ।",
            audio: "ਚੌਥਾ ਕਦਮ: ਕਿਸਾਨ-ਏਆਈ ਨਾਲ ਸਮੇਂ-ਸਮੇਂ ਜਾਂਚ ਕਰਦੇ ਰਹੋ।",
          },
        ],
        culturalPractices: [
          "ਸਵੇਰੇ ਪਾਣੀ ਦਿਓ ਤਾਂ ਜੋ ਪੱਤੇ ਸੁੱਕ ਜਾਣ।",
          "ਖੇਤ ਦੀਆਂ ਵੱਟਾਂ ਨੂੰ ਘਾਹ-ਫੂਸ ਤੋਂ ਸਾਫ਼ ਰੱਖੋ।"
        ],
        chemicalAdvisory: [
          "ਸਿਹਤਮੰਦ ਫਸਲ ਉੱਤੇ ਕਿਸੇ ਵੀ ਸਪਰੇਅ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।",
          "ਬਿਨਾਂ ਵਜ੍ਹਾ ਦਵਾਈਆਂ ਛਿੜਕਣ ਨਾਲ ਖ਼ਰਚਾ ਵਧਦਾ ਹੈ।"
        ],
      },
      doi: {
        title: "निरोग आलू दी फसल",
        vernacularName: "स्वस्थ फसल",
        summary:
          "तुंदी आलू दी फसल पूरी चाल्ली निरोग ते हरी-भरी ऐ। इस च कोई बीमारी नेई दिक्खी। फसल गी बचोई रक्खने लेई ठीक समें पर पानी ते खाद देओ।",
        audioSummary:
          "बड़ी चंगी खबर! तुंदी आलू दी फसल बिल्कुल ठीक-ठाक ऐ। खेत च चक्कर लंदे रओ ते समें पर खाद पानी देओ।",
        symptoms: [
          "पत्ते बिल्कुल हरे ते साफ न।",
          "पत्तें पर कोई काले दाग़ नेई न।"
        ],
        conditions: [
          "धूप आला मौसम (18 शा 24 डिग्री)।",
          "चंगी मट्टी जित्थै पानी नेई खड़ोवे।"
        ],
        whenToCall: [
          "जेकर लगातार धुंध जां बारिश पोवे।"
        ],
        nextSteps: [
          {
            id: "hl-step-1",
            title: "हफ्ते च दो बार खेत दिक्खो",
            desc: "सवेरे खेत च जाईयै पत्तें दी जांच करो।",
            audio: "पैह् ला कदम: हफ्ते च दो बार खेत जरूर दिक्खो।",
          },
          {
            id: "hl-step-2",
            title: "पोटाश ते खाद दा ध्यान",
            desc: "पोटाश खाद बूटे गी मजबूती दिंदी ऐ। मता यूरिया मत पाओ।",
            audio: "दूआ कदम: पोटाश खाद दा सही उपयोग करो।",
          },
          {
            id: "hl-step-3",
            title: "पानी निकास ते मट्टी चाढ़ना",
            desc: "खेत च पानी मत खड़ोने देओ ते आलू पर मट्टी चाढ़ी रक्खो।",
            audio: "त्रीया कदम: खेत च पानी मत खड़ोने देओ।",
          },
          {
            id: "hl-step-4",
            title: "किसानएआई कन्ने जांच",
            desc: "हर दो हफ्ते च पत्ती दी फोटो किसानएआई पर चेक करदे रओ।",
            audio: "चौथा कदम: किसानएआई कन्ने जांच करदे रओ।",
          },
        ],
        culturalPractices: [
          "सवेरे पानी लाओ तां जे पत्ते धूपै कन्ने सुक्की जान।"
        ],
        chemicalAdvisory: [
          "स्वस्थ फसल पर कोई दवाई छड़कने दी लोड़ नेई ऐ।"
        ],
      },
    },
  },
};

