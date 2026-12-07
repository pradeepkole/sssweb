import type { Lang } from "./company";
import type { VideoMode } from "@/context/LanguageContext";

export const CONCERNS_BY_LANG: Record<Lang, string[]> = {
  en: [
    "Are your current guards sleeping on night duty or frequently absent without relief?",
    "Worried about non-compliance with PASARA Act 2007, PF, ESIC, and Contract Labour audits?",
    "Facing rude visitor handling or poor discipline at your factory gate or hospital reception?",
    "Do you struggle with delayed replacements when a guard takes sudden leave?",
    "Is lack of regular surprise night checks putting your raw material and assets at risk?",
    "Are you paying hidden charges without clear shift attendance and statutory challans?",
  ],
  mr: [
    "तुमचे सध्याचे गार्ड रात्रपाळीत झोपतात का किंवा सुट्टीवर गेल्यावर पर्यायी गार्ड वेळेवर मिळत नाही का?",
    "PASARA Act 2007, PF, ESIC आणि कॉन्ट्रॅक्ट लेबर ऑडिटच्या कायदेशीर पूर्ततेची चिंता वाटते का?",
    "कारखान्याच्या गेटवर किंवा हॉस्पिटल रिसेप्शनवर अभ्यागतांशी उद्धट वर्तन किंवा बेशिस्तपणा जाणवतो का?",
    "गार्डने अचानक सुट्टी घेतल्यास गेटवर बदली रिलीव्हर मिळण्यास उशीर होतो का?",
    "रात्रीच्या अचानक तपासणीअभावी कच्चा माल आणि यंत्रसामग्रीच्या सुरक्षेचा धोका वाटतो का?",
    "स्पष्ट हजेरी आणि PF/ESIC चलनाशिवाय तुम्हाला लपवलेले शुल्क भरावे लागते का?",
  ],
  hi: [
    "क्या आपके वर्तमान गार्ड रात्रि ड्यूटी पर सो जाते हैं या बिना रिलीवर के अनुपस्थित रहते हैं?",
    "क्या आप PASARA Act 2007, PF, ESIC और कॉन्ट्रैक्ट लेबर ऑडिट अनुपालन को लेकर चिंतित हैं?",
    "क्या फैक्ट्री गेट या अस्पताल रिसेप्शन पर आगंतुकों के साथ अनुशासनहीनता की समस्या आती है?",
    "क्या किसी गार्ड के अचानक छुट्टी लेने पर समय पर प्रतिस्थापन मिलने में परेशानी होती है?",
    "क्या नियमित सरप्राइज नाइट चेकिंग न होने से कच्चे माल और संपत्ति की सुरक्षा को खतरा है?",
    "क्या आप स्पष्ट शिफ्ट उपस्थिति और वैधानिक चालान के बिना अतिरिक्त शुल्क दे रहे हैं?",
  ],
  kn: [
    "ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಗಾರ್ಡ್‌ಗಳು ರಾತ್ರಿ ಪಾಳಿಯಲ್ಲಿ ನಿದ್ರಿಸುತ್ತಾರೆಯೇ ಅಥವಾ ಬದಲಿ ಸಿಬ್ಬಂದಿ ಇಲ್ಲದೆ ಗೈರಾಗುತ್ತಾರೆಯೇ?",
    "PASARA Act 2007, PF, ESIC ಮತ್ತು ಕಾಂಟ್ರ್ಯಾಕ್ಟ್ ಲೇಬರ್ ಆಡಿಟ್ ನಿಯಮಗಳ ಬಗ್ಗೆ ಚಿಂತೆ ಇದೆಯೇ?",
    "ಫ್ಯಾಕ್ಟರಿ ಗೇಟ್ ಅಥವಾ ಆಸ್ಪತ್ರೆ ರಿಸೆಪ್ಷನ್‌ನಲ್ಲಿ ಸಂದರ್ಶಕರೊಂದಿಗೆ ಅಶಿಸ್ತು ಕಂಡುಬರುತ್ತಿದೆಯೇ?",
    "ಗಾರ್ಡ್ ದಿಢೀರ್ ರಜೆ ತೆಗೆದುಕೊಂಡಾಗ ತಕ್ಷಣ ಬದಲಿ ಸಿಬ್ಬಂದಿ ಸಿಗದೆ ತೊಂದರೆಯಾಗುತ್ತಿದೆಯೇ?",
    "ನಿಯಮಿತ ರಾತ್ರಿ ತಪಾಸಣೆ ಇಲ್ಲದಿರುವುದರಿಂದ ಕಚ್ಚಾ ಸಾಮಗ್ರಿ ಮತ್ತು ಆಸ್ತಿಗೆ ಅಪಾಯ ಎನಿಸುತ್ತಿದೆಯೇ?",
    "ಸ್ಪಷ್ಟ ಶಿಫ್ಟ್ ಹಾಜರಾತಿ ಮತ್ತು PF/ESIC ಚಲನ್ ಇಲ್ಲದೆ ಹೆಚ್ಚುವರಿ ಶುಲ್ಕ ಪಾವತಿಸುತ್ತಿದ್ದೀರಾ?",
  ],
};

export const WHY_CHOOSE_BY_LANG: Record<Lang, string[]> = {
  en: [
    "Free on-site Security Risk Survey & customized deployment blueprint before quoting",
    "100% PASARA Act 2007 licensed & Maharashtra Govt. compliant security agency",
    "Ex-Servicemen Officers, Armed Guards, Civilian & Lady Guards under one roof",
    "Strict police verification, Aadhaar KYC & background screening of every guard",
    "24x7 Field Officer surprise night patrolling & shift-change verification",
    "Zero-gap replacement guarantee — immediate reliever arranged within hours",
    "Transparent 1st-to-30th/31st billing with timely PF, ESIC & GST challans",
    "On-time salary disbursement to guards ensuring high morale & 96%+ retention",
    "Dedicated 08-hour & 12-hour shift plans tailored to your site budget",
    "Single-window solution for Security, Housekeeping & Skilled/Unskilled Manpower",
    "48-hour rapid issue escalation & resolution directly with senior management",
  ],
  mr: [
    "कोटेशनपूर्वी मोफत साईट सिक्युरिटी रिस्क सर्व्हे आणि कस्टमाइज्ड प्लॅन",
    "१००% PASARA Act 2007 परवानाधारक आणि महाराष्ट्र शासन नियमांनुसार कार्यरत संस्था",
    "माजी सैनिक अधिकारी, आर्म्ड गार्ड, सिव्हिलियन आणि लेडी गार्ड्स एकाच छताखाली",
    "प्रत्येक गार्डची कठोर पोलीस पडताळणी, आधार KYC आणि पार्श्वभूमी तपासणी",
    "२४x७ फील्ड ऑफिसरद्वारे सरप्राईज नाईट पेट्रोलिंग व शिफ्ट तपासणी",
    "झिरो-गॅप रिप्लेसमेंट हमी — काही तासांत तात्काळ पर्यायी गार्ड उपलब्ध",
    "१ ते ३०/३१ तारखेपर्यंत पारदर्शक बिलिंग आणि वेळेवर PF, ESIC व GST चलन",
    "गार्ड्सना वेळेवर पगार वितरण — त्यामुळे उच्च मनोबल आणि ९६%+ रिटेंशन",
    "तुमच्या बजेटनुसार ०८ तास आणि १२ तास शिफ्टचे स्वतंत्र प्लॅन्स",
    "सिक्युरिटी, हाऊसकीपिंग आणि स्किल्ड/अनस्किल्ड मॅनपावरसाठी एकच विश्वसनीय ठिकाण",
    "कोणतीही तक्रार वरिष्ठ व्यवस्थापनामार्फत ४८ तासांत सोडवण्याची हमी",
  ],
  hi: [
    "कोटेशन से पहले नि:शुल्क ऑन-साइट सुरक्षा जोखिम सर्वेक्षण और कस्टमाइज्ड योजना",
    "100% PASARA Act 2007 लाइसेंस प्राप्त एवं सरकारी मानकों के अनुरूप सुरक्षा एजेंसी",
    "एक ही छत के नीचे भूतपूर्व सैनिक, आर्म्ड गार्ड, सिविलियन और लेडी गार्ड",
    "प्रत्येक गार्ड का सख्त पुलिस वेरिफिकेशन, आधार KYC और पृष्ठभूमि जांच",
    "24x7 फील्ड ऑफिसर द्वारा सरप्राइज नाइट पेट्रोलिंग और शिफ्ट जांच",
    "ज़ीरो-गैप रिप्लेसमेंट गारंटी — कुछ ही घंटों में तुरंत रिलीवर की व्यवस्था",
    "हर माह 1 से 30/31 तारीख तक पारदर्शी बिलिंग और समय पर PF, ESIC व GST चालान",
    "गार्ड्स को समय पर वेतन वितरण जिससे उच्च मनोबल और 96%+ रिटेंशन दर",
    "आपके साइट बजट के अनुसार 08-घंटे और 12-घंटे के विशेष शिफ्ट प्लान",
    "सिक्योरिटी, हाउसकीपिंग और स्किल्ड/अनस्किल्ड मैनपावर के लिए सिंगल-विंडो समाधान",
    "वरिष्ठ प्रबंधन के साथ 48 घंटे के भीतर किसी भी समस्या का त्वरित समाधान",
  ],
  kn: [
    "ಕೊಟೇಶನ್ ನೀಡುವ ಮುನ್ನ ಉಚಿತ ಆನ್-ಸೈಟ್ ಭದ್ರತಾ ಸಮೀಕ್ಷೆ ಮತ್ತು ಯೋಜನೆ",
    "100% PASARA Act 2007 ಪರವಾನಗಿ ಮತ್ತು ಸರ್ಕಾರಿ ನಿಯಮಗಳಿಗೆ ಬದ್ಧ ಸಂಸ್ಥೆ",
    "ಮಾಜಿ ಸೈನಿಕರು, ಆರ್ಮ್ಡ್ ಗಾರ್ಡ್, ಸಿವಿಲಿಯನ್ ಮತ್ತು ಲೇಡಿ ಗಾರ್ಡ್‌ಗಳು ಒಂದೇ ಸೂರಿನಡಿ",
    "ಪ್ರತಿ ಗಾರ್ಡ್‌ನ ಕಟ್ಟುನಿಟ್ಟಾದ ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಆಧಾರ್ KYC ತಪಾಸಣೆ",
    "24x7 ಫೀಲ್ಡ್ ಆಫೀಸರ್‌ಗಳಿಂದ ದಿಢೀರ್ ರಾತ್ರಿ ಗಸ್ತು ಮತ್ತು ಶಿಫ್ಟ್ ಪರಿಶೀಲನೆ",
    "ಜೀರೋ-ಗ್ಯಾಪ್ ಬದಲಿ ಖಾತರಿ — ಕೆಲವೇ ಗಂಟೆಗಳಲ್ಲಿ ತಕ್ಷಣದ ಬದಲಿ ಗಾರ್ಡ್ ವ್ಯವಸ್ಥೆ",
    "ತಿಂಗಳ 1 ರಿಂದ 30/31 ರವರೆಗೆ ಪಾರದರ್ಶಕ ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಸಕಾಲಿಕ PF, ESIC, GST ಚಲನ್",
    "ಸಿಬ್ಬಂದಿಗೆ ಸಕಾಲಿಕ ವೇತನ ಪಾವತಿ — ಇದರಿಂದ ಉತ್ತಮ ಮನೋಬಲ ಮತ್ತು 96%+ ಉಳಿಸಿಕೊಳ್ಳುವಿಕೆ",
    "ನಿಮ್ಮ ಬಜೆಟ್‌ಗೆ ಅನುಗುಣವಾಗಿ 08 ಗಂಟೆ ಮತ್ತು 12 ಗಂಟೆಯ ಶಿಫ್ಟ್ ಯೋಜನೆಗಳು",
    "ಸೆಕ್ಯುರಿಟಿ, ಹೌಸ್‌ಕೀಪಿಂಗ್ ಮತ್ತು ಕಾರ್ಮಿಕ ಪೂರೈಕೆಗೆ ಒಂದೇ ವಿಶ್ವಾಸಾರ್ಹ ಕೇಂದ್ರ",
    "ಹಿರಿಯ ಆಡಳಿತ ಮಂಡಳಿಯಿಂದ 48 ಗಂಟೆಗಳಲ್ಲಿ ಸಮಸ್ಯೆಗಳಿಗೆ ತ್ವರಿತ ಪರಿಹಾರ",
  ],
};

export interface LocalizedTestimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  sector: string;
  rating: number;
}

export const TESTIMONIALS_BY_LANG: Record<Lang, LocalizedTestimonial[]> = {
  en: [
    {
      id: 1,
      quote:
        "Spearhead Security Service has been managing our multi-shift plant perimeter and visitor access in Kagal MIDC with remarkable discipline. Their night-round audits and 100% PF/ESIC compliance give our management complete peace of mind.",
      author: "Plant Operations Head",
      role: "Precision Manufacturing & Foundry Unit",
      company: "Kagal Five Star MIDC (Sample Client Review)",
      sector: "Industrial",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "Hospital security requires empathy alongside strictness. Spearhead's male and lady guards handle OPD crowd management, ICU entry control, and emergency triage coordination courteously 24x7.",
      author: "Medical Superintendent",
      role: "Multi-Specialty Hospital",
      company: "Sangli - Miraj Healthcare Corridor (Sample Review)",
      sector: "Healthcare",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "From student safety at main gates to large annual convocation events, Spearhead's ex-servicemen supervisors and trained campus guards maintain impeccable discipline across our entire university campus.",
      author: "Chief Administrative Officer",
      role: "Educational Campus & University",
      company: "Kolhapur Region (Sample Review)",
      sector: "Education",
      rating: 5,
    },
    {
      id: 4,
      quote:
        "Their armed guards and banking security staff are punctual, smartly turned out, and thoroughly verified. Statutory documentation and monthly billing are always transparent and on schedule.",
      author: "Regional Branch Manager",
      role: "Banking & Financial Institution",
      company: "Western Maharashtra Cluster (Sample Review)",
      sector: "Banking",
      rating: 5,
    },
  ],
  mr: [
    {
      id: 1,
      quote:
        "कागल MIDC मधील आमच्या कारखान्याचा परिसर आणि गेट नियंत्रण Spearhead Security Service अत्यंत शिस्तीने सांभाळत आहे. त्यांची रात्रीची सरप्राईज चेकिंग आणि १००% PF/ESIC पूर्तता व्यवस्थापनाला पूर्ण निश्चिंतता देते.",
      author: "प्लांट ऑपरेशन्स हेड",
      role: "प्रिसिजन मॅन्युफॅक्चरिंग आणि फाउंड्री युनिट",
      company: "कागल फाईव्ह स्टार MIDC (नमुना अभिप्राय)",
      sector: "औद्योगिक",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "हॉस्पिटलच्या सुरक्षेत कडक शिस्तीसोबतच संवेदनशीलता लागते. Spearhead Security Service चे मेल आणि लेडी गार्ड्स OPD गर्दी, ICU प्रवेश नियंत्रण आणि आपत्कालीन समन्वय २४x७ विनम्रपणे सांभाळतात.",
      author: "मेडिकल सुपरिटेंडंट",
      role: "मल्टी-स्पेशालिटी हॉस्पिटल",
      company: "सांगली - मिरज हेल्थकेअर कॉरिडॉर (नमुना अभिप्राय)",
      sector: "आरोग्यसेवा",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "मुख्य गेटवरील विद्यार्थी सुरक्षेपासून ते वार्षिक दीक्षांत समारंभांपर्यंत Spearhead चे माजी सैनिक सुपरवायझर आणि प्रशिक्षित गार्ड्स आमच्या संपूर्ण विद्यापीठ कॅम्पसमध्ये उत्कृष्ट शिस्त राखतात.",
      author: "मुख्य प्रशासकीय अधिकारी",
      role: "शैक्षणिक संकुल व विद्यापीठ",
      company: "कोल्हापूर विभाग (नमुना अभिप्राय)",
      sector: "शिक्षण",
      rating: 5,
    },
    {
      id: 4,
      quote:
        "त्यांचे आर्म्ड गार्ड्स आणि बँकिंग सुरक्षा कर्मचारी वेळेचे पक्के, स्वच्छ गणवेशात आणि पूर्ण पोलीस पडताळणी झालेले असतात. कायदेशीर कागदपत्रे आणि मासिक बिलिंग नेहमी पारदर्शक असते.",
      author: "प्रादेशिक शाखा व्यवस्थापक",
      role: "बँकिंग व वित्तीय संस्था",
      company: "पश्चिम महाराष्ट्र क्लस्टर (नमुना अभिप्राय)",
      sector: "बँकिंग",
      rating: 5,
    },
  ],
  hi: [
    {
      id: 1,
      quote:
        "कागल MIDC में हमारे प्लांट की सुरक्षा और गेट नियंत्रण Spearhead Security Service बेहद अनुशासन के साथ संभाल रही है। उनकी नाइट-राउंड जांच और 100% PF/ESIC अनुपालन हमारे प्रबंधन को पूर्ण निश्चिंतता देता है।",
      author: "प्लांट ऑपरेशंस हेड",
      role: "प्रिसिजन मैन्युफैक्चरिंग और फाउंड्री यूनिट",
      company: "कागल फाइव स्टार MIDC (सैंपल समीक्षा)",
      sector: "औद्योगिक",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "अस्पताल की सुरक्षा में सख्ती के साथ सहानुभूति की भी आवश्यकता होती है। Spearhead Security Service के मेल और लेडी गार्ड OPD भीड़, ICU प्रवेश और आपातकालीन समन्वय को 24x7 विनम्रता से संभालते हैं।",
      author: "मेडिकल सुपरिंटेंडेंट",
      role: "मल्टी-स्पेशलिटी अस्पताल",
      company: "सांगली - मिरज हेल्थकेयर कॉरिडोर (सैंपल समीक्षा)",
      sector: "स्वास्थ्य सेवा",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "मुख्य गेट पर छात्र सुरक्षा से लेकर बड़े दीक्षांत समारोहों तक Spearhead के भूतपूर्व सैनिक सुपरवाइज़र और प्रशिक्षित गार्ड हमारे पूरे विश्वविद्यालय परिसर में बेहतरीन अनुशासन बनाए रखते हैं।",
      author: "मुख्य प्रशासनिक अधिकारी",
      role: "शैक्षणिक परिसर और विश्वविद्यालय",
      company: "कोल्हापुर क्षेत्र (सैंपल समीक्षा)",
      sector: "शिक्षा",
      rating: 5,
    },
    {
      id: 4,
      quote:
        "उनके आर्म्ड गार्ड और बैंकिंग सुरक्षा कर्मचारी समय के पाबंद, स्मार्ट वर्दी में और पूरी तरह सत्यापित हैं। वैधानिक दस्तावेज़ और मासिक बिलिंग हमेशा समय पर और पारदर्शी रहते हैं।",
      author: "क्षेत्रीय शाखा प्रबंधक",
      role: "बैंकिंग एवं वित्तीय संस्थान",
      company: "पश्चिम महाराष्ट्र क्लस्टर (सैंपल समीक्षा)",
      sector: "बैंकिंग",
      rating: 5,
    },
  ],
  kn: [
    {
      id: 1,
      quote:
        "ಕಾಗಲ್ MIDC ಯಲ್ಲಿರುವ ನಮ್ಮ ಕಾರ್ಖಾನೆಯ ಭದ್ರತೆ ಮತ್ತು ಗೇಟ್ ನಿಯಂತ್ರಣವನ್ನು Spearhead Security Service ಅತ್ಯಂತ ಶಿಸ್ತಿನಿಂದ ನಿರ್ವಹಿಸುತ್ತಿದೆ. ಅವರ ರಾತ್ರಿ ತಪಾಸಣೆ ಮತ್ತು 100% PF/ESIC ನಿಯಮ ಪಾಲನೆ ನಮಗೆ ಸಂಪೂರ್ಣ ನೆಮ್ಮದಿ ನೀಡಿದೆ.",
      author: "ಪ್ಲಾಂಟ್ ಆಪರೇಷನ್ಸ್ ಮುಖ್ಯಸ್ಥರು",
      role: "ಪ್ರಿಸಿಷನ್ ಮ್ಯಾನುಫ್ಯಾಕ್ಚರಿಂಗ್ ಮತ್ತು ಫೌಂಡ್ರಿ ಯುನಿಟ್",
      company: "ಕಾಗಲ್ ಫೈವ್ ಸ್ಟಾರ್ MIDC (ಮಾದರಿ ವಿಮರ್ಶೆ)",
      sector: "ಕೈಗಾರಿಕಾ",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "ಆಸ್ಪತ್ರೆ ಭದ್ರತೆಗೆ ಕಟ್ಟುನಿಟ್ಟಿನ ಜೊತೆಗೆ ಸೌಜನ್ಯವೂ ಅಗತ್ಯ. Spearhead Security Service ನ ಪುರುಷ ಮತ್ತು ಮಹಿಳಾ ಗಾರ್ಡ್‌ಗಳು OPD ಜನಸಂದಣಿ ಮತ್ತು ICU ಪ್ರವೇಶವನ್ನು 24x7 ಸೌಜನ್ಯದಿಂದ ನಿರ್ವಹಿಸುತ್ತಾರೆ.",
      author: "ವೈದ್ಯಕೀಯ ಅಧೀಕ್ಷಕರು",
      role: "ಮಲ್ಟಿ-ಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ",
      company: "ಸಾಂಗ್ಲಿ - ಮಿರಜ್ ಹೆಲ್ತ್‌ಕೇರ್ ಕಾರಿಡಾರ್ (ಮಾದರಿ ವಿಮರ್ಶೆ)",
      sector: "ಆರೋಗ್ಯ ಸೇವೆ",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "ಮುಖ್ಯ ದ್ವಾರದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳ ಸುರಕ್ಷತೆಯಿಂದ ಹಿಡಿದು ವಾರ್ಷಿಕ ಘಟಿಕೋತ್ಸವದವರೆಗೆ Spearhead ನ ಮಾಜಿ ಸೈನಿಕ ಸೂಪರ್‌ವೈಸರ್ ಮತ್ತು ಗಾರ್ಡ್‌ಗಳು ನಮ್ಮ ವಿಶ್ವವಿದ್ಯಾಲಯ ಕ್ಯಾಂಪಸ್‌ನಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಶಿಸ್ತು ಕಾಪಾಡುತ್ತಾರೆ.",
      author: "ಮುಖ್ಯ ಆಡಳಿತಾಧಿಕಾರಿ",
      role: "ಶೈಕ್ಷಣಿಕ ಕ್ಯಾಂಪಸ್ ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯ",
      company: "ಕೊಲ್ಹಾಪುರ ವಲಯ (ಮಾದರಿ ವಿಮರ್ಶೆ)",
      sector: "ಶಿಕ್ಷಣ",
      rating: 5,
    },
    {
      id: 4,
      quote:
        "ಅವರ ಆರ್ಮ್ಡ್ ಗಾರ್ಡ್‌ಗಳು ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಭದ್ರತಾ ಸಿಬ್ಬಂದಿ ಸಮಯಪಾಲನೆ, ಶುದ್ಧ ಸಮವಸ್ತ್ರ ಮತ್ತು ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ ಹೊಂದಿದ್ದಾರೆ. ದಾಖಲೆಗಳು ಮತ್ತು ಮಾಸಿಕ ಬಿಲ್ಲಿಂಗ್ ಸದಾ ಪಾರದರ್ಶಕವಾಗಿರುತ್ತವೆ.",
      author: "ಪ್ರಾದೇಶಿಕ ಶಾಖಾ ವ್ಯವಸ್ಥಾಪಕರು",
      role: "ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಹಣಕಾಸು ಸಂಸ್ಥೆ",
      company: "ಪಶ್ಚಿಮ ಮಹಾರಾಷ್ಟ್ರ ಕ್ಲಸ್ಟರ್ (ಮಾದರಿ ವಿಮರ್ಶೆ)",
      sector: "ಬ್ಯಾಂಕಿಂಗ್",
      rating: 5,
    },
  ],
};

export interface AVScene {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  statValue?: string;
  statLabel?: string;
  image: string;
  bullets?: string[];
}

export const AV_DECKS_BY_LANG: Record<Lang, Record<Exclude<VideoMode, null>, AVScene[]>> = {
  en: {
    corporate: [
      {
        id: 1,
        tag: "CORPORATE AV • EST. 2014",
        title: "SPEARHEAD SECURITY SERVICE",
        subtitle:
          "Vigilance • Discipline • Trust Since 2014 — Headquartered in Jaysingpur (Kolhapur), Protecting Enterprises Across Maharashtra, Goa & Karnataka.",
        statValue: "12+ YRS",
        statLabel: "Trusted Operational Excellence",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 2,
        tag: "STATUTORY STRENGTH",
        title: "100% PASARA & LABOUR COMPLIANT",
        subtitle:
          "Licensed under PASARA Act 2007 (PSA/L/15/MH/2022/JAN/3/1499) with full EPFO (PF), ESIC, GST, Contract Labour & UDYAM registrations.",
        statValue: "100%",
        statLabel: "Audit-Ready Documentation",
        image: "/images/hero-team.jpg",
        bullets: ["PASARA Act 2007 Licensed", "Monthly PF & ESIC Challans", "Police-Verified Personnel"],
      },
      {
        id: 3,
        tag: "SCALE & FOOTPRINT",
        title: "2000+ TRAINED MANPOWER • 190+ CLIENTS",
        subtitle:
          "Active hubs in Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi safeguarding leading factories, hospitals, banks, and universities.",
        statValue: "190+",
        statLabel: "Industrial & Institutional Clients",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "TRAINING & READINESS",
        title: "DRILLED FOR REAL EMERGENCIES",
        subtitle:
          "Every guard completes gate-control, fire-hose drill, first aid, weighbridge inspection, and courteous visitor-handling modules.",
        statValue: "24×7",
        statLabel: "Surprise Night Supervision",
        image: "/images/training-drill.jpg",
      },
      {
        id: 5,
        tag: "ALL-IN-ONE PARTNER",
        title: "ARMED, CIVILIAN, LADY GUARDS & FACILITY",
        subtitle:
          "From Armed Bank Guards, Ex-Servicemen & VIP Bouncers to Housekeeping Teams and Skilled/Unskilled Industrial Manpower.",
        statValue: "4 VERTICALS",
        statLabel: "Security • Armed • Facility • Manpower",
        image: "/images/lady-guard.jpg",
      },
      {
        id: 6,
        tag: "PARTNER WITH US",
        title: "BOOK YOUR FREE SITE SECURITY SURVEY",
        subtitle: "Call (02322) 227380 or +91 95526 66896 • Email spearhead076@gmail.com",
        statValue: "48 HRS",
        statLabel: "Rapid Deployment & Resolution",
        image: "/images/service-armed.jpg",
      },
    ],
    intro: [
      {
        id: 1,
        tag: "INTRODUCTION FILM",
        title: "SPEARHEAD SECURITY SERVICE",
        subtitle:
          "Founded in 2014 in Jaysingpur (Dist. Kolhapur), delivering disciplined manned guarding and facility solutions.",
        statValue: "SINCE 2014",
        statLabel: "Proprietorship Built on Integrity",
        image: "/images/hero-team.jpg",
      },
      {
        id: 2,
        tag: "OUR CORE VALUES",
        title: "VIGILANCE • DISCIPLINE • TRUST",
        subtitle:
          "Serving Government, Semi-Government, MIDC Manufacturing, Healthcare, Banking, and University campuses.",
        statValue: "2000+",
        statLabel: "Active Guards & Facility Staff",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 3,
        tag: "SECTOR LEADERSHIP",
        title: "190+ CLIENTS ACROSS 6 HUBS",
        subtitle:
          "Trusted by Kirloskar Oil Engines, Unichem Labs, Grasim, Supreme Industries, Astral, Dalmia Sugar, and Sanjay Ghodawat University.",
        statValue: "6 HUBS",
        statLabel: "Kolhapur • Sangli • Pune • Mumbai • Goa • Belagavi",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "GET IN TOUCH",
        title: "EXPERIENCE ZERO-GAP PROTECTION",
        subtitle: "Connect with our Head Office today at +91 95526 66896 or spearhead076@gmail.com.",
        statValue: "96%",
        statLabel: "Client Retention Rate",
        image: "/images/service-facility.jpg",
      },
    ],
    switch: [
      {
        id: 1,
        tag: "WHY SWITCH TO SPEARHEAD?",
        title: "TIRED OF SLEEPING GUARDS & ABSENTEEISM?",
        subtitle:
          "Most agencies leave factory gates vulnerable during night shifts or fail statutory PF/ESIC audits.",
        statValue: "0% GAP",
        statLabel: "Guaranteed Shift Reliever Backup",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 2,
        tag: "THE SPEARHEAD DIFFERENCE",
        title: "FIELD OFFICERS ON SURPRISE NIGHT PATROL",
        subtitle:
          "Our Area Supervisors inspect sites unexpectedly at night, audit material registers, and resolve issues within 48 hours.",
        statValue: "24×7",
        statLabel: "Active Field Command",
        image: "/images/training-drill.jpg",
      },
      {
        id: 3,
        tag: "SINGLE-WINDOW SAVINGS",
        title: "SECURITY + HOUSEKEEPING + LABOUR",
        subtitle:
          "Consolidate Security Guards, Lady Guards, Armed Guards, and Housekeeping under one compliant 1st-to-30th invoice.",
        statValue: "08h / 12h",
        statLabel: "Flexible Duty Shifts",
        image: "/images/service-manpower.jpg",
      },
      {
        id: 4,
        tag: "MAKE THE SWITCH TODAY",
        title: "FREE ON-SITE RISK AUDIT & QUOTATION",
        subtitle:
          "Invite our Senior Security Officer for a complimentary vulnerability survey of your premises.",
        statValue: "100%",
        statLabel: "PASARA & Statutory Peace of Mind",
        image: "/images/service-bouncer.jpg",
      },
    ],
  },
  mr: {
    corporate: [
      {
        id: 1,
        tag: "कॉर्पोरेट AV • स्थापना २०१४",
        title: "स्पिअरहेड सिक्युरिटी सर्व्हिस",
        subtitle:
          "सतर्कता • शिस्त • विश्वास (२०१४ पासून) — जयसिंगपूर (कोल्हापूर) मुख्यालय; महाराष्ट्र, गोवा आणि कर्नाटकातील उद्योगांचे विश्वसनीय सुरक्षा कवच.",
        statValue: "१२+ वर्षे",
        statLabel: "विश्वसनीय कार्यकाळ",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 2,
        tag: "कायदेशीर सक्षमता",
        title: "१००% PASARA व कामगार कायदा पूर्तता",
        subtitle:
          "PASARA Act 2007 परवानाधारक (PSA/L/15/MH/2022/JAN/3/1499) — EPFO (PF), ESIC, GST, Contract Labour व UDYAM नोंदणीसह.",
        statValue: "१००%",
        statLabel: "ऑडिट-रेडी कागदपत्रे",
        image: "/images/hero-team.jpg",
        bullets: ["PASARA परवानाधारक", "मासिक PF व ESIC चलन", "पोलीस पडताळणी पूर्ण"],
      },
      {
        id: 3,
        tag: "व्याप्ती आणि बळ",
        title: "२०००+ प्रशिक्षित मॅनपावर • १९०+ क्लायंट्स",
        subtitle:
          "कोल्हापूर, सांगली, पुणे, मुंबई, गोवा आणि बेळगावमध्ये आघाडीचे कारखाने, हॉस्पिटल्स, बँका व विद्यापीठांचे संरक्षण.",
        statValue: "१९०+",
        statLabel: "प्रतिष्ठित क्लायंट्स",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "प्रशिक्षण व सज्जता",
        title: "प्रत्यक्ष आपत्कालीन परिस्थितीसाठी प्रशिक्षित",
        subtitle:
          "गेट नियंत्रण, फायर-होझ कवायत, प्रथमोपचार, वजनकाटा तपासणी आणि विनम्र अभ्यागत व्यवस्थापनाचे प्रशिक्षण.",
        statValue: "२४×७",
        statLabel: "सरप्राईज नाईट चेकिंग",
        image: "/images/training-drill.jpg",
      },
      {
        id: 5,
        tag: "संपूर्ण सोल्यूशन",
        title: "आर्म्ड, सिव्हिलियन, लेडी गार्ड्स व फॅसिलिटी",
        subtitle:
          "शस्त्रधारी बँक गार्ड्स, माजी सैनिक व VIP बाउन्सर्सपासून ते हाऊसकीपिंग आणि औद्योगिक मॅनपावर एकाच छताखाली.",
        statValue: "४ विभाग",
        statLabel: "सुरक्षा • आर्म्ड • फॅसिलिटी • मॅनपावर",
        image: "/images/lady-guard.jpg",
      },
      {
        id: 6,
        tag: "संपर्क साधा",
        title: "मोफत साईट सिक्युरिटी सर्व्हे बुक करा",
        subtitle: "संपर्क: (02322) 227380 किंवा +91 95526 66896 • ईमेल: spearhead076@gmail.com",
        statValue: "४८ तास",
        statLabel: "जलद नेमणूक व निराकरण",
        image: "/images/service-armed.jpg",
      },
    ],
    intro: [
      {
        id: 1,
        tag: "परिचय फिल्म",
        title: "स्पिअरहेड सिक्युरिटी सर्व्हिस",
        subtitle:
          "२०१४ मध्ये जयसिंगपूर (जि. कोल्हापूर) येथे स्थापन — शिस्तबद्ध सुरक्षा व फॅसिलिटी सेवा.",
        statValue: "२०१४ पासून",
        statLabel: "विश्वासावर आधारित संस्था",
        image: "/images/hero-team.jpg",
      },
      {
        id: 2,
        tag: "आमची मूल्ये",
        title: "सतर्कता • शिस्त • विश्वास",
        subtitle:
          "शासकीय, निमशासकीय, MIDC कारखाने, हॉस्पिटल्स, बँका आणि विद्यापीठ परिसरांसाठी सेवा.",
        statValue: "२०००+",
        statLabel: "कार्यरत गार्ड्स व स्टाफ",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 3,
        tag: "ग्राहक विश्वास",
        title: "६ शहरांत १९०+ समाधानी क्लायंट्स",
        subtitle:
          "Kirloskar Oil Engines, Unichem Labs, Grasim, Supreme Industries, Astral, Dalmia Sugar इ. नामांकित संस्थांचा विश्वास.",
        statValue: "६ शाखा",
        statLabel: "कोल्हापूर • सांगली • पुणे • मुंबई • गोवा • बेळगाव",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "संपर्क",
        title: "झिरो-गॅप सुरक्षेचा अनुभव घ्या",
        subtitle: "+91 95526 66896 किंवा spearhead076@gmail.com वर आजच संपर्क साधा.",
        statValue: "९६%",
        statLabel: "क्लायंट टिकवणूक दर",
        image: "/images/service-facility.jpg",
      },
    ],
    switch: [
      {
        id: 1,
        tag: "स्पिअरहेड का निवडावे?",
        title: "रात्रपाळीतील निष्काळजीपणामुळे त्रस्त आहात का?",
        subtitle: "अनेक एजन्सीज नाईट शिफ्टमध्ये गाफील राहतात किंवा PF/ESIC पूर्तता करत नाहीत.",
        statValue: "०% गॅप",
        statLabel: "तात्काळ रिलीव्हर हमी",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 2,
        tag: "आमचे वेगळेपण",
        title: "फील्ड ऑफिसर्सची सरप्राईज नाईट पेट्रोलिंग",
        subtitle: "आमचे अधिकारी रात्री अचानक तपासणी करतात व ४८ तासांत तक्रारी सोडवतात.",
        statValue: "२४×७",
        statLabel: "सक्रिय फील्ड कमांड",
        image: "/images/training-drill.jpg",
      },
      {
        id: 3,
        tag: "सिंगल-विंडो बचत",
        title: "सिक्युरिटी + हाऊसकीपिंग + मॅनपावर",
        subtitle: "१ ते ३० तारखेच्या पारदर्शक बिलात सर्व सेवा एकत्रित मिळवा.",
        statValue: "०८/१२ तास",
        statLabel: "सोयीस्कर शिफ्ट प्लॅन",
        image: "/images/service-manpower.jpg",
      },
      {
        id: 4,
        tag: "आजच बदल करा",
        title: "मोफत साईट ऑडिट आणि कोटेशन",
        subtitle: "तुमच्या जागेच्या मोफत सुरक्षा तपासणीसाठी आजच आमंत्रित करा.",
        statValue: "१००%",
        statLabel: "PASARA व कायदेशीर निश्चिंतता",
        image: "/images/service-bouncer.jpg",
      },
    ],
  },
  hi: {
    corporate: [
      {
        id: 1,
        tag: "कॉर्पोरेट AV • स्थापना 2014",
        title: "स्पीयरहेड सिक्योरिटी सर्विस",
        subtitle:
          "सतर्कता • अनुशासन • विश्वास (2014 से) — जयसिंगपुर (कोल्हापुर) मुख्यालय; महाराष्ट्र, गोवा और कर्नाटक में उद्यमों का सुरक्षा कवच।",
        statValue: "12+ वर्ष",
        statLabel: "विश्वसनीय संचालन उत्कृष्टता",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 2,
        tag: "वैधानिक मजबूती",
        title: "100% PASARA व श्रम कानून अनुपालन",
        subtitle:
          "PASARA Act 2007 लाइसेंस प्राप्त (PSA/L/15/MH/2022/JAN/3/1499) — EPFO (PF), ESIC, GST, Contract Labour व UDYAM पंजीकृत।",
        statValue: "100%",
        statLabel: "ऑडिट-रेडी दस्तावेज़",
        image: "/images/hero-team.jpg",
        bullets: ["PASARA लाइसेंस प्राप्त", "मासिक PF व ESIC चालान", "पुलिस सत्यापित कर्मी"],
      },
      {
        id: 3,
        tag: "विस्तार और क्षमता",
        title: "2000+ प्रशिक्षित मैनपावर • 190+ क्लाइंट्स",
        subtitle:
          "कोल्हापुर, सांगली, पुणे, मुंबई, गोवा और बेलगावी में प्रमुख फैक्ट्रियों, अस्पतालों, बैंकों व विश्वविद्यालयों की सुरक्षा।",
        statValue: "190+",
        statLabel: "औद्योगिक व संस्थागत क्लाइंट्स",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "प्रशिक्षण व तैयारी",
        title: "वास्तविक आपात स्थितियों के लिए प्रशिक्षित",
        subtitle:
          "प्रत्येक गार्ड गेट नियंत्रण, फायर-होज़ ड्रिल, प्राथमिक उपचार, धर्मकांटा जांच और विनम्र आगंतुक प्रबंधन में निपुण है।",
        statValue: "24×7",
        statLabel: "सरप्राइज नाइट सुपरविजन",
        image: "/images/training-drill.jpg",
      },
      {
        id: 5,
        tag: "संपूर्ण समाधान",
        title: "आर्म्ड, सिविलियन, लेडी गार्ड व फैसिलिटी",
        subtitle:
          "सशस्त्र बैंक गार्ड, भूतपूर्व सैनिक व VIP बाउंसर से लेकर हाउसकीपिंग और स्किल्ड/अनस्किल्ड लेबर एक ही छत के नीचे।",
        statValue: "4 वर्टिकल्स",
        statLabel: "सिक्योरिटी • आर्म्ड • फैसिलिटी • मैनपावर",
        image: "/images/lady-guard.jpg",
      },
      {
        id: 6,
        tag: "हमसे जुड़ें",
        title: "अपना नि:शुल्क साइट सुरक्षा सर्वे बुक करें",
        subtitle: "कॉल करें: (02322) 227380 या +91 95526 66896 • ईमेल: spearhead076@gmail.com",
        statValue: "48 घंटे",
        statLabel: "त्वरित तैनाती व समाधान",
        image: "/images/service-armed.jpg",
      },
    ],
    intro: [
      {
        id: 1,
        tag: "परिचय फिल्म",
        title: "स्पीयरहेड सिक्योरिटी सर्विस",
        subtitle: "2014 में जयसिंगपुर (कोल्हापुर) में स्थापित — अनुशासित सुरक्षा एवं फैसिलिटी सेवाएँ।",
        statValue: "2014 से",
        statLabel: "ईमानदारी पर आधारित संस्थान",
        image: "/images/hero-team.jpg",
      },
      {
        id: 2,
        tag: "हमारे मूल मूल्य",
        title: "सतर्कता • अनुशासन • विश्वास",
        subtitle: "सरकारी, अर्ध-सरकारी, MIDC उद्योग, अस्पताल, बैंक और विश्वविद्यालय परिसरों की सेवा।",
        statValue: "2000+",
        statLabel: "सक्रिय गार्ड व स्टाफ",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 3,
        tag: "क्षेत्रीय नेतृत्व",
        title: "6 केंद्रों में 190+ क्लाइंट्स",
        subtitle:
          "Kirloskar Oil Engines, Unichem Labs, Grasim, Supreme Industries, Astral, Dalmia Sugar आदि प्रमुख संस्थाओं का भरोसा।",
        statValue: "6 शाखाएँ",
        statLabel: "कोल्हापुर • सांगली • पुणे • मुंबई • गोवा • बेलगावी",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "संपर्क करें",
        title: "ज़ीरो-गैप सुरक्षा का अनुभव करें",
        subtitle: "+91 95526 66896 या spearhead076@gmail.com पर आज ही संपर्क करें।",
        statValue: "96%",
        statLabel: "क्लाइंट रिटेंशन दर",
        image: "/images/service-facility.jpg",
      },
    ],
    switch: [
      {
        id: 1,
        tag: "स्पीयरहेड क्यों चुनें?",
        title: "लापरवाह गार्ड व अनुपस्थिति से परेशान हैं?",
        subtitle: "कई एजेंसियां रात्रि शिफ्ट में चूक करती हैं या PF/ESIC नियमों का पालन नहीं करतीं।",
        statValue: "0% गैप",
        statLabel: "गारंटीड शिफ्ट रिलीवर बैकअप",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 2,
        tag: "स्पीयरहेड का अंतर",
        title: "फील्ड ऑफिसर्स द्वारा सरप्राइज नाइट पेट्रोल",
        subtitle: "हमारे सुपरवाइज़र रात में अचानक निरीक्षण करते हैं और 48 घंटे में समाधान देते हैं।",
        statValue: "24×7",
        statLabel: "सक्रिय फील्ड कमांड",
        image: "/images/training-drill.jpg",
      },
      {
        id: 3,
        tag: "सिंगल-विंडो बचत",
        title: "सिक्योरिटी + हाउसकीपिंग + लेबर",
        subtitle: "1 से 30 तारीख के पारदर्शी बिल में सभी सेवाएँ एक साथ प्राप्त करें।",
        statValue: "08h / 12h",
        statLabel: "लचीले ड्यूटी शिफ्ट",
        image: "/images/service-manpower.jpg",
      },
      {
        id: 4,
        tag: "आज ही बदलाव करें",
        title: "फ्री साइट रिस्क ऑडिट व कोटेशन",
        subtitle: "अपने परिसर के नि:शुल्क सुरक्षा मूल्यांकन के लिए हमें आमंत्रित करें।",
        statValue: "100%",
        statLabel: "PASARA व वैधानिक निश्चिंतता",
        image: "/images/service-bouncer.jpg",
      },
    ],
  },
  kn: {
    corporate: [
      {
        id: 1,
        tag: "ಕಾರ್ಪೊರೇಟ್ AV • ಸ್ಥಾಪನೆ 2014",
        title: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್",
        subtitle:
          "ಜಾಗರೂಕತೆ • ಶಿಸ್ತು • ನಂಬಿಕೆ (2014 ರಿಂದ) — ಜಯಸಿಂಗಪುರ (ಕೊಲ್ಹಾಪುರ) ಪ್ರಧಾನ ಕಚೇರಿ; ಮಹಾರಾಷ್ಟ್ರ, ಗೋವಾ ಮತ್ತು ಕರ್ನಾಟಕದಲ್ಲಿ ಭದ್ರತಾ ಸೇವೆ.",
        statValue: "12+ ವರ್ಷ",
        statLabel: "ವಿಶ್ವಾಸಾರ್ಹ ಕಾರ್ಯಾಚರಣೆ",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 2,
        tag: "ಕಾನೂನು ಅನುಸರಣೆ",
        title: "100% PASARA ಮತ್ತು ಕಾರ್ಮಿಕ ಕಾಯ್ದೆ ಪಾಲನೆ",
        subtitle:
          "PASARA Act 2007 ಪರವಾನಗಿ (PSA/L/15/MH/2022/JAN/3/1499) ಹಾಗೂ EPFO (PF), ESIC, GST, Contract Labour ಮತ್ತು UDYAM ನೋಂದಣಿ.",
        statValue: "100%",
        statLabel: "ಆಡಿಟ್-ಸಿದ್ಧ ದಾಖಲೆಗಳು",
        image: "/images/hero-team.jpg",
        bullets: ["PASARA ಪರವಾನಗಿ", "ಮಾಸಿಕ PF & ESIC ಚಲನ್", "ಪೊಲೀಸ್ ಪರಿಶೀಲಿತ ಸಿಬ್ಬಂದಿ"],
      },
      {
        id: 3,
        tag: "ವ್ಯಾಪ್ತಿ ಮತ್ತು ಸಾಮರ್ಥ್ಯ",
        title: "2000+ ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ • 190+ ಗ್ರಾಹಕರು",
        subtitle:
          "ಕೊಲ್ಹಾಪುರ, ಸಾಂಗ್ಲಿ, ಪುಣೆ, ಮುಂಬೈ, ಗೋವಾ ಮತ್ತು ಬೆಳಗಾವಿಯಲ್ಲಿ ಪ್ರಮುಖ ಕಾರ್ಖಾನೆಗಳು, ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್‌ಗಳ ರಕ್ಷಣೆ.",
        statValue: "190+",
        statLabel: "ಕೈಗಾರಿಕಾ ಮತ್ತು ಸಂಸ್ಥೆಗಳ ಗ್ರಾಹಕರು",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "ತರಬೇತಿ ಮತ್ತು ಸಿದ್ಧತೆ",
        title: "ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಕಠಿಣ ತರಬೇತಿ",
        subtitle:
          "ಪ್ರತಿಯೊಬ್ಬ ಗಾರ್ಡ್ ಗೇಟ್ ನಿಯಂತ್ರಣ, ಅಗ್ನಿಶಾಮಕ ತರಬೇತಿ, ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಮತ್ತು ವೇಬ್ರಿಡ್ಜ್ ತಪಾಸಣೆಯಲ್ಲಿ ತರಬೇತಿ ಪಡೆದಿದ್ದಾರೆ.",
        statValue: "24×7",
        statLabel: "ರಾತ್ರಿ ದಿಢೀರ್ ತಪಾಸಣೆ",
        image: "/images/training-drill.jpg",
      },
      {
        id: 5,
        tag: "ಸಂಪೂರ್ಣ ಪರಿಹಾರ",
        title: "ಆರ್ಮ್ಡ್, ಸಿವಿಲಿಯನ್, ಲೇಡಿ ಗಾರ್ಡ್ ಮತ್ತು ಫೆಸಿಲಿಟಿ",
        subtitle:
          "ಶಸ್ತ್ರಸಜ್ಜಿತ ಬ್ಯಾಂಕ್ ಗಾರ್ಡ್‌ಗಳು, ಮಾಜಿ ಸೈನಿಕರು ಮತ್ತು VIP ಬೌನ್ಸರ್‌ಗಳಿಂದ ಹೌಸ್‌ಕೀಪಿಂಗ್ ಮತ್ತು ಕಾರ್ಮಿಕರವರೆಗೆ ಒಂದೇ ಸೂರಿನಡಿ.",
        statValue: "4 ವಿಭಾಗಗಳು",
        statLabel: "ಭದ್ರತೆ • ಆರ್ಮ್ಡ್ • ಫೆಸಿಲಿಟಿ • ಮ್ಯಾನ್‌ಪವರ್",
        image: "/images/lady-guard.jpg",
      },
      {
        id: 6,
        tag: "ನಮ್ಮೊಂದಿಗೆ ಕೈಜೋಡಿಸಿ",
        title: "ಉಚಿತ ಸೈಟ್ ಭದ್ರತಾ ಸಮೀಕ್ಷೆ ಕಾಯ್ದಿರಿಸಿ",
        subtitle: "ಕರೆ ಮಾಡಿ: (02322) 227380 ಅಥವಾ +91 95526 66896 • spearhead076@gmail.com",
        statValue: "48 ಗಂಟೆ",
        statLabel: "ತ್ವರಿತ ನಿಯೋಜನೆ ಮತ್ತು ಪರಿಹಾರ",
        image: "/images/service-armed.jpg",
      },
    ],
    intro: [
      {
        id: 1,
        tag: "ಪರಿಚಯ ಚಿತ್ರ",
        title: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್",
        subtitle: "2014 ರಲ್ಲಿ ಜಯಸಿಂಗಪುರದಲ್ಲಿ ಸ್ಥಾಪಿತ — ಶಿಸ್ತುಬದ್ಧ ಭದ್ರತೆ ಮತ್ತು ಫೆಸಿಲಿಟಿ ಸೇವೆಗಳು.",
        statValue: "2014 ರಿಂದ",
        statLabel: "ಪ್ರಾಮಾಣಿಕತೆಯ ಸಂಸ್ಥೆ",
        image: "/images/hero-team.jpg",
      },
      {
        id: 2,
        tag: "ನಮ್ಮ ಮೌಲ್ಯಗಳು",
        title: "ಜಾಗರೂಕತೆ • ಶಿಸ್ತು • ನಂಬಿಕೆ",
        subtitle: "ಸರ್ಕಾರಿ, MIDC ಕೈಗಾರಿಕೆಗಳು, ಆಸ್ಪತ್ರೆಗಳು, ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಿಗೆ ಸೇವೆ.",
        statValue: "2000+",
        statLabel: "ಸಕ್ರಿಯ ಗಾರ್ಡ್ ಮತ್ತು ಸಿಬ್ಬಂದಿ",
        image: "/images/hero-guard.jpg",
      },
      {
        id: 3,
        tag: "ಪ್ರಾದೇಶಿಕ ನಾಯಕತ್ವ",
        title: "6 ಕೇಂದ್ರಗಳಲ್ಲಿ 190+ ಗ್ರಾಹಕರು",
        subtitle:
          "Kirloskar Oil Engines, Unichem Labs, Grasim, Supreme Industries, Astral, Dalmia Sugar ಮುಂತಾದ ಸಂಸ್ಥೆಗಳ ನಂಬಿಕೆ.",
        statValue: "6 ಶಾಖೆಗಳು",
        statLabel: "ಕೊಲ್ಹಾಪುರ • ಸಾಂಗ್ಲಿ • ಪುಣೆ • ಮುಂಬೈ • ಗೋವಾ • ಬೆಳಗಾವಿ",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 4,
        tag: "ಸಂಪರ್ಕಿಸಿ",
        title: "ಜೀರೋ-ಗ್ಯಾಪ್ ಭದ್ರತೆಯನ್ನು ಅನುಭವಿಸಿ",
        subtitle: "+91 95526 66896 ಅಥವಾ spearhead076@gmail.com ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.",
        statValue: "96%",
        statLabel: "ಗ್ರಾಹಕ ಉಳಿಸಿಕೊಳ್ಳುವಿಕೆ",
        image: "/images/service-facility.jpg",
      },
    ],
    switch: [
      {
        id: 1,
        tag: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಏಕೆ ಬೇಕು?",
        title: "ನಿದ್ರಿಸುವ ಗಾರ್ಡ್ ಮತ್ತು ಗೈರುಹಾಜರಿಯಿಂದ ಬೇಸತ್ತಿದ್ದೀರಾ?",
        subtitle: "ಹಲವು ಏಜೆನ್ಸಿಗಳು ರಾತ್ರಿ ಪಾಳಿಯಲ್ಲಿ ನಿರ್ಲಕ್ಷ್ಯ ವಹಿಸುತ್ತವೆ ಅಥವಾ PF/ESIC ಪಾಲಿಸುವುದಿಲ್ಲ.",
        statValue: "0% ಗ್ಯಾಪ್",
        statLabel: "ತಕ್ಷಣದ ಬದಲಿ ಗಾರ್ಡ್ ಖಾತರಿ",
        image: "/images/service-industrial.jpg",
      },
      {
        id: 2,
        tag: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ವಿಶೇಷತೆ",
        title: "ಫೀಲ್ಡ್ ಆಫೀಸರ್‌ಗಳಿಂದ ದಿಢೀರ್ ರಾತ್ರಿ ಗಸ್ತು",
        subtitle: "ನಮ್ಮ ಅಧಿಕಾರಿಗಳು ರಾತ್ರಿ ದಿಢೀರ್ ತಪಾಸಣೆ ನಡೆಸಿ 48 ಗಂಟೆಗಳಲ್ಲಿ ಸಮಸ್ಯೆ ಬಗೆಹರಿಸುತ್ತಾರೆ.",
        statValue: "24×7",
        statLabel: "ಸಕ್ರಿಯ ಫೀಲ್ಡ್ ಕಮಾಂಡ್",
        image: "/images/training-drill.jpg",
      },
      {
        id: 3,
        tag: "ಸಿಂಗಲ್-ವಿಂಡೋ ಉಳಿತಾಯ",
        title: "ಸೆಕ್ಯುರಿಟಿ + ಹೌಸ್‌ಕೀಪಿಂಗ್ + ಲೇಬರ್",
        subtitle: "1 ರಿಂದ 30 ರ ಪಾರದರ್ಶಕ ಬಿಲ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ಒಂದೇ ಕಡೆ ಪಡೆಯಿರಿ.",
        statValue: "08h / 12h",
        statLabel: "ಹೊಂದಿಕೊಳ್ಳುವ ಶಿಫ್ಟ್‌ಗಳು",
        image: "/images/service-manpower.jpg",
      },
      {
        id: 4,
        tag: "ಇಂದೇ ಬದಲಾಗಿ",
        title: "ಉಚಿತ ಆನ್-ಸೈಟ್ ಆಡಿಟ್ ಮತ್ತು ಕೊಟೇಶನ್",
        subtitle: "ನಿಮ್ಮ ಆವರಣದ ಉಚಿತ ಭದ್ರತಾ ಪರಿಶೀಲನೆಗಾಗಿ ನಮ್ಮ ಅಧಿಕಾರಿಗಳನ್ನು ಆಹ್ವಾನಿಸಿ.",
        statValue: "100%",
        statLabel: "PASARA ಮತ್ತು ಕಾನೂನು ನೆಮ್ಮದಿ",
        image: "/images/service-bouncer.jpg",
      },
    ],
  },
};

export interface UICommonBundle {
  brandSubline: string;
  heroSubline: string;
  exploreService: string;
  exploreSector: string;
  viewDetails: string;
  exploreManpower: string;
  viewComplianceLink: string;
  trainingBullets: string[];
  guaranteeBadge: string;
  oneSolutionBadges: string[];
  watchClientStory: string;
  operationalSpotlightTitle: string;
  operationalSpotlightDesc: string;
  avStudioTitle: string;
  avTabs: { corporate: string; intro: string; switch: string };
  avControls: { play: string; pause: string; muted: string; chimeOn: string; requestSurvey: string; scene: string };
  formCityLabel: string;
  formMessagePlaceholder: string;
  formDirectTo: string;
  whatsappFloat: string;
  careerMenu: string;
}

export const UI_COMMON_BY_LANG: Record<Lang, UICommonBundle> = {
  en: {
    brandSubline: "Since 2014 • PASARA Licensed",
    heroSubline: "Spearhead Security Service — Vigilance • Discipline • Trust Since 2014. Serving Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi.",
    exploreService: "Explore Service",
    exploreSector: "Explore Sector",
    viewDetails: "View Details",
    exploreManpower: "Explore Manpower",
    viewComplianceLink: "View PASARA & Statutory Registrations →",
    trainingBullets: [
      "✓ Fire Safety & Hose Drill",
      "✓ Gate & Challan Auditing",
      "✓ Visitor Etiquette & Frisking",
      "✓ Emergency First Aid & Evacuation",
    ],
    guaranteeBadge: "SPEARHEAD GUARANTEE",
    oneSolutionBadges: ["✓ PASARA Licensed", "✓ 24x7 Night Audit", "✓ Instant Relievers"],
    watchClientStory: "Watch Client Story AV",
    operationalSpotlightTitle: "190+ Industrial & Institutional Installations",
    operationalSpotlightDesc:
      "Trusted by major foundries, textile clusters, multi-specialty hospitals, sugar factories, and universities since 2014.",
    avStudioTitle: "Spearhead Security Service — AV Studio",
    avTabs: { corporate: "Corporate AV", intro: "Introduction", switch: "Switch to Spearhead" },
    avControls: { play: "Play", pause: "Pause", muted: "Muted", chimeOn: "Chime On", requestSurvey: "Request Free Survey", scene: "SCENE" },
    formCityLabel: "City / Branch",
    formMessagePlaceholder: "Number of guards / shift hours (08h or 12h) / site requirement (optional)",
    formDirectTo: "Direct to",
    whatsappFloat: "WhatsApp Us",
    careerMenu: "Career / Jobs",
  },
  mr: {
    brandSubline: "२०१४ पासून • PASARA परवानाधारक",
    heroSubline: "Spearhead Security Service — सतर्कता • शिस्त • विश्वास (२०१४ पासून). कोल्हापूर, सांगली, पुणे, मुंबई, गोवा आणि बेळगाव येथे कार्यरत.",
    exploreService: "सेवा पहा",
    exploreSector: "क्षेत्र माहिती पहा",
    viewDetails: "तपशील पहा",
    exploreManpower: "मॅनपावर पहा",
    viewComplianceLink: "PASARA आणि कायदेशीर नोंदण्या पहा →",
    trainingBullets: [
      "✓ अग्निशमन व होझ कवायत",
      "✓ गेट व चलन ऑडिटिंग",
      "✓ अभ्यागत शिष्टाचार व तपासणी",
      "✓ प्रथमोपचार व आपत्कालीन बचाव",
    ],
    guaranteeBadge: "स्पिअरहेड हमी",
    oneSolutionBadges: ["✓ PASARA परवानाधारक", "✓ २४x७ नाईट ऑडिट", "✓ तात्काळ रिलीव्हर"],
    watchClientStory: "क्लायंट स्टोरी AV पहा",
    operationalSpotlightTitle: "१९०+ औद्योगिक व संस्थात्मक साईट्स",
    operationalSpotlightDesc:
      "२०१४ पासून आघाडीच्या फाउंड्रीज, टेक्सटाईल मिल्स, हॉस्पिटल्स, साखर कारखाने व विद्यापीठांचा विश्वास.",
    avStudioTitle: "Spearhead Security Service — AV स्टुडिओ",
    avTabs: { corporate: "कॉर्पोरेट AV", intro: "परिचय फिल्म", switch: "स्पिअरहेड का निवडावे" },
    avControls: { play: "चालवा", pause: "थांबवा", muted: "म्यूट", chimeOn: "आवाज चालू", requestSurvey: "मोफत सर्व्हे मागवा", scene: "दृश्य" },
    formCityLabel: "शहर / शाखा",
    formMessagePlaceholder: "गार्ड्सची संख्या / शिफ्ट (०८ किंवा १२ तास) / जागेची माहिती (ऐच्छिक)",
    formDirectTo: "थेट पाठवा",
    whatsappFloat: "व्हॉट्सॲप",
    careerMenu: "करिअर / नोकरी",
  },
  hi: {
    brandSubline: "2014 से • PASARA लाइसेंस प्राप्त",
    heroSubline: "Spearhead Security Service — सतर्कता • अनुशासन • विश्वास (2014 से)। कोल्हापुर, सांगली, पुणे, मुंबई, गोवा और बेलगावी में सेवारत।",
    exploreService: "सेवा देखें",
    exploreSector: "सेक्टर देखें",
    viewDetails: "विवरण देखें",
    exploreManpower: "मैनपावर देखें",
    viewComplianceLink: "PASARA व वैधानिक पंजीकरण देखें →",
    trainingBullets: [
      "✓ फायर सेफ्टी और होज़ ड्रिल",
      "✓ गेट व चालान ऑडिटिंग",
      "✓ विज़िटर शिष्टाचार व जांच",
      "✓ प्राथमिक उपचार व निकासी",
    ],
    guaranteeBadge: "स्पीयरहेड गारंटी",
    oneSolutionBadges: ["✓ PASARA लाइसेंस", "✓ 24x7 नाइट ऑडिट", "✓ तुरंत रिलीवर"],
    watchClientStory: "क्लाइंट स्टोरी AV देखें",
    operationalSpotlightTitle: "190+ औद्योगिक एवं संस्थागत साइट्स",
    operationalSpotlightDesc:
      "2014 से प्रमुख फाउंड्री, टेक्सटाइल मिल, अस्पताल, शुगर मिल और विश्वविद्यालयों का अटूट विश्वास।",
    avStudioTitle: "Spearhead Security Service — AV स्टूडियो",
    avTabs: { corporate: "कॉर्पोरेट AV", intro: "परिचय फिल्म", switch: "स्पीयरहेड क्यों चुनें" },
    avControls: { play: "चलाएँ", pause: "रोकें", muted: "म्यूट", chimeOn: "ध्वनि चालू", requestSurvey: "फ्री सर्वे बुक करें", scene: "दृश्य" },
    formCityLabel: "शहर / शाखा",
    formMessagePlaceholder: "गार्ड की संख्या / शिफ्ट (08 या 12 घंटे) / साइट विवरण (वैकल्पिक)",
    formDirectTo: "सीधे भेजें",
    whatsappFloat: "व्हाट्सएप",
    careerMenu: "करियर / नौकरी",
  },
  kn: {
    brandSubline: "2014 ರಿಂದ • PASARA ಪರವಾನಗಿ",
    heroSubline: "Spearhead Security Service — ಜಾಗರೂಕತೆ • ಶಿಸ್ತು • ನಂಬಿಕೆ (2014 ರಿಂದ). ಕೊಲ್ಹಾಪುರ, ಸಾಂಗ್ಲಿ, ಪುಣೆ, ಮುಂಬೈ, ಗೋವಾ ಮತ್ತು ಬೆಳಗಾವಿಯಲ್ಲಿ ಸೇವೆ.",
    exploreService: "ಸೇವೆ ನೋಡಿ",
    exploreSector: "ವಲಯ ನೋಡಿ",
    viewDetails: "ವಿವರ ನೋಡಿ",
    exploreManpower: "ಮ್ಯಾನ್‌ಪವರ್ ನೋಡಿ",
    viewComplianceLink: "PASARA ಮತ್ತು ಕಾನೂನು ನೋಂದಣಿಗಳನ್ನು ನೋಡಿ →",
    trainingBullets: [
      "✓ ಅಗ್ನಿ ಸುರಕ್ಷತೆ ಮತ್ತು ಹೋಸ್ ಡ್ರಿಲ್",
      "✓ ಗೇಟ್ ಮತ್ತು ಚಲನ್ ಆಡಿಟ್",
      "✓ ಸಂದರ್ಶಕರ ಸೌಜನ್ಯ ಮತ್ತು ತಪಾಸಣೆ",
      "✓ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಮತ್ತು ತುರ್ತು ನೆರವು",
    ],
    guaranteeBadge: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಖಾತರಿ",
    oneSolutionBadges: ["✓ PASARA ಪರವಾನಗಿ", "✓ 24x7 ರಾತ್ರಿ ಆಡಿಟ್", "✓ ತಕ್ಷಣದ ಬದಲಿ ಸಿಬ್ಬಂದಿ"],
    watchClientStory: "ಗ್ರಾಹಕರ ಕಥೆ AV ನೋಡಿ",
    operationalSpotlightTitle: "190+ ಕೈಗಾರಿಕಾ ಮತ್ತು ಸಂಸ್ಥೆಗಳ ತಾಣಗಳು",
    operationalSpotlightDesc:
      "2014 ರಿಂದ ಪ್ರಮುಖ ಫೌಂಡ್ರಿ, ಟೆಕ್ಸ್‌ಟೈಲ್, ಆಸ್ಪತ್ರೆಗಳು, ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯಗಳ ನಂಬಿಕೆ.",
    avStudioTitle: "Spearhead Security Service — AV ಸ್ಟುಡಿಯೋ",
    avTabs: { corporate: "ಕಾರ್ಪೊರೇಟ್ AV", intro: "ಪರಿಚಯ ಚಿತ್ರ", switch: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಏಕೆ" },
    avControls: { play: "ಪ್ಲೇ", pause: "ನಿಲ್ಲಿಸಿ", muted: "ಮ್ಯೂಟ್", chimeOn: "ಶಬ್ದ ಆನ್", requestSurvey: "ಉಚಿತ ಸಮೀಕ್ಷೆ ಕೇಳಿ", scene: "ದೃಶ್ಯ" },
    formCityLabel: "ನಗರ / ಶಾಖೆ",
    formMessagePlaceholder: "ಗಾರ್ಡ್‌ಗಳ ಸಂಖ್ಯೆ / ಶಿಫ್ಟ್ (08 ಅಥವಾ 12 ಗಂಟೆ) / ಸೈಟ್ ವಿವರ (ಐಚ್ಛಿಕ)",
    formDirectTo: "ನೇರವಾಗಿ ಕಳುಹಿಸಿ",
    whatsappFloat: "ವಾಟ್ಸಾಪ್",
    careerMenu: "ಕರಿಯರ್ / ಉದ್ಯೋಗ",
  },
};
