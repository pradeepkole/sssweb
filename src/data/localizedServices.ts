import type { Lang } from "./company";

export interface LocalizedServiceCopy {
  title: string;
  shortDesc: string;
}

export const SERVICE_TRANSLATIONS: Record<string, Record<Lang, LocalizedServiceCopy>> = {
  "security-guard": {
    en: {
      title: "Security Guard",
      shortDesc:
        "PASARA-certified uniformed civilian guards trained in access control, patrolling, visitor verification, and 24x7 vigilance.",
    },
    mr: {
      title: "सिक्युरिटी गार्ड",
      shortDesc:
        "PASARA प्रमाणित गणवेशधारी सिव्हिलियन गार्ड्स — गेट नियंत्रण, गस्त, अभ्यागत तपासणी आणि २४x७ सतर्कतेसाठी प्रशिक्षित.",
    },
    hi: {
      title: "सिक्योरिटी गार्ड",
      shortDesc:
        "PASARA प्रमाणित वर्दीधारी सिविलियन गार्ड — गेट नियंत्रण, गश्त, आगंतुक जांच और 24x7 सतर्कता के लिए प्रशिक्षित।",
    },
    kn: {
      title: "ಸೆಕ್ಯುರಿಟಿ ಗಾರ್ಡ್",
      shortDesc:
        "PASARA ಪ್ರಮಾಣೀಕೃತ ಸಮವಸ್ತ್ರಧಾರಿ ಸಿವಿಲಿಯನ್ ಗಾರ್ಡ್‌ಗಳು — ಗೇಟ್ ನಿಯಂತ್ರಣ, ಗಸ್ತು, ಸಂದರ್ಶಕರ ಪರಿಶೀಲನೆ ಮತ್ತು 24x7 ಜಾಗರೂಕತೆ.",
    },
  },
  "armed-guard": {
    en: {
      title: "Armed Guard",
      shortDesc:
        "Licensed firearm-bearing guards & Ex-Servicemen deployed for banks, cash vaults, bullion, and high-value industrial perimeters.",
    },
    mr: {
      title: "आर्म्ड गार्ड (शस्त्रधारी)",
      shortDesc:
        "बँका, कॅश व्हॉल्ट, ज्वेलरी व महत्त्वाच्या औद्योगिक परिसरासाठी वैध परवानाधारक शस्त्रधारी सुरक्षा रक्षक आणि माजी सैनिक.",
    },
    hi: {
      title: "आर्म्ड गार्ड (सशस्त्र)",
      shortDesc:
        "बैंकों, कैश वॉल्ट, बुलियन और उच्च-सुरक्षा औद्योगिक परिसरों के लिए लाइसेंसधारी सशस्त्र गार्ड और भूतपूर्व सैनिक।",
    },
    kn: {
      title: "ಆರ್ಮ್ಡ್ ಗಾರ್ಡ್ (ಶಸ್ತ್ರಸಜ್ಜಿತ)",
      shortDesc:
        "ಬ್ಯಾಂಕ್‌ಗಳು, ಕ್ಯಾಶ್ ವಾಲ್ಟ್, ಜ್ಯುವೆಲರಿ ಮತ್ತು ಪ್ರಮುಖ ಕೈಗಾರಿಕಾ ಆವರಣಗಳಿಗೆ ಪರವಾನಗಿ ಪಡೆದ ಶಸ್ತ್ರಸಜ್ಜಿತ ಗಾರ್ಡ್‌ಗಳು.",
    },
  },
  "ex-servicemen-guard": {
    en: {
      title: "Ex-Servicemen Guard",
      shortDesc:
        "Retired Army, Navy, Air Force & Paramilitary veterans delivering unmatched command discipline and crisis leadership.",
    },
    mr: {
      title: "माजी सैनिक (Ex-Servicemen) गार्ड",
      shortDesc:
        "भारतीय सैन्य, नौदल, वायुदल व निमलष्करी दलातील अनुभवी माजी सैनिक — उत्कृष्ट शिस्त आणि आपत्कालीन नेतृत्व.",
    },
    hi: {
      title: "भूतपूर्व सैनिक (Ex-Servicemen) गार्ड",
      shortDesc:
        "थलसेना, नौसेना, वायुसेना व अर्धसैनिक बलों के सेवानिवृत्त जवान — अनुशासन और संकट प्रबंधन में निपुण।",
    },
    kn: {
      title: "ಮಾಜಿ ಸೈನಿಕ (Ex-Servicemen) ಗಾರ್ಡ್",
      shortDesc:
        "ಭೂಸೇನೆ, ನೌಕಾಪಡೆ, ವಾಯುಪಡೆ ಮತ್ತು ಅರೆಸೇನಾ ಪಡೆಯ ನಿವೃತ್ತ ಯೋಧರಿಂದ ಅತ್ಯುನ್ನತ ಶಿಸ್ತು ಮತ್ತು ತುರ್ತು ನಾಯಕತ್ವ.",
    },
  },
  "bouncer-and-bodyguard": {
    en: {
      title: "Bouncer & Bodyguard",
      shortDesc:
        "Close protection officers, VIP bodyguards, and sharp-suited event bouncers trained in threat anticipation and crowd de-escalation.",
    },
    mr: {
      title: "बाउन्सर आणि बॉडीगार्ड",
      shortDesc:
        "VIP सुरक्षा, कॉर्पोरेट संचालकांसाठी क्लोज प्रोटेक्शन बॉडीगार्ड आणि इव्हेंट्ससाठी सुसज्ज प्रोफेशनल बाउन्सर्स.",
    },
    hi: {
      title: "बाउंसर और बॉडीगार्ड",
      shortDesc:
        "VIP सुरक्षा, कॉर्पोरेट निदेशकों के लिए क्लोज़ प्रोटेक्शन बॉडीगार्ड और इवेंट्स के लिए प्रशिक्षित पेशेवर बाउंसर।",
    },
    kn: {
      title: "ಬೌನ್ಸರ್ ಮತ್ತು ಬಾಡಿಗಾರ್ಡ್",
      shortDesc:
        "VIP ರಕ್ಷಣೆ, ಕಾರ್ಪೊರೇಟ್ ನಿರ್ದೇಶಕರಿಗೆ ಕ್ಲೋಸ್ ಪ್ರೊಟೆಕ್ಷನ್ ಬಾಡಿಗಾರ್ಡ್ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ವೃತ್ತಿಪರ ಬೌನ್ಸರ್‌ಗಳು.",
    },
  },
  "escort-guard": {
    en: {
      title: "Escort Guard",
      shortDesc:
        "Dedicated transit & late-night employee/material escort guards ensuring safe movement across highways and industrial corridors.",
    },
    mr: {
      title: "एस्कॉर्ट गार्ड",
      shortDesc:
        "रात्रीच्या शिफ्टमधील कर्मचारी प्रवास, महत्त्वाचा माल आणि रोख रकमेच्या सुरक्षित वाहतुकीसाठी प्रशिक्षित एस्कॉर्ट गार्ड.",
    },
    hi: {
      title: "एस्कॉर्ट गार्ड",
      shortDesc:
        "रात्रि शिफ्ट के कर्मचारियों, मूल्यवान माल और नकदी की सुरक्षित आवाजाही के लिए समर्पित एस्कॉर्ट गार्ड।",
    },
    kn: {
      title: "ಎಸ್ಕಾರ್ಟ್ ಗಾರ್ಡ್",
      shortDesc:
        "ರಾತ್ರಿ ಪಾಳಿಯ ಉದ್ಯೋಗಿಗಳ ಸುರಕ್ಷಿತ ಪ್ರಯಾಣ ಮತ್ತು ಮೌಲ್ಯಯುತ ಸರಕು ಸಾಗಣೆಗೆ ತರಬೇತಿ ಪಡೆದ ಎಸ್ಕಾರ್ಟ್ ಗಾರ್ಡ್‌ಗಳು.",
    },
  },
  "female-security-guard": {
    en: {
      title: "Lady Security Guard",
      shortDesc:
        "Courteous, alert, and trained female security guards for frisking, reception desk security, girls' hostels, hospitals, and retail.",
    },
    mr: {
      title: "लेडी सिक्युरिटी गार्ड",
      shortDesc:
        "हॉस्पिटल्स, मुलींची वसतिगृहे, शाळा, मॉल्स व रिसेप्शन तपासणीसाठी विनम्र व सतर्क महिला सुरक्षा रक्षक.",
    },
    hi: {
      title: "लेडी सिक्योरिटी गार्ड",
      shortDesc:
        "अस्पतालों, गर्ल्स हॉस्टल, स्कूलों, मॉल और रिसेप्शन जांच के लिए विनम्र एवं सतर्क महिला सुरक्षा गार्ड।",
    },
    kn: {
      title: "ಲೇಡಿ ಸೆಕ್ಯುರಿಟಿ ಗಾರ್ಡ್",
      shortDesc:
        "ಆಸ್ಪತ್ರೆಗಳು, ಬಾಲಕಿಯರ ಹಾಸ್ಟೆಲ್, ಶಾಲೆಗಳು, ಮಾಲ್ ಮತ್ತು ರಿಸೆಪ್ಷನ್ ತಪಾಸಣೆಗೆ ಸೌಜನ್ಯಶೀಲ ಮಹಿಳಾ ಭದ್ರತಾ ಸಿಬ್ಬಂದಿ.",
    },
  },
  "security-officer-supervisor": {
    en: {
      title: "Security Officer & Supervisor",
      shortDesc:
        "Experienced site commanders overseeing shift handovers, guard turnout, incident reporting, and client liaison.",
    },
    mr: {
      title: "सिक्युरिटी ऑफिसर व सुपरवायझर",
      shortDesc:
        "साईटवरील शिफ्ट नियोजन, गार्ड हजेरी, मटेरियल ऑडिट आणि क्लायंट समन्वयासाठी अनुभवी सिक्युरिटी ऑफिसर व सुपरवायझर.",
    },
    hi: {
      title: "सिक्योरिटी ऑफिसर व सुपरवाइज़र",
      shortDesc:
        "साइट पर शिफ्ट प्रबंधन, गार्ड उपस्थिति, मटेरियल ऑडिट और क्लाइंट समन्वय के लिए अनुभवी अधिकारी व सुपरवाइज़र।",
    },
    kn: {
      title: "ಸೆಕ್ಯುರಿಟಿ ಆಫೀಸರ್ ಮತ್ತು ಸೂಪರ್‌ವೈಸರ್",
      shortDesc:
        "ಸೈಟ್‌ನಲ್ಲಿ ಶಿಫ್ಟ್ ನಿರ್ವಹಣೆ, ಗಾರ್ಡ್ ಹಾಜರಾತಿ, ಮೆಟೀರಿಯಲ್ ಆಡಿಟ್ ಮತ್ತು ಗ್ರಾಹಕರ ಸಮನ್ವಯಕ್ಕಾಗಿ ಅನುಭವಿ ಅಧಿಕಾರಿಗಳು.",
    },
  },
  "event-security": {
    en: {
      title: "Event Security",
      shortDesc:
        "End-to-end crowd flow, VIP enclosure protection, parking coordination, and access scanning for exhibitions and mega events.",
    },
    mr: {
      title: "इव्हेंट सिक्युरिटी",
      shortDesc:
        "प्रदर्शने, दीक्षांत समारंभ, कॉर्पोरेट मेळावे व मोठ्या कार्यक्रमांसाठी गर्दी व्यवस्थापन, VIP सुरक्षा आणि पार्किंग नियंत्रण.",
    },
    hi: {
      title: "इवेंट सिक्योरिटी",
      shortDesc:
        "प्रदर्शनियों, दीक्षांत समारोहों, कॉर्पोरेट आयोजनों और बड़े कार्यक्रमों के लिए भीड़ प्रबंधन व VIP सुरक्षा।",
    },
    kn: {
      title: "ಇವೆಂಟ್ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ಪ್ರದರ್ಶನಗಳು, ಘಟಿಕೋತ್ಸವ, ಕಾರ್ಪೊರೇಟ್ ಸಭೆಗಳು ಮತ್ತು ಬೃಹತ್ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಜನಸಂದಣಿ ಮತ್ತು VIP ಭದ್ರತಾ ನಿರ್ವಹಣೆ.",
    },
  },
  "office-security": {
    en: {
      title: "Office Security",
      shortDesc:
        "Smartly dressed front-desk security & access-card monitoring tailored for corporate offices, IT parks, and business hubs.",
    },
    mr: {
      title: "ऑफिस सिक्युरिटी",
      shortDesc:
        "कॉर्पोरेट ऑफिसेस, आयटी पार्क्स व व्यावसायिक संकुलांसाठी फ्रंट-डेस्क सुरक्षा, व्हिजिटर पास आणि ॲक्सेस नियंत्रण.",
    },
    hi: {
      title: "ऑफिस सिक्योरिटी",
      shortDesc:
        "कॉर्पोरेट कार्यालयों, आईटी पार्क और व्यावसायिक परिसरों के लिए फ्रंट-डेस्क सुरक्षा और विज़िटर पास नियंत्रण।",
    },
    kn: {
      title: "ಆಫೀಸ್ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ಕಾರ್ಪೊರೇಟ್ ಕಚೇರಿಗಳು, ಐಟಿ ಪಾರ್ಕ್‌ಗಳು ಮತ್ತು ವ್ಯಾಪಾರ ಕೇಂದ್ರಗಳಿಗೆ ಫ್ರಂಟ್-ಡೆಸ್ಕ್ ಭದ್ರತೆ ಮತ್ತು ಸಂದರ್ಶಕರ ಪಾಸ್ ನಿಯಂತ್ರಣ.",
    },
  },
  "building-security": {
    en: {
      title: "Building & Society Security",
      shortDesc:
        "24x7 gate verification, intercom/MyGate coordination, delivery tracking, and night patrolling for residential towers & complexes.",
    },
    mr: {
      title: "बिल्डिंग व सोसायटी सिक्युरिटी",
      shortDesc:
        "हाऊसिंग सोसायट्या व व्यावसायिक इमारतींसाठी २४x७ गेट तपासणी, डिलिव्हरी नोंद, इंटरकॉम समन्वय आणि रात्र गस्त.",
    },
    hi: {
      title: "बिल्डिंग व सोसायटी सिक्योरिटी",
      shortDesc:
        "हाउसिंग सोसायटी और कमर्शियल बिल्डिंग के लिए 24x7 गेट जांच, डिलीवरी ट्रैकिंग और रात्रि गश्त।",
    },
    kn: {
      title: "ಬಿಲ್ಡಿಂಗ್ ಮತ್ತು ಸೊಸೈಟಿ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ವಸತಿ ಸಮುಚ್ಚಯಗಳು ಮತ್ತು ಕಟ್ಟಡಗಳಿಗೆ 24x7 ಗೇಟ್ ತಪಾಸಣೆ, ಡೆಲಿವರಿ ಟ್ರ್ಯಾಕಿಂಗ್, ಇಂಟರ್‌ಕಾಮ್ ಮತ್ತು ರಾತ್ರಿ ಗಸ್ತು.",
    },
  },
  "bank-security": {
    en: {
      title: "Bank & Finance Security",
      shortDesc:
        "Trusted armed & unarmed guards protecting co-operative banks, NBFCs, gold-loan branches, and ATM lobbies across Maharashtra.",
    },
    mr: {
      title: "बँक व फायनान्स सिक्युरिटी",
      shortDesc:
        "सहकारी बँका, राष्ट्रीयकृत बँका, गोल्ड लोन शाखा आणि एटीएम केंद्रांसाठी विश्वसनीय शस्त्रधारी व निशस्त्र सुरक्षा रक्षक.",
    },
    hi: {
      title: "बैंक व फाइनेंस सिक्योरिटी",
      shortDesc:
        "सहकारी बैंकों, NBFCs, गोल्ड-लोन शाखाओं और ATM केंद्रों की सुरक्षा के लिए विश्वसनीय सशस्त्र एवं निशस्त्र गार्ड।",
    },
    kn: {
      title: "ಬ್ಯಾಂಕ್ ಮತ್ತು ಫೈನಾನ್ಸ್ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ಸಹಕಾರಿ ಬ್ಯಾಂಕ್‌ಗಳು, NBFC, ಗೋಲ್ಡ್-ಲೋನ್ ಶಾಖೆಗಳು ಮತ್ತು ATM ಕೇಂದ್ರಗಳಿಗೆ ನಂಬಿಕಸ್ತ ಶಸ್ತ್ರಸಜ್ಜಿತ ಹಾಗೂ ನಿಶಸ್ತ್ರ ಗಾರ್ಡ್‌ಗಳು.",
    },
  },
  "industrial-security": {
    en: {
      title: "Industrial & Factory Security",
      shortDesc:
        "Specialized MIDC plant protection covering material gate control, weighbridge verification, labour frisking, and fire watch.",
    },
    mr: {
      title: "इंडस्ट्रियल व फॅक्टरी सिक्युरिटी",
      shortDesc:
        "MIDC कारखाने, फाउंड्री, टेक्सटाईल मिल्स व साखर कारखान्यांसाठी गेट चलन तपासणी, वजनकाटा पडताळणी व २४ तास पहारा.",
    },
    hi: {
      title: "इंडस्ट्रियल व फैक्ट्री सिक्योरिटी",
      shortDesc:
        "MIDC फैक्ट्रियों, फाउंड्री, टेक्सटाइल मिल और शुगर प्लांट के लिए गेट चालान जांच, धर्मकांटा निगरानी व 24x7 सुरक्षा।",
    },
    kn: {
      title: "ಇಂಡಸ್ಟ್ರಿಯಲ್ ಮತ್ತು ಫ್ಯಾಕ್ಟರಿ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "MIDC ಕಾರ್ಖಾನೆಗಳು, ಫೌಂಡ್ರಿ, ಟೆಕ್ಸ್‌ಟೈಲ್ ಮತ್ತು ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆಗಳಿಗೆ ಗೇಟ್ ಚಲನ್ ತಪಾಸಣೆ, ವೇಬ್ರಿಡ್ಜ್ ಹಾಗೂ 24x7 ಭದ್ರತೆ.",
    },
  },
  "retail-security": {
    en: {
      title: "Retail & Showroom Security",
      shortDesc:
        "Shrinkage prevention, billing-counter vigilance, and courteous customer assistance for malls, jewellery, and auto showrooms.",
    },
    mr: {
      title: "रिटेल व शोरूम सिक्युरिटी",
      shortDesc:
        "ज्वेलरी शोरूम्स, ऑटोमोबाईल डीलरशिप, मॉल्स आणि सुपरमार्केटसाठी चोरी प्रतिबंधक तपासणी व विनम्र ग्राहक सेवा.",
    },
    hi: {
      title: "रिटेल व शोरूम सिक्योरिटी",
      shortDesc:
        "ज्वेलरी शोरूम, ऑटो डीलरशिप, मॉल और सुपरमार्केट के लिए चोरी रोकथाम निगरानी और विनम्र ग्राहक सहायता।",
    },
    kn: {
      title: "ರಿಟೇಲ್ ಮತ್ತು ಶೋರೂಂ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ಆಭರಣ ಮಳಿಗೆಗಳು, ಆಟೋಮೊಬೈಲ್ ಶೋರೂಂ, ಮಾಲ್ ಮತ್ತು ಸೂಪರ್‌ಮಾರ್ಕೆಟ್‌ಗಳಿಗೆ ನಷ್ಟ ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ಸೌಜನ್ಯಯುತ ಭದ್ರತೆ.",
    },
  },
  "hospital-security": {
    en: {
      title: "Hospital & Healthcare Security",
      shortDesc:
        "Compassionate yet firm crowd management for OPDs, ICUs, emergency wards, and parking zones across multi-specialty hospitals.",
    },
    mr: {
      title: "हॉस्पिटल व हेल्थकेअर सिक्युरिटी",
      shortDesc:
        "मल्टी-स्पेशालिटी हॉस्पिटल्समध्ये OPD गर्दी नियंत्रण, ICU/OT प्रवेश नियम, अ‍ॅम्ब्युलन्स मार्ग आणि २४x७ रुग्णालय सुरक्षा.",
    },
    hi: {
      title: "हॉस्पिटल व हेल्थकेयर सिक्योरिटी",
      shortDesc:
        "मल्टी-स्पेशलिटी अस्पतालों में OPD भीड़ प्रबंधन, ICU/OT प्रवेश नियंत्रण, एम्बुलेंस मार्ग और 24x7 सुरक्षा।",
    },
    kn: {
      title: "ಹಾಸ್ಪಿಟಲ್ ಮತ್ತು ಹೆಲ್ತ್‌ಕೇರ್ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ಮಲ್ಟಿ-ಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ OPD ಜನಸಂದಣಿ ನಿಯಂತ್ರಣ, ICU/OT ಪ್ರವೇಶ ಪಾಸ್ ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಪಾರ್ಕಿಂಗ್ ಭದ್ರತೆ.",
    },
  },
  "property-security": {
    en: {
      title: "Property & Warehouse Security",
      shortDesc:
        "24x7 anti-encroachment guarding and cold-storage / warehouse inventory protection for open plots, godowns, and estates.",
    },
    mr: {
      title: "प्रॉपर्टी व वेअरहाऊस सिक्युरिटी",
      shortDesc:
        "गोदामे, कोल्ड स्टोरेज, मोकळे भूखंड व बांधकाम साईट्सचे अतिक्रमण आणि चोरीपासून २४ तास अखंड संरक्षण.",
    },
    hi: {
      title: "प्रॉपर्टी व वेयरहाउस सिक्योरिटी",
      shortDesc:
        "गोदामों, कोल्ड स्टोरेज, खुले भूखंडों और निर्माण स्थलों की अतिक्रमण व चोरी से 24x7 सुरक्षित निगरानी।",
    },
    kn: {
      title: "ಪ್ರಾಪರ್ಟಿ ಮತ್ತು ವೇರ್‌ಹೌಸ್ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ಗೋದಾಮುಗಳು, ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್, ಖಾಲಿ ನಿವೇಶನ ಮತ್ತು ನಿರ್ಮಾಣ ಸ್ಥಳಗಳ 24x7 ಒತ್ತುವರಿ ತಡೆ ಹಾಗೂ ದಾಸ್ತಾನು ರಕ್ಷಣೆ.",
    },
  },
  "school-security": {
    en: {
      title: "School & University Security",
      shortDesc:
        "Child-safe gate verification, school-bus boarding supervision, and hostel protection for schools, colleges, and universities.",
    },
    mr: {
      title: "स्कूल व युनिव्हर्सिटी सिक्युरिटी",
      shortDesc:
        "शाळा, महाविद्यालये व विद्यापीठांसाठी विद्यार्थी सुरक्षा, स्कूल बस निरीक्षण, पालक ओळख तपासणी आणि वसतिगृह सुरक्षा.",
    },
    hi: {
      title: "स्कूल व यूनिवर्सिटी सिक्योरिटी",
      shortDesc:
        "स्कूलों, कॉलेजों और विश्वविद्यालयों के लिए छात्र सुरक्षा, स्कूल बस निगरानी, प्रवेश जांच और हॉस्टल सुरक्षा।",
    },
    kn: {
      title: "ಸ್ಕೂಲ್ ಮತ್ತು ಯೂನಿವರ್ಸಿಟಿ ಸೆಕ್ಯುರಿಟಿ",
      shortDesc:
        "ಶಾಲೆಗಳು, ಕಾಲೇಜುಗಳು ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿಗಳ ಸುರಕ್ಷತೆ, ಶಾಲಾ ಬಸ್ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ಭದ್ರತೆ.",
    },
  },
  "housekeeping-service": {
    en: {
      title: "Housekeeping Services",
      shortDesc:
        "Trained Housekeeping Supervisors, Boys & Ladies delivering spotless sanitization, floor care, and industrial hygiene.",
    },
    mr: {
      title: "हाऊसकीपिंग सेवा",
      shortDesc:
        "प्रशिक्षित हाऊसकीपिंग सुपरवायझर, बॉईज आणि लेडीज द्वारे ऑफिस, हॉस्पिटल व कारखान्यांची दररोज स्वच्छता आणि सॅनिटायझेशन.",
    },
    hi: {
      title: "हाउसकीपिंग सेवाएँ",
      shortDesc:
        "प्रशिक्षित हाउसकीपिंग सुपरवाइज़र, बॉयज़ और लेडीज़ द्वारा ऑफिस, अस्पताल व फैक्ट्री की दैनिक स्वच्छता और सैनिटाइजेशन।",
    },
    kn: {
      title: "ಹೌಸ್‌ಕೀಪಿಂಗ್ ಸೇವೆಗಳು",
      shortDesc:
        "ತರಬೇತಿ ಪಡೆದ ಹೌಸ್‌ಕೀಪಿಂಗ್ ಸೂಪರ್‌ವೈಸರ್, ಬಾಯ್ಸ್ ಮತ್ತು ಲೇಡೀಸ್ ಮೂಲಕ ಕಚೇರಿ, ಆಸ್ಪತ್ರೆ ಮತ್ತು ಕಾರ್ಖಾನೆಗಳ ದೈನಂದಿನ ಸ್ವಚ್ಛತೆ.",
    },
  },
  "office-boy": {
    en: {
      title: "Office Boy",
      shortDesc:
        "Verified, courteous office runners for inter-desk document movement, bank errands, conference setup, and daily office support.",
    },
    mr: {
      title: "ऑफिस बॉय",
      shortDesc:
        "फायलींचे वितरण, बँक कामे, मीटिंग रूम व्यवस्था व दैनंदिन कार्यालयीन मदतीसाठी विश्वासू व गणवेशधारी ऑफिस बॉय.",
    },
    hi: {
      title: "ऑफिस बॉय",
      shortDesc:
        "फाइलों के वितरण, बैंक कार्यों, मीटिंग रूम तैयारी और दैनिक कार्यालय सहयोग के लिए सत्यापित ऑफिस बॉय।",
    },
    kn: {
      title: "ಆಫೀಸ್ ಬಾಯ್",
      shortDesc:
        "ಕಡತಗಳ ವಿತರಣೆ, ಬ್ಯಾಂಕ್ ಕೆಲಸಗಳು, ಮೀಟಿಂಗ್ ರೂಂ ಸಿದ್ಧತೆ ಮತ್ತು ದೈನಂದಿನ ಕಚೇರಿ ಸಹಾಯಕ್ಕಾಗಿ ನಂಬಿಕಸ್ತ ಆಫೀಸ್ ಬಾಯ್‌ಗಳು.",
    },
  },
  "pantry-boy": {
    en: {
      title: "Pantry & Support Staff",
      shortDesc:
        "Hygienic, polite pantry staff trained in executive beverage service, canteen upkeep, and boardroom hospitality.",
    },
    mr: {
      title: "पँट्री व सपोर्ट स्टाफ",
      shortDesc:
        "स्वच्छता पाळणारा व विनम्र पँट्री स्टाफ — चहा/कॉफी सेवा, बोर्डरूम आदरातिथ्य आणि कॅन्टीन देखभालीसाठी प्रशिक्षित.",
    },
    hi: {
      title: "पैंट्री व सपोर्ट स्टाफ",
      shortDesc:
        "स्वच्छ और विनम्र पैंट्री स्टाफ — चाय/कॉफी सेवा, बोर्डरूम आतिथ्य और कैंटीन रखरखाव के लिए प्रशिक्षित।",
    },
    kn: {
      title: "ಪ್ಯಾಂಟ್ರಿ ಮತ್ತು ಸಪೋರ್ಟ್ ಸ್ಟಾಫ್",
      shortDesc:
        "ಸ್ವಚ್ಛತೆ ಕಾಪಾಡುವ ಹಾಗೂ ಸೌಜನ್ಯಯುತ ಪ್ಯಾಂಟ್ರಿ ಸಿಬ್ಬಂದಿ — ಚಹಾ/ಕಾಫಿ ಸೇವೆ, ಬೋರ್ಡ್‌ರೂಂ ಆತಿಥ್ಯ ಮತ್ತು ಕ್ಯಾಂಟೀನ್ ನಿರ್ವಹಣೆ.",
    },
  },
  "skilled-unskilled-labour": {
    en: {
      title: "Skilled & Unskilled Labour",
      shortDesc:
        "Compliant contract workforce for manufacturing assembly lines, packaging, loading, cold storage, and plant helpers.",
    },
    mr: {
      title: "स्किल्ड व अनस्किल्ड लेबर",
      shortDesc:
        "कारखान्यांमधील प्रॉडक्शन लाईन, पॅकेजिंग, लोडिंग व कोल्ड स्टोरेजसाठी PF, ESIC व कॉन्ट्रॅक्ट लेबर कायद्यानुसार कामगार पुरवठा.",
    },
    hi: {
      title: "स्किल्ड व अनस्किल्ड लेबर",
      shortDesc:
        "फैक्ट्री प्रोडक्शन लाइन, पैकेजिंग, लोडिंग और कोल्ड स्टोरेज के लिए PF, ESIC व कॉन्ट्रैक्ट लेबर अनुपालन सहित श्रमिक आपूर्ति।",
    },
    kn: {
      title: "ಸ್ಕಿಲ್ಡ್ ಮತ್ತು ಅನ್‌ಸ್ಕಿಲ್ಡ್ ಲೇಬರ್",
      shortDesc:
        "ಕಾರ್ಖಾನೆ ಪ್ರೊಡಕ್ಷನ್ ಲೈನ್, ಪ್ಯಾಕೇಜಿಂಗ್, ಲೋಡಿಂಗ್ ಮತ್ತು ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್‌ಗೆ PF, ESIC ಸಹಿತ ಕಾಂಟ್ರ್ಯಾಕ್ಟ್ ಕಾರ್ಮಿಕರ ಪೂರೈಕೆ.",
    },
  },
  "front-back-office-manpower": {
    en: {
      title: "Front & Back Office Manpower",
      shortDesc:
        "Trained receptionists, data-entry operators, dispatch clerks, and admin coordinators ready to plug into your operations.",
    },
    mr: {
      title: "फ्रंट व बॅक ऑफिस मॅनपावर",
      shortDesc:
        "रिसेप्शनिस्ट, डेटा-एंट्री ऑपरेटर, डिस्पॅच क्लर्क आणि ऑफिस कोऑर्डिनेटरसाठी प्रशिक्षित व संगणक-साक्षर कर्मचारी.",
    },
    hi: {
      title: "फ्रंट व बैक ऑफिस मैनपावर",
      shortDesc:
        "रिसेप्शनिस्ट, डेटा-एंट्री ऑपरेटर, डिस्पैच क्लर्क और एडमिन समन्वय के लिए प्रशिक्षित व कंप्यूटर-साक्षर स्टाफ।",
    },
    kn: {
      title: "ಫ್ರಂಟ್ ಮತ್ತು ಬ್ಯಾಕ್ ಆಫೀಸ್ ಮ್ಯಾನ್‌ಪವರ್",
      shortDesc:
        "ರಿಸೆಪ್ಷನಿಸ್ಟ್, ಡೇಟಾ-ಎಂಟ್ರಿ ಆಪರೇಟರ್, ಡಿಸ್ಪ್ಯಾಚ್ ಕ್ಲರ್ಕ್ ಮತ್ತು ಆಡಳಿತ ಸಹಾಯಕ್ಕಾಗಿ ಕಂಪ್ಯೂಟರ್ ಪರಿಣಿತ ಸಿಬ್ಬಂದಿ.",
    },
  },
  "temp-event-staff": {
    en: {
      title: "Temp & Event Staff",
      shortDesc:
        "On-demand temporary marshals, ushers, registration volunteers, and seasonal workforce for exhibitions, drives, and peak demand.",
    },
    mr: {
      title: "टेम्प व इव्हेंट स्टाफ",
      shortDesc:
        "प्रदर्शने, सणासुदीचा काळ, प्रवेश प्रक्रिया किंवा तात्कालिक प्रोजेक्ट्ससाठी तात्पुरता व इव्हेंट सपोर्ट स्टाफ.",
    },
    hi: {
      title: "टेम्प व इवेंट स्टाफ",
      shortDesc:
        "प्रदर्शनियों, त्योहारी सीजन, एडमिशन ड्राइव और अस्थायी प्रोजेक्ट्स के लिए त्वरित अस्थायी व इवेंट सपोर्ट स्टाफ।",
    },
    kn: {
      title: "ಟೆಂಪ್ ಮತ್ತು ಇವೆಂಟ್ ಸ್ಟಾಫ್",
      shortDesc:
        "ಪ್ರದರ್ಶನಗಳು, ಹಬ್ಬದ ಸೀಸನ್, ಪ್ರವೇಶಾತಿ ಮತ್ತು ತಾತ್ಕಾಲಿಕ ಅಗತ್ಯಗಳಿಗೆ ತ್ವರಿತ ಟೆಂಪರರಿ ಹಾಗೂ ಇವೆಂಟ್ ಸಿಬ್ಬಂದಿ ಪೂರೈಕೆ.",
    },
  },
};

export function getLocalizedService(slug: string, lang: Lang, fallbackTitle: string, fallbackDesc: string) {
  return SERVICE_TRANSLATIONS[slug]?.[lang] || { title: fallbackTitle, shortDesc: fallbackDesc };
}
