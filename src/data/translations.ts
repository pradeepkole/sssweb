import type { Lang } from "./company";

export const LANGUAGE_OPTIONS: Array<{ code: Lang; label: string; native: string }> = [
  { code: "en", label: "EN", native: "English" },
  { code: "mr", label: "मराठी", native: "मराठी" },
  { code: "hi", label: "हिंदी", native: "हिंदी" },
  { code: "kn", label: "ಕನ್ನಡ", native: "ಕನ್ನಡ" },
];

export interface TranslationBundle {
  topBar: {
    requestQuote: string;
    whatsapp: string;
    connectWithUs: string;
    helpline: string;
    getStarted: string;
  };
  nav: {
    home: string;
    about: string;
    securityServices: string;
    facilityService: string;
    manpowerServices: string;
    operation: string;
    training: string;
    whyUs: string;
    clients: string;
    contact: string;
  };
  hero: {
    slide1Overline: string;
    slide1Title: string;
    slide1Cta: string;
    slide2Overline: string;
    slide2Title: string;
    slide2Cta: string;
    callLabel: string;
  };
  quickForm: {
    header: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    connectWithLabel: string;
    salesOption: string;
    hrOption: string;
    serviceLabel: string;
    submitBtn: string;
    whatsappBtn: string;
    careerLink: string;
    successTitle: string;
    successDesc: string;
  };
  welcome: {
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    p3: string;
    badge1: string;
    badge2: string;
    badge3: string;
    readMore: string;
  };
  stats: Array<{ value: string; label: string }>;
  sections: {
    securityTitle: string;
    securityIntro: string;
    dividerBanner: string;
    facilityTitle: string;
    facilityIntro: string;
    manpowerTitle: string;
    manpowerIntro: string;
    trainingTitle: string;
    trainingDesc: string;
    readMore: string;
    hireHeading: string;
    manyConcerns: string;
    oneSolution: string;
    oneSolutionText: string;
    hirePrompt: string;
    requestQuoteBtn: string;
    whyUsTitle: string;
    videoTitle: string;
    videoSubtitle: string;
    testimonialsTitle: string;
    clientsTitle: string;
    clientsSub: string;
    viewAllClients: string;
    introVideoBtn: string;
    switchBtn: string;
    corpAvBtn: string;
    brochureBtn: string;
  };
  footer: {
    securityHeading: string;
    facilityHeading: string;
    manpowerHeading: string;
    quickLinksHeading: string;
    blogHeading: string;
    contactHeading: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  en: {
    topBar: {
      requestQuote: "REQUEST A QUOTE",
      whatsapp: "WHATSAPP",
      connectWithUs: "Connect With Us",
      helpline: "24x7 Helpline",
      getStarted: "GET STARTED TODAY",
    },
    nav: {
      home: "Home",
      about: "About Us",
      securityServices: "Security Services",
      facilityService: "Facility Service",
      manpowerServices: "Manpower Services",
      operation: "Operation",
      training: "Training",
      whyUs: "Why Us",
      clients: "Clients",
      contact: "Contact Us",
    },
    hero: {
      slide1Overline: "IT'S TIME TO UPGRADE YOUR SECURITY",
      slide1Title: "SWITCH TO SPEARHEAD SECURITY SERVICE",
      slide1Cta: "REQUEST FREE SITE SURVEY",
      slide2Overline: "PASARA LICENSED • SINCE 2014 • 190+ CLIENTS",
      slide2Title: "VIGILANCE • DISCIPLINE • TRUST",
      slide2Cta: "EXPLORE OUR SERVICES",
      callLabel: "Call",
    },
    quickForm: {
      header: "Get Started Today",
      namePlaceholder: "Full Name / Company Name *",
      phonePlaceholder: "Contact Number *",
      emailPlaceholder: "Email Address *",
      connectWithLabel: "Connect With",
      salesOption: "Sales Team (Security / Facility Quote)",
      hrOption: "HR Team (Apply for Job)",
      serviceLabel: "Service Required",
      submitBtn: "SUBMIT INQUIRY",
      whatsappBtn: "SEND ON WHATSAPP",
      careerLink: "Looking for Security Guard / Supervisor Job? Visit Career Page →",
      successTitle: "Thank You! Inquiry Prepared",
      successDesc:
        "Your details are ready to send directly to Spearhead Security Service (spearhead076@gmail.com & WhatsApp +91 95526 66896).",
    },
    welcome: {
      title: "WELCOME TO SPEARHEAD SECURITY SERVICE",
      subtitle: "Vigilance • Discipline • Trust Since 2014",
      p1: "Spearhead Security Service is a premier, PASARA Act 2007 licensed security, facility management, and industrial manpower provider headquartered in Jaysingpur (Dist. Kolhapur), Maharashtra, proudly serving organizations since 2014.",
      p2: "With active regional operations across Kolhapur, Sangli, Pune, Mumbai, Goa, and Belagavi, we safeguard over 190+ esteemed industrial plants, hospitals, banks, educational campuses, and commercial establishments with 2000+ disciplined personnel.",
      p3: "From Ex-Servicemen Officers and Licensed Armed Guards to Civilian/Lady Guards, Housekeeping Teams, and Contract Labour — every deployment is backed by 100% PF, ESIC, GST, and statutory compliance.",
      badge1: "PASARA Act 2007 Licensed",
      badge2: "100% PF, ESIC & GST Compliant",
      badge3: "190+ Trusted Clients",
      readMore: "READ MORE",
    },
    stats: [
      { value: "190+", label: "Satisfied Clients" },
      { value: "96%", label: "Client Retention Rate" },
      { value: "2000+", label: "Trained Manpower" },
      { value: "100%", label: "PASARA & Labour Compliance" },
      { value: "6+", label: "Regional Operational Hubs" },
    ],
    sections: {
      securityTitle: "SECURITY SERVICES",
      securityIntro:
        "Security is never one-size-fits-all. Depending on your site's risk profile, shift cycle, and industry standards, Spearhead customizes manned guarding after a thorough on-site security audit.",
      dividerBanner:
        "Spearhead Security Service protects factories, hospitals, banks, and campuses 365 days a year with zero-gap supervision.",
      facilityTitle: "FACILITY MANAGEMENT SERVICE",
      facilityIntro:
        "Clean, organized, and welcoming premises elevate workplace productivity. Our supervised Housekeeping Boys, Ladies, Office Boys, and Pantry Staff deliver spotless maintenance daily.",
      manpowerTitle: "MANPOWER SERVICES",
      manpowerIntro:
        "Scale your industrial and administrative workforce smoothly under our valid Contract Labour Licence, complete with PF, ESIC, and transparent payroll management.",
      trainingTitle: "TRAINING",
      trainingDesc:
        "Every Spearhead guard undergoes structured classroom and physical field training covering gate access control, fire-fighting drills, visitor etiquette, emergency first aid, and night-vigilance protocols before site deployment.",
      readMore: "READ MORE",
      hireHeading: "LOOKING TO HIRE RELIABLE SECURITY?",
      manyConcerns: "MANY CONCERNS",
      oneSolution: "ONE SOLUTION",
      oneSolutionText:
        "Switch to Spearhead Security Service — 12+ years of proven reliability, 24x7 Field Officer surprise checks, instant reliever backup, transparent 1st-to-30th billing, and 100% PASARA, PF & ESIC compliance.",
      hirePrompt: "Ready for peace of mind across every shift?",
      requestQuoteBtn: "REQUEST A QUOTE",
      whyUsTitle: "WHY CHOOSE SPEARHEAD?",
      videoTitle: "SPEARHEAD CORPORATE AV PRESENTATION",
      videoSubtitle: "Watch our interactive animated company presentation & operational showcase",
      testimonialsTitle: "WHAT OUR CLIENTS SAY",
      clientsTitle: "OUR ESTEEMED CLIENTS (190+)",
      clientsSub: "Trusted by leading industries, hospitals, universities, and institutions across Maharashtra, Goa & Karnataka",
      viewAllClients: "VIEW ALL 190+ CLIENTS DIRECTORY",
      introVideoBtn: "Introduction Video",
      switchBtn: "Switch to Spearhead",
      corpAvBtn: "Corporate AV",
      brochureBtn: "Download Brochure / Profile",
    },
    footer: {
      securityHeading: "Security Services",
      facilityHeading: "Facility Services",
      manpowerHeading: "Manpower Services",
      quickLinksHeading: "Quick Links",
      blogHeading: "Insights & Blog",
      contactHeading: "Branches & Contact",
      rights: "© 2026 Spearhead Security Service. All Rights Reserved. | PASARA Lic: PSA/L/15/MH/2022/JAN/3/1499",
    },
  },
  mr: {
    topBar: {
      requestQuote: "कोटेशन मागवा",
      whatsapp: "व्हॉट्सॲप",
      connectWithUs: "संपर्क साधा",
      helpline: "२४x७ हेल्पलाईन",
      getStarted: "आजच सुरुवात करा",
    },
    nav: {
      home: "मुख्यपृष्ठ",
      about: "आमच्याबद्दल",
      securityServices: "सुरक्षा सेवा",
      facilityService: "फॅसिलिटी सेवा",
      manpowerServices: "मॅनपावर सेवा",
      operation: "ऑपरेशन्स",
      training: "प्रशिक्षण",
      whyUs: "आम्हीच का?",
      clients: "क्लायंट्स (१९०+)",
      contact: "संपर्क",
    },
    hero: {
      slide1Overline: "तुमची सुरक्षा व्यवस्था अधिक सक्षम करण्याची हीच वेळ आहे",
      slide1Title: "स्पिअरहेड सिक्युरिटी सर्व्हिसची निवड करा",
      slide1Cta: "मोफत साईट सर्वे बुक करा",
      slide2Overline: "PASARA परवानाधारक • २०१४ पासून • १९०+ क्लायंट्स",
      slide2Title: "सतर्कता • शिस्त • विश्वास (२०१४ पासून)",
      slide2Cta: "आमच्या सेवा पहा",
      callLabel: "कॉल करा",
    },
    quickForm: {
      header: "आजच सुरुवात करा",
      namePlaceholder: "तुमचे नाव / कंपनीचे नाव *",
      phonePlaceholder: "मोबाईल नंबर *",
      emailPlaceholder: "ईमेल पत्ता *",
      connectWithLabel: "कोणाशी संपर्क साधायचा?",
      salesOption: "सेल्स टीम (सुरक्षा / फॅसिलिटी कोटेशन)",
      hrOption: "HR टीम (नोकरीसाठी अर्ज)",
      serviceLabel: "हवी असलेली सेवा",
      submitBtn: "चौकशी पाठवा",
      whatsappBtn: "व्हॉट्सॲपवर पाठवा",
      careerLink: "सिक्युरिटी गार्ड / सुपरवायझर नोकरी हवी आहे? करिअर पेज पहा →",
      successTitle: "धन्यवाद! तुमची चौकशी तयार आहे",
      successDesc:
        "तुमची माहिती Spearhead Security Service (spearhead076@gmail.com व WhatsApp +91 95526 66896) कडे पाठवण्यासाठी तयार आहे.",
    },
    welcome: {
      title: "स्पिअरहेड सिक्युरिटी सर्व्हिसमध्ये आपले स्वागत आहे",
      subtitle: "सतर्कता • शिस्त • विश्वास — २०१४ पासून कार्यरत",
      p1: "स्पिअरहेड सिक्युरिटी सर्व्हिस ही जयसिंगपूर (जि. कोल्हापूर), महाराष्ट्र येथे मुख्य कार्यालय असलेली PASARA Act 2007 परवानाधारक सुरक्षा, हाऊसकीपिंग आणि औद्योगिक मॅनपावर सेवा पुरवणारी अग्रगण्य संस्था आहे.",
      p2: "कोल्हापूर, सांगली, पुणे, मुंबई, गोवा आणि बेळगाव या ६ विभागांत कार्यरत राहून आम्ही १९०+ नामांकित कारखाने, हॉस्पिटल्स, बँका, विद्यापीठे आणि व्यावसायिक संकुलांचे २०००+ प्रशिक्षित कर्मचाऱ्यांमार्फत संरक्षण करतो.",
      p3: "माजी सैनिक अधिकारी, शस्त्रधारी गार्ड, सिव्हिलियन व लेडी गार्ड्सपासून ते हाऊसकीपिंग व कॉन्ट्रॅक्ट मॅनपावरपर्यंत प्रत्येक सेवा १००% PF, ESIC, GST आणि कायदेशीर नियमांनुसार दिली जाते.",
      badge1: "PASARA Act 2007 परवानाधारक",
      badge2: "१००% PF, ESIC आणि GST पूर्तता",
      badge3: "१९०+ समाधानी क्लायंट्स",
      readMore: "अधिक वाचा",
    },
    stats: [
      { value: "190+", label: "समाधानी क्लायंट्स" },
      { value: "96%", label: "क्लायंट टिकवणूक दर" },
      { value: "2000+", label: "प्रशिक्षित मॅनपावर" },
      { value: "100%", label: "PASARA व कामगार कायदा पूर्तता" },
      { value: "6+", label: "प्रादेशिक शाखा" },
    ],
    sections: {
      securityTitle: "सुरक्षा सेवा (SECURITY SERVICES)",
      securityIntro:
        "प्रत्येक उद्योगाची आणि संस्थेची सुरक्षेची गरज वेगळी असते. तुमच्या जागेचा संपूर्ण सर्व्हे करून शिफ्टनुसार व बजेटनुसार अचूक सुरक्षा व्यवस्था आम्ही पुरवतो.",
      dividerBanner:
        "स्पिअरहेड सिक्युरिटी सर्व्हिस वर्षभराचे ३६५ दिवस कारखाने, हॉस्पिटल्स, बँका आणि कॅम्पसचे अखंड संरक्षण करते.",
      facilityTitle: "फॅसिलिटी मॅनेजमेंट सेवा (FACILITY MANAGEMENT)",
      facilityIntro:
        "स्वच्छ आणि प्रसन्न कार्यस्थळ उत्पादकता वाढवते. आमचे प्रशिक्षित हाऊसकीपिंग सुपरवायझर, बॉईज, लेडीज, ऑफिस बॉय आणि पँट्री स्टाफ दररोज उत्तम स्वच्छता राखतात.",
      manpowerTitle: "मॅनपावर सेवा (MANPOWER SERVICES)",
      manpowerIntro:
        "आमच्या अधिकृत कॉन्ट्रॅक्ट लेबर लायसन्स, PF आणि ESIC सुविधेसह कुशल, अकुशल कामगार आणि ऑफिस स्टाफ सहज उपलब्ध करून घ्या.",
      trainingTitle: "प्रशिक्षण (TRAINING)",
      trainingDesc:
        "प्रत्येक स्पिअरहेड गार्डला नेमणुकीपूर्वी गेट नियंत्रण, अग्निशमन कवायत (Fire Drill), अभ्यागत शिष्टाचार, प्रथमोपचार आणि रात्रपाळी सतर्कतेचे कठोर प्रशिक्षण दिले जाते.",
      readMore: "अधिक वाचा",
      hireHeading: "नवीन सुरक्षा सेवा घेण्याचा विचार करत आहात का?",
      manyConcerns: "अनेक अडचणी",
      oneSolution: "एकच खात्रीशीर उपाय",
      oneSolutionText:
        "स्पिअरहेड सिक्युरिटी सर्व्हिस निवडा — १२+ वर्षांचा अनुभव, २४x७ सरप्राईज नाईट चेकिंग, तात्काळ रिलीव्हर बॅकअप, पारदर्शक बिलिंग आणि १००% PASARA, PF व ESIC पूर्तता.",
      hirePrompt: "प्रत्येक शिफ्टमध्ये निश्चिंत सुरक्षा हवी आहे का?",
      requestQuoteBtn: "कोटेशन मागवा",
      whyUsTitle: "स्पिअरहेड का निवडावे?",
      videoTitle: "स्पिअरहेड कॉर्पोरेट AV प्रेझेंटेशन",
      videoSubtitle: "आमची अ‍ॅनिमेटेड कॉर्पोरेट प्रेझेंटेशन फिल्म पहा",
      testimonialsTitle: "ग्राहकांचे अभिप्राय",
      clientsTitle: "आमचे १९०+ प्रतिष्ठित क्लायंट्स",
      clientsSub: "महाराष्ट्र, गोवा व कर्नाटकातील आघाडीचे उद्योग, हॉस्पिटल्स, विद्यापीठे आणि संस्थांचा विश्वास",
      viewAllClients: "सर्व १९०+ क्लायंट्सची यादी पहा",
      introVideoBtn: "परिचय व्हिडिओ",
      switchBtn: "स्पिअरहेड का निवडावे?",
      corpAvBtn: "कॉर्पोरेट AV",
      brochureBtn: "कंपनी प्रोफाइल / ब्रोशर डाउनलोड करा",
    },
    footer: {
      securityHeading: "सुरक्षा सेवा",
      facilityHeading: "फॅसिलिटी सेवा",
      manpowerHeading: "मॅनपावर सेवा",
      quickLinksHeading: "महत्त्वाच्या लिंक्स",
      blogHeading: "माहिती व ब्लॉग",
      contactHeading: "शाखा व संपर्क",
      rights: "© २०२६ स्पिअरहेड सिक्युरिटी सर्व्हिस. सर्व हक्क राखीव. | PASARA Lic: PSA/L/15/MH/2022/JAN/3/1499",
    },
  },
  hi: {
    topBar: {
      requestQuote: "कोटेशन प्राप्त करें",
      whatsapp: "व्हाट्सएप",
      connectWithUs: "संपर्क करें",
      helpline: "24x7 हेल्पलाइन",
      getStarted: "आज ही शुरू करें",
    },
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      securityServices: "सुरक्षा सेवाएँ",
      facilityService: "फैसिलिटी सेवाएँ",
      manpowerServices: "मैनपावर सेवाएँ",
      operation: "ऑपरेशन्स",
      training: "प्रशिक्षण",
      whyUs: "हम ही क्यों?",
      clients: "क्लाइंट्स (190+)",
      contact: "संपर्क करें",
    },
    hero: {
      slide1Overline: "अपनी सुरक्षा व्यवस्था को अपग्रेड करने का सही समय",
      slide1Title: "स्पीयरहेड सिक्योरिटी सर्विस चुनें",
      slide1Cta: "फ्री साइट सर्वे बुक करें",
      slide2Overline: "PASARA लाइसेंस प्राप्त • 2014 से • 190+ क्लाइंट्स",
      slide2Title: "सतर्कता • अनुशासन • विश्वास (2014 से)",
      slide2Cta: "हमारी सेवाएँ देखें",
      callLabel: "कॉल करें",
    },
    quickForm: {
      header: "आज ही शुरू करें",
      namePlaceholder: "पूरा नाम / कंपनी का नाम *",
      phonePlaceholder: "संपर्क नंबर *",
      emailPlaceholder: "ईमेल पता *",
      connectWithLabel: "किससे जुड़ें",
      salesOption: "सेल्स टीम (सुरक्षा / फैसिलिटी कोटेशन)",
      hrOption: "HR टीम (नौकरी के लिए आवेदन)",
      serviceLabel: "आवश्यक सेवा",
      submitBtn: "पूछताछ भेजें",
      whatsappBtn: "व्हाट्सएप पर भेजें",
      careerLink: "सिक्योरिटी गार्ड / सुपरवाइज़र की नौकरी चाहिए? करियर पेज देखें →",
      successTitle: "धन्यवाद! आपकी पूछताछ तैयार है",
      successDesc:
        "आपका विवरण Spearhead Security Service (spearhead076@gmail.com और WhatsApp +91 95526 66896) को भेजने के लिए तैयार है।",
    },
    welcome: {
      title: "स्पीयरहेड सिक्योरिटी सर्विस में आपका स्वागत है",
      subtitle: "सतर्कता • अनुशासन • विश्वास — 2014 से आपकी सेवा में",
      p1: "स्पीयरहेड सिक्योरिटी सर्विस, जयसिंगपुर (जिला कोल्हापुर), महाराष्ट्र में स्थित एक अग्रणी PASARA Act 2007 लाइसेंस प्राप्त सुरक्षा, फैसिलिटी मैनेजमेंट और औद्योगिक मैनपावर कंपनी है, जो 2014 से कार्यरत है।",
      p2: "कोल्हापुर, सांगली, पुणे, मुंबई, गोवा और बेलगावी में सक्रिय संचालन के साथ हम 2000+ प्रशिक्षित कर्मियों द्वारा 190+ प्रमुख उद्योगों, अस्पतालों, बैंकों और शैक्षणिक परिसरों की सुरक्षा करते हैं।",
      p3: "भूतपूर्व सैनिक अधिकारियों, सशस्त्र गार्ड, सिविलियन व लेडी गार्ड से लेकर हाउसकीपिंग और कॉन्ट्रैक्ट लेबर तक हर सेवा 100% PF, ESIC और GST अनुपालन के साथ दी जाती है।",
      badge1: "PASARA Act 2007 लाइसेंस प्राप्त",
      badge2: "100% PF, ESIC और GST अनुपालन",
      badge3: "190+ विश्वसनीय क्लाइंट्स",
      readMore: "और पढ़ें",
    },
    stats: [
      { value: "190+", label: "संतुष्ट क्लाइंट्स" },
      { value: "96%", label: "क्लाइंट रिटेंशन दर" },
      { value: "2000+", label: "प्रशिक्षित मैनपावर" },
      { value: "100%", label: "PASARA व श्रम कानून अनुपालन" },
      { value: "6+", label: "क्षेत्रीय शाखाएँ" },
    ],
    sections: {
      securityTitle: "सुरक्षा सेवाएँ (SECURITY SERVICES)",
      securityIntro:
        "हर व्यवसाय की सुरक्षा आवश्यकता अलग होती है। आपकी साइट के जोखिम और शिफ्ट के अनुसार हम संपूर्ण साइट ऑडिट के बाद कस्टमाइज्ड सुरक्षा समाधान प्रदान करते हैं।",
      dividerBanner:
        "स्पीयरहेड सिक्योरिटी सर्विस साल के 365 दिन फैक्ट्रियों, अस्पतालों, बैंकों और परिसरों की 24x7 सुरक्षा सुनिश्चित करती है।",
      facilityTitle: "फैसिलिटी मैनेजमेंट सेवा (FACILITY MANAGEMENT)",
      facilityIntro:
        "स्वच्छ और व्यवस्थित कार्यस्थल कार्यक्षमता बढ़ाता है। हमारे प्रशिक्षित हाउसकीपिंग सुपरवाइजर, बॉयज़, लेडीज़, ऑफिस बॉय और पैंट्री स्टाफ प्रतिदिन उच्च स्वच्छता बनाए रखते हैं।",
      manpowerTitle: "मैनपावर सेवाएँ (MANPOWER SERVICES)",
      manpowerIntro:
        "हमारे वैध कॉन्ट्रैक्ट लेबर लाइसेंस, PF और ESIC अनुपालन के साथ कुशल, अकुशल श्रमिक और फ्रंट/बैक ऑफिस स्टाफ आसानी से प्राप्त करें।",
      trainingTitle: "प्रशिक्षण (TRAINING)",
      trainingDesc:
        "तैनाती से पहले प्रत्येक स्पीयरहेड गार्ड को गेट एक्सेस नियंत्रण, फायर-फाइटिंग ड्रिल, विज़िटर शिष्टाचार, प्राथमिक उपचार और रात्रि सतर्कता का गहन प्रशिक्षण दिया जाता है।",
      readMore: "और पढ़ें",
      hireHeading: "क्या आप भरोसेमंद सुरक्षा सेवा ढूँढ रहे हैं?",
      manyConcerns: "कई चिंताएँ",
      oneSolution: "एक सटीक समाधान",
      oneSolutionText:
        "स्पीयरहेड सिक्योरिटी चुनें — 12+ वर्षों का अनुभव, 24x7 सरप्राइज नाइट चेकिंग, तुरंत रिलीवर बैकअप, पारदर्शी बिलिंग और 100% PASARA, PF व ESIC अनुपालन।",
      hirePrompt: "क्या आप हर शिफ्ट में निश्चिंत सुरक्षा चाहते हैं?",
      requestQuoteBtn: "कोटेशन प्राप्त करें",
      whyUsTitle: "स्पीयरहेड ही क्यों चुनें?",
      videoTitle: "स्पीयरहेड कॉर्पोरेट AV प्रेजेंटेशन",
      videoSubtitle: "हमारा इंटरैक्टिव एनिमेटेड कॉर्पोरेट प्रेजेंटेशन वीडियो देखें",
      testimonialsTitle: "हमारे क्लाइंट्स के अनुभव",
      clientsTitle: "हमारे 190+ प्रतिष्ठित क्लाइंट्स",
      clientsSub: "महाराष्ट्र, गोवा और कर्नाटक के प्रमुख उद्योगों, अस्पतालों, विश्वविद्यालयों और बैंकों का विश्वास",
      viewAllClients: "सभी 190+ क्लाइंट्स की सूची देखें",
      introVideoBtn: "परिचय वीडियो",
      switchBtn: "स्पीयरहेड क्यों चुनें",
      corpAvBtn: "कॉर्पोरेट AV",
      brochureBtn: "कंपनी ब्रोशर / प्रोफाइल डाउनलोड करें",
    },
    footer: {
      securityHeading: "सुरक्षा सेवाएँ",
      facilityHeading: "फैसिलिटी सेवाएँ",
      manpowerHeading: "मैनपावर सेवाएँ",
      quickLinksHeading: "त्वरित लिंक",
      blogHeading: "ब्लॉग और जानकारी",
      contactHeading: "शाखाएँ और संपर्क",
      rights: "© 2026 स्पीयरहेड सिक्योरिटी सर्विस। सर्वाधिकार सुरक्षित। | PASARA Lic: PSA/L/15/MH/2022/JAN/3/1499",
    },
  },
  kn: {
    topBar: {
      requestQuote: "ಕೊಟೇಶನ್ ಕೇಳಿ",
      whatsapp: "ವಾಟ್ಸಾಪ್",
      connectWithUs: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
      helpline: "24x7 ಸಹಾಯವಾಣಿ",
      getStarted: "ಇಂದೇ ಪ್ರಾರಂಭಿಸಿ",
    },
    nav: {
      home: "ಮುಖಪುಟ",
      about: "ನಮ್ಮ ಬಗ್ಗೆ",
      securityServices: "ಭದ್ರತಾ ಸೇವೆಗಳು",
      facilityService: "ಫೆಸಿಲಿಟಿ ಸೇವೆಗಳು",
      manpowerServices: "ಮ್ಯಾನ್‌ಪವರ್ ಸೇವೆಗಳು",
      operation: "ಕಾರ್ಯಾಚರಣೆ",
      training: "ತರಬೇತಿ",
      whyUs: "ನಾವೇ ಏಕೆ?",
      clients: "ಗ್ರಾಹಕರು (190+)",
      contact: "ಸಂಪರ್ಕಿಸಿ",
    },
    hero: {
      slide1Overline: "ನಿಮ್ಮ ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಯನ್ನು ಮೇಲ್ದರ್ಜೆಗೇರಿಸುವ ಸಮಯ",
      slide1Title: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್‌ಗೆ ಬದಲಾಗಿ",
      slide1Cta: "ಉಚಿತ ಸೈಟ್ ಸಮೀಕ್ಷೆ ಪಡೆಯಿರಿ",
      slide2Overline: "PASARA ಪರವಾನಗಿ • 2014 ರಿಂದ • 190+ ಗ್ರಾಹಕರು",
      slide2Title: "ಜಾಗರೂಕತೆ • ಶಿಸ್ತು • ನಂಬಿಕೆ (2014 ರಿಂದ)",
      slide2Cta: "ನಮ್ಮ ಸೇವೆಗಳನ್ನು ನೋಡಿ",
      callLabel: "ಕರೆ ಮಾಡಿ",
    },
    quickForm: {
      header: "ಇಂದೇ ಪ್ರಾರಂಭಿಸಿ",
      namePlaceholder: "ಪೂರ್ಣ ಹೆಸರು / ಕಂಪನಿ ಹೆಸರು *",
      phonePlaceholder: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ *",
      emailPlaceholder: "ಇಮೇಲ್ ವಿಳಾಸ *",
      connectWithLabel: "ಯಾರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಬೇಕು?",
      salesOption: "ಸೇಲ್ಸ್ ತಂಡ (ಭದ್ರತೆ / ಫೆಸಿಲಿಟಿ ಕೊಟೇಶನ್)",
      hrOption: "HR ತಂಡ (ಉದ್ಯೋಗ ಅರ್ಜಿ)",
      serviceLabel: "ಅಗತ್ಯವಿರುವ ಸೇವೆ",
      submitBtn: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
      whatsappBtn: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ",
      careerLink: "ಸೆಕ್ಯುರಿಟಿ ಗಾರ್ಡ್ / ಸೂಪರ್‌ವೈಸರ್ ಉದ್ಯೋಗ ಬೇಕೇ? ಕರಿಯರ್ ಪುಟ ನೋಡಿ →",
      successTitle: "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ವಿವರಗಳು ಸಿದ್ಧವಾಗಿವೆ",
      successDesc:
        "ನಿಮ್ಮ ವಿವರಗಳನ್ನು Spearhead Security Service (spearhead076@gmail.com ಮತ್ತು WhatsApp +91 95526 66896) ಗೆ ಕಳುಹಿಸಲು ಸಿದ್ಧವಾಗಿದೆ.",
    },
    welcome: {
      title: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್‌ಗೆ ಸ್ವಾಗತ",
      subtitle: "ಜಾಗರೂಕತೆ • ಶಿಸ್ತು • ನಂಬಿಕೆ — 2014 ರಿಂದ ಸೇವೆಯಲ್ಲಿ",
      p1: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್ ಜಯಸಿಂಗಪುರ (ಕೊಲ್ಹಾಪುರ ಜಿಲ್ಲೆ), ಮಹಾರಾಷ್ಟ್ರದಲ್ಲಿ ಪ್ರಧಾನ ಕಚೇರಿ ಹೊಂದಿರುವ PASARA Act 2007 ಪರವಾನಗಿ ಪಡೆದ ಪ್ರಮುಖ ಭದ್ರತೆ, ಹೌಸ್‌ಕೀಪಿಂಗ್ ಮತ್ತು ಕೈಗಾರಿಕಾ ಮ್ಯಾನ್‌ಪವರ್ ಸಂಸ್ಥೆಯಾಗಿದೆ.",
      p2: "ಕೊಲ್ಹಾಪುರ, ಸಾಂಗ್ಲಿ, ಪುಣೆ, ಮುಂಬೈ, ಗೋವಾ ಮತ್ತು ಬೆಳಗಾವಿಯಲ್ಲಿ ಸಕ್ರಿಯ ಕಾರ್ಯಾಚರಣೆಗಳೊಂದಿಗೆ, 2000+ ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿಯ ಮೂಲಕ 190+ ಕಾರ್ಖಾನೆಗಳು, ಆಸ್ಪತ್ರೆಗಳು, ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು ಶಾಲಾ-ಕಾಲೇಜುಗಳನ್ನು ರಕ್ಷಿಸುತ್ತೇವೆ.",
      p3: "ಮಾಜಿ ಸೈನಿಕ ಅಧಿಕಾರಿಗಳು, ಶಸ್ತ್ರಸಜ್ಜಿತ ಗಾರ್ಡ್‌ಗಳು, ಮಹಿಳಾ ಗಾರ್ಡ್‌ಗಳು, ಹೌಸ್‌ಕೀಪಿಂಗ್ ಮತ್ತು ಕಾಂಟ್ರ್ಯಾಕ್ಟ್ ಕಾರ್ಮಿಕರವರೆಗೆ ಎಲ್ಲಾ ಸೇವೆಗಳು 100% PF, ESIC ಮತ್ತು GST ನಿಯಮಗಳ ಪ್ರಕಾರ ಒದಗಿಸಲಾಗುತ್ತದೆ.",
      badge1: "PASARA Act 2007 ಪರವಾನಗಿ",
      badge2: "100% PF, ESIC ಮತ್ತು GST ಅನುಸರಣೆ",
      badge3: "190+ ವಿಶ್ವಾಸಾರ್ಹ ಗ್ರಾಹಕರು",
      readMore: "ಹೆಚ್ಚು ಓದಿ",
    },
    stats: [
      { value: "190+", label: "ತೃಪ್ತ ಗ್ರಾಹಕರು" },
      { value: "96%", label: "ಗ್ರಾಹಕ ಉಳಿಸಿಕೊಳ್ಳುವಿಕೆ ದರ" },
      { value: "2000+", label: "ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ" },
      { value: "100%", label: "PASARA ಮತ್ತು ಕಾರ್ಮಿಕ ಅನುಸರಣೆ" },
      { value: "6+", label: "ಪ್ರಾದೇಶಿಕ ಶಾಖೆಗಳು" },
    ],
    sections: {
      securityTitle: "ಭದ್ರತಾ ಸೇವೆಗಳು (SECURITY SERVICES)",
      securityIntro:
        "ಪ್ರತಿಯೊಂದು ಸಂಸ್ಥೆಯ ಭದ್ರತಾ ಅಗತ್ಯವೂ ವಿಭಿನ್ನವಾಗಿರುತ್ತದೆ. ನಿಮ್ಮ ಸೈಟ್‌ನ ಸಮಗ್ರ ಪರಿಶೀಲನೆಯ ನಂತರ ಶಿಫ್ಟ್ ಮತ್ತು ಬಜೆಟ್‌ಗೆ ಅನುಗುಣವಾಗಿ ಸೂಕ್ತ ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಯನ್ನು ನಾವು ರೂಪಿಸುತ್ತೇವೆ.",
      dividerBanner:
        "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್ ವರ್ಷದ 365 ದಿನಗಳೂ ಕಾರ್ಖಾನೆಗಳು, ಆಸ್ಪತ್ರೆಗಳು, ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು ಕ್ಯಾಂಪಸ್‌ಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",
      facilityTitle: "ಫೆಸಿಲಿಟಿ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಸೇವೆ (FACILITY MANAGEMENT)",
      facilityIntro:
        "ಸ್ವಚ್ಛ ಮತ್ತು ಶಿಸ್ತುಬದ್ಧ ಕಾರ್ಯಸ್ಥಳ ಉತ್ಪಾದಕತೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ. ನಮ್ಮ ತರಬೇತಿ ಪಡೆದ ಹೌಸ್‌ಕೀಪಿಂಗ್ ಸೂಪರ್‌ವೈಸರ್, ಬಾಯ್ಸ್, ಲೇಡೀಸ್ ಮತ್ತು ಆಫೀಸ್ ಬಾಯ್‌ಗಳು ಪ್ರತಿದಿನ ಉತ್ತಮ ಸ್ವಚ್ಛತೆ ಕಾಪಾಡುತ್ತಾರೆ.",
      manpowerTitle: "ಮ್ಯಾನ್‌ಪವರ್ ಸೇವೆಗಳು (MANPOWER SERVICES)",
      manpowerIntro:
        "ನಮ್ಮ ಅಧಿಕೃತ ಕಾಂಟ್ರ್ಯಾಕ್ಟ್ ಲೇಬರ್ ಪರವಾನಗಿ, PF ಮತ್ತು ESIC ಸೌಲಭ್ಯದೊಂದಿಗೆ ನುರಿತ, ಅಕುಶಲ ಕಾರ್ಮಿಕರು ಮತ್ತು ಕಚೇರಿ ಸಿಬ್ಬಂದಿಯನ್ನು ಸುಲಭವಾಗಿ ಪಡೆಯಿರಿ.",
      trainingTitle: "ತರಬೇತಿ (TRAINING)",
      trainingDesc:
        "ಪ್ರತಿಯೊಬ್ಬ ಸ್ಪಿಯರ್‌ಹೆಡ್ ಗಾರ್ಡ್‌ಗೆ ನಿಯೋಜನೆಗೆ ಮುನ್ನ ಗೇಟ್ ನಿಯಂತ್ರಣ, ಅಗ್ನಿಶಾಮಕ ತರಬೇತಿ, ಸಂದರ್ಶಕರ ಸೌಜನ್ಯ, ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಮತ್ತು ರಾತ್ರಿ ಪಾಳಿಯ ಜಾಗರೂಕತೆಯ ಕಠಿಣ ತರಬೇತಿ ನೀಡಲಾಗುತ್ತದೆ.",
      readMore: "ಹೆಚ್ಚು ಓದಿ",
      hireHeading: "ವಿಶ್ವಾಸಾರ್ಹ ಭದ್ರತಾ ಸೇವೆ ಹುಡುಕುತ್ತಿದ್ದೀರಾ?",
      manyConcerns: "ಅನೇಕ ಚಿಂತೆಗಳು",
      oneSolution: "ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ಪರಿಹಾರ",
      oneSolutionText:
        "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಆಯ್ಕೆಮಾಡಿ — 12+ ವರ್ಷಗಳ ಅನುಭವ, 24x7 ರಾತ್ರಿ ತಪಾಸಣೆ, ತಕ್ಷಣದ ಬದಲಿ ಸಿಬ್ಬಂದಿ, ಪಾರದರ್ಶಕ ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು 100% PASARA, PF ಹಾಗೂ ESIC ಅನುಸರಣೆ.",
      hirePrompt: "ಪ್ರತಿ ಶಿಫ್ಟ್‌ನಲ್ಲೂ ನಿಶ್ಚಿಂತ ಭದ್ರತೆ ಬೇಕೇ?",
      requestQuoteBtn: "ಕೊಟೇಶನ್ ಕೇಳಿ",
      whyUsTitle: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?",
      videoTitle: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಕಾರ್ಪೊರೇಟ್ AV ಪ್ರಸ್ತುತಿ",
      videoSubtitle: "ನಮ್ಮ ಇಂಟರಾಕ್ಟಿವ್ ಅನಿಮೇಟೆಡ್ ಕಾರ್ಪೊರೇಟ್ ಪ್ರಸ್ತುತಿ ವೀಡಿಯೊ ನೋಡಿ",
      testimonialsTitle: "ನಮ್ಮ ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳು",
      clientsTitle: "ನಮ್ಮ 190+ ಪ್ರತಿಷ್ಠಿತ ಗ್ರಾಹಕರು",
      clientsSub: "ಮಹಾರಾಷ್ಟ್ರ, ಗೋವಾ ಮತ್ತು ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ಕೈಗಾರಿಕೆಗಳು, ಆಸ್ಪತ್ರೆಗಳು, ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್‌ಗಳ ನಂಬಿಕೆ",
      viewAllClients: "ಎಲ್ಲಾ 190+ ಗ್ರಾಹಕರ ಪಟ್ಟಿ ನೋಡಿ",
      introVideoBtn: "ಪರಿಚಯ ವೀಡಿಯೊ",
      switchBtn: "ಸ್ಪಿಯರ್‌ಹೆಡ್‌ಗೆ ಬದಲಾಗಿ",
      corpAvBtn: "ಕಾರ್ಪೊರೇಟ್ AV",
      brochureBtn: "ಕಂಪನಿ ಬ್ರೋಶರ್ / ಪ್ರೊಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    },
    footer: {
      securityHeading: "ಭದ್ರತಾ ಸೇವೆಗಳು",
      facilityHeading: "ಫೆಸಿಲಿಟಿ ಸೇವೆಗಳು",
      manpowerHeading: "ಮ್ಯಾನ್‌ಪವರ್ ಸೇವೆಗಳು",
      quickLinksHeading: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
      blogHeading: "ಬ್ಲಾಗ್ ಮತ್ತು ಮಾಹಿತಿ",
      contactHeading: "ಶಾಖೆಗಳು ಮತ್ತು ಸಂಪರ್ಕ",
      rights: "© 2026 ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ. | PASARA Lic: PSA/L/15/MH/2022/JAN/3/1499",
    },
  },
};
