import type { Lang } from "./company";

export const INNER_COPY: Record<
  Lang,
  {
    about: {
      bannerTitle: string;
      bannerSub: string;
      tabs: { about: string; mission: string; whatsnew: string; compliance: string };
      heading: string;
      p1: string;
      p2: string;
      p3: string;
      btnClients: string;
      btnBrochure: string;
      missionTitle: string;
      missionText: string;
      visionTitle: string;
      visionText: string;
      milestonesTitle: string;
      complianceTitle: string;
      complianceSub: string;
      tenderReady: string;
      requestCopy: string;
    };
    operation: {
      bannerTitle: string;
      bannerSub: string;
      heading: string;
      pillars: Array<{ title: string; desc: string }>;
      ctaTitle: string;
      ctaDesc: string;
      ctaBtn: string;
    };
    training: {
      bannerTitle: string;
      bannerSub: string;
      heading: string;
      intro: string;
      badge1: string;
      badge2: string;
      modules: Array<{ title: string; points: string[] }>;
      ctaBtn: string;
    };
    whyUs: {
      bannerTitle: string;
      bannerSub: string;
      heading: string;
      billingTitle: string;
      billingPoints: string[];
      ctaBtn: string;
    };
    clients: {
      bannerTitle: string;
      bannerSub: string;
      searchPlaceholder: string;
      allSectors: string;
      allLocations: string;
      showingPrefix: string;
      ofText: string;
      verifiedSuffix: string;
      resetBtn: string;
      reviewsHeading: string;
    };
    career: {
      bannerTitle: string;
      bannerSub: string;
      heading: string;
      intro: string;
      docsHeading: string;
      docs: string[];
      formHeading: string;
      namePh: string;
      phonePh: string;
      submitBtn: string;
      waBtn: string;
      doneTitle: string;
      doneDesc: string;
    };
    faq: {
      bannerTitle: string;
      bannerSub: string;
      items: Array<{ q: string; a: string }>;
    };
    contact: {
      bannerTitle: string;
      bannerSub: string;
      hqTitle: string;
      branchesTitle: string;
      fraudTitle: string;
      fraudText: string;
      chatWa: string;
      callNow: string;
    };
    securityPage: {
      bannerTitle: string;
      bannerSub: string;
      group1Title: string;
      group2Title: string;
    };
    facilityPage: {
      bannerTitle: string;
      bannerSub: string;
    };
    manpowerPage: {
      bannerTitle: string;
      bannerSub: string;
    };
  }
> = {
  en: {
    about: {
      bannerTitle: "About Spearhead Security Service",
      bannerSub: "Vigilance • Discipline • Trust Since 2014 — Protecting 190+ Industrial & Institutional Clients.",
      tabs: { about: "About Spearhead", mission: "Mission & Vision", whatsnew: "Operational Milestones", compliance: "Certificates & Compliance" },
      heading: "Over 12 Years of Disciplined Guarding Excellence",
      p1: "Established in 2014 and headquartered in Jaysingpur (Dist. Kolhapur), Spearhead Security Service is a professionally managed, PASARA Act 2007 licensed security, facility management, and manpower organization serving Government, Semi-Government, and Private enterprises.",
      p2: "With active operations across Kolhapur, Sangli, Pune, Mumbai, Goa, and Belagavi, we deploy 2000+ trained personnel — including Ex-Servicemen Officers, Licensed Armed Guards, Civilian Guards, Lady Guards, Bouncers, Housekeeping Teams, and Industrial Contract Labour.",
      p3: "Our growth to 190+ active clients stems from strict background verification, surprise night checks, zero-gap shift relievers, and 100% timely statutory PF, ESIC & GST compliance.",
      btnClients: "View 190+ Clients",
      btnBrochure: "Download Company Profile",
      missionTitle: "Our Mission",
      missionText: "To deliver proactive, customized, and legally compliant security and facility management solutions that protect human life, industrial assets, and corporate reputation — 24 hours a day, 365 days a year.",
      visionTitle: "Our Vision",
      visionText: "To be Western & Southern India's most trusted single-window security and manpower partner, setting the benchmark for guard welfare, training discipline, and client retention.",
      milestonesTitle: "Growth Milestones (2014 – 2026)",
      complianceTitle: "Statutory Licences & Registrations",
      complianceSub: "100% audit-ready compliance protecting principal employers against statutory liabilities.",
      tenderReady: "Government & Corporate Tender Ready: Complete EPFO, ESIC, Contract Labour, and GST challan documentation is furnished with every monthly invoice.",
      requestCopy: "Request Compliance Copy",
    },
    operation: {
      bannerTitle: "Security Operations & Command",
      bannerSub: "Structured site audits, 24x7 surprise night patrolling, and zero-gap shift supervision.",
      heading: "6-Pillar Spearhead Operational Framework",
      pillars: [
        { title: "1. Pre-Deployment Security Survey", desc: "Before placing a single guard, our Operations Officer audits perimeter blind spots, gate traffic, shift overlap needs, and emergency exits." },
        { title: "2. 24x7 Surprise Night Patrolling", desc: "Field Officers conduct unannounced late-night site inspections across Kagal, Shiroli, Sangli, Ichalkaranji, Pune, Mumbai, Goa & Belagavi." },
        { title: "3. Zero-Gap Reliever Pool", desc: "A standby reserve team ensures zero unmanned posts even during sudden leave, festivals, or peak production shifts." },
        { title: "4. Material & Weighbridge Control", desc: "Strict verification of inward/outward challans, scrap dispatch, and contractor workforce entries to stop inventory pilferage." },
        { title: "5. 48-Hour Escalation Resolution", desc: "Direct escalation channel to Head Office Operations ensures any guard replacement or protocol upgrade happens within 48 hours." },
        { title: "6. Transparent 1st-to-30th/31st MIS", desc: "Clear attendance muster rolls alongside EPFO, ESIC, and GST challans delivered seamlessly with monthly invoices." },
      ],
      ctaTitle: "Schedule a Free Security Risk Assessment at Your Site",
      ctaDesc: "Our Operations Team will visit your factory, hospital, or campus and prepare a tailored guard deployment plan.",
      ctaBtn: "Book Site Survey",
    },
    training: {
      bannerTitle: "Guard Training & Induction",
      bannerSub: "PASARA-aligned induction, fire drills, gate protocols, and continuous on-site refresher sessions.",
      heading: "Trained Before Deployment — Audited On Site",
      intro: "A security guard is only as reliable as their training. At Spearhead Security Service, every recruit undergoes police & Aadhaar verification followed by structured classroom and ground training led by experienced Ex-Servicemen instructors.",
      badge1: "Fire-Hose Practicals",
      badge2: "PASARA Syllabus",
      modules: [
        { title: "Module 1: Physical Turnout & Parade Drill", points: ["Saluting, smart uniform discipline & shift-handover parade", "Physical fitness, endurance & posture alertness", "Radio / walkie-talkie discipline & emergency whistle codes"] },
        { title: "Module 2: Gate Access & Material Auditing", points: ["Visitor ID verification, pass issuance & vehicle inspection", "Inward/outward challan, lorry & weighbridge entry registers", "Workforce frisking & handheld metal-detector screening"] },
        { title: "Module 3: Fire Safety & Emergency Response", points: ["Hands-on fire extinguisher & hydrant hose drill", "First-aid basics, ambulance coordination & crowd evacuation", "Night-patrol vigilance & power/hazard reporting"] },
        { title: "Module 4: Soft Skills & Sector Specialization", points: ["Polite visitor & patient handling for Hospitals & Corporate Offices", "Child-safety & hostel protocols for Schools & Universities", "POSH sensitivity & anti-pilferage observation skills"] },
      ],
      ctaBtn: "Apply for Guard Training & Recruitment",
    },
    whyUs: {
      bannerTitle: "Why Choose Spearhead Security Service?",
      bannerSub: "12+ Years • 190+ Clients • 2000+ Personnel • 100% Statutory Compliance.",
      heading: "11 Reasons Leading Enterprises Trust Spearhead Security Service",
      billingTitle: "Our Standard Billing & Contract Terms",
      billingPoints: [
        "Flexible 08 Hours & 12 Hours per-head monthly shift plans (26/30 days).",
        "Clear billing cycle: 1st to 30th/31st of every month.",
        "Standard GST as per Govt. norms with full input tax credit.",
        "Available across Security Officer, Supervisor, Guard, Lady Guard, HK Supervisor, HK Boy & HK Lady.",
      ],
      ctaBtn: "Request Customized Quotation",
    },
    clients: {
      bannerTitle: "Our Esteemed Clients (190+)",
      bannerSub: "Trusted by leading industrial plants, foundries, textile mills, hospitals, banks, and universities.",
      searchPlaceholder: "Search client name or MIDC / city (e.g. Kirloskar, Kagal, Hospital)...",
      allSectors: "All Sectors (Industrial, Hospital, Education...)",
      allLocations: "All Locations",
      showingPrefix: "Showing",
      ofText: "of",
      verifiedSuffix: "verified client installations",
      resetBtn: "Reset Filters",
      reviewsHeading: "Client Appreciation & Feedback (Representative Samples)",
    },
    career: {
      bannerTitle: "Careers at Spearhead Security Service",
      bannerSub: "Join 2000+ disciplined guards, ex-servicemen, supervisors, and facility staff with PF & ESIC benefits.",
      heading: "Build a Respectable Security Career",
      intro: "We value discipline, punctuality, and integrity. Every Spearhead Security Service team member receives statutory Provident Fund (EPFO), ESIC medical coverage, proper uniform kit, and on-time bank salary transfers.",
      docsHeading: "Documents Required at Joining:",
      docs: ["Aadhaar Card & PAN / Bank Passbook", "Police Verification / Local Address Proof", "Discharge Book (for Ex-Servicemen) & Arms Licence (if Armed)", "4 Passport Photos & Education Certificate"],
      formHeading: "Apply Online (HR Recruitment Desk)",
      namePh: "Full Name *",
      phonePh: "Mobile / WhatsApp Number *",
      submitBtn: "Submit to HR",
      waBtn: "WhatsApp HR",
      doneTitle: "Application Ready!",
      doneDesc: "Click below to notify our HR Desk directly on WhatsApp for quick interview scheduling.",
    },
    faq: {
      bannerTitle: "Frequently Asked Questions",
      bannerSub: "Clear answers on PASARA licensing, shift pricing, statutory compliance, and rapid deployment.",
      items: [
        { q: "Is Spearhead Security Service PASARA licensed and legally compliant?", a: "Yes. Spearhead Security Service holds valid PASARA Act 2007 Licence No. PSA/L/15/MH/2022/JAN/3/1499 along with Contract Labour, EPFO (PF), ESIC, GST, Shop & Establishment, Professional Tax, and UDYAM registrations." },
        { q: "Which cities and industrial areas do you cover?", a: "Our Head Office is in Jaysingpur (Dist. Kolhapur) with active operations across Kolhapur (Kagal, Shiroli, Gokul Shirgaon, Ichalkaranji), Sangli (Miraj, Kupwad), Pune, Mumbai (including Boisar), Goa, and Belagavi (including Hubballi & Nippani)." },
        { q: "What shift options and billing cycles do you offer?", a: "We offer flexible 08-hour and 12-hour duty shifts (26/30 days) for Security Officers, Supervisors, Security Guards, Lady Guards, HK Supervisors, HK Boys, and HK Ladies. Our standard billing cycle runs from the 1st to the 30th/31st of every month with 15-day payment terms." },
        { q: "Do you provide both Security Guards and Housekeeping / Facility staff?", a: "Yes. Beyond manned guarding and armed security, we supply trained Housekeeping Supervisors, Housekeeping Boys & Ladies, Office Boys, Pantry Staff, and Skilled/Unskilled Industrial Labour." },
        { q: "How do you ensure guards stay alert during night shifts?", a: "Our Field Officers and Area Supervisors conduct unannounced night rounds, physical logbook audits, and real-time supervisor check-ins. Any lapse is addressed immediately with backup relievers." },
        { q: "How quickly can Spearhead Security Service deploy guards?", a: "Following a rapid site assessment, we can deploy regular uniformed guards within 24 to 72 hours, and event bouncers/escort teams on priority notice." },
      ],
    },
    contact: {
      bannerTitle: "Contact Spearhead Security Service",
      bannerSub: "Connect with us across Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi.",
      hqTitle: "Registered Head Office — Jaysingpur (Kolhapur)",
      branchesTitle: "6 Regional Operational Hubs",
      fraudTitle: "Anti-Job-Fraud Notice:",
      fraudText: "Spearhead Security Service conducts recruitment directly through our Jaysingpur Head Office, official Career Page, and verified helpline (+91 95526 66896 / spearhead076@gmail.com). Beware of unauthorized agents.",
      chatWa: "Chat on WhatsApp",
      callNow: "Call",
    },
    securityPage: {
      bannerTitle: "Security Services",
      bannerSub: "Comprehensive PASARA-licensed manned guarding across personnel specializations and industry verticals.",
      group1Title: "Specialized Guarding Forces",
      group2Title: "Industry Sector Security Solutions",
    },
    facilityPage: {
      bannerTitle: "Facility Management Service",
      bannerSub: "Supervised Housekeeping Supervisors, Housekeeping Boys & Ladies, Office Boys, and Pantry Support Staff.",
    },
    manpowerPage: {
      bannerTitle: "Manpower Services",
      bannerSub: "Skilled & Unskilled Labour, Front & Back Office Staffing, and Temporary Event Workforce with full PF/ESIC compliance.",
    },
  },
  mr: {
    about: {
      bannerTitle: "स्पिअरहेड सिक्युरिटी सर्व्हिसबद्दल",
      bannerSub: "सतर्कता • शिस्त • विश्वास (२०१४ पासून) — १९०+ औद्योगिक व संस्थात्मक ग्राहकांचा विश्वास.",
      tabs: { about: "संस्थेबद्दल", mission: "ध्येय व दृष्टी", whatsnew: "वाटचाल व टप्पे", compliance: "कायदेशीर परवाने" },
      heading: "१२+ वर्षांचा शिस्तबद्ध सुरक्षा सेवेचा गौरवशाली अनुभव",
      p1: "२०१४ मध्ये जयसिंगपूर (जि. कोल्हापूर) येथे स्थापन झालेली Spearhead Security Service ही PASARA Act 2007 परवानाधारक सुरक्षा, फॅसिलिटी मॅनेजमेंट आणि औद्योगिक मॅनपावर सेवा पुरवणारी अग्रगण्य संस्था आहे.",
      p2: "कोल्हापूर, सांगली, पुणे, मुंबई, गोवा आणि बेळगाव येथे कार्यरत राहून आम्ही २०००+ प्रशिक्षित कर्मचारी — माजी सैनिक अधिकारी, शस्त्रधारी गार्ड, सिव्हिलियन व लेडी गार्ड्स, बाउन्सर्स, हाऊसकीपिंग व कॉन्ट्रॅक्ट लेबर पुरवतो.",
      p3: "कठोर पोलीस पडताळणी, सरप्राईज नाईट चेकिंग, झिरो-गॅप रिलीव्हर आणि १००% वेळेवर PF, ESIC व GST पूर्तता ही आमच्या १९०+ क्लायंट्सची मुख्य ताकद आहे.",
      btnClients: "१९०+ क्लायंट्स पहा",
      btnBrochure: "कंपनी प्रोफाइल डाउनलोड करा",
      missionTitle: "आमचे ध्येय (Mission)",
      missionText: "३६५ दिवस, २४ तास मानवी जीवन, औद्योगिक मालमत्ता आणि कॉर्पोरेट प्रतिष्ठेचे संरक्षण करणारी कायदेशीर व कस्टमाइज्ड सुरक्षा सेवा देणे.",
      visionTitle: "आमची दृष्टी (Vision)",
      visionText: "पश्चिम व दक्षिण भारतातील सर्वात विश्वासार्ह सिंगल-विंडो सुरक्षा व मॅनपावर भागीदार बनणे.",
      milestonesTitle: "वाटचालीचे महत्त्वाचे टप्पे (२०१४ – २०२६)",
      complianceTitle: "अधिकृत परवाने व शासकीय नोंदण्या",
      complianceSub: "प्रिन्सिपल एम्प्लॉयरला कामगार कायद्याच्या जोखमीपासून १००% संरक्षण.",
      tenderReady: "शासकीय व कॉर्पोरेट निविदा (Tender) साठी पूर्णपणे सज्ज: प्रत्येक मासिक बिलासोबत EPFO, ESIC आणि GST चलन जोडले जाते.",
      requestCopy: "कागदपत्रांची प्रत मागवा",
    },
    operation: {
      bannerTitle: "सुरक्षा ऑपरेशन्स व नियंत्रण",
      bannerSub: "साईट ऑडिट, २४x७ सरप्राईज नाईट पेट्रोलिंग आणि झिरो-गॅप शिफ्ट निरीक्षण.",
      heading: "स्पिअरहेडची ६-स्तरीय कार्यपद्धती",
      pillars: [
        { title: "१. नेमणुकीपूर्वी साईट सर्व्हे", desc: "गार्ड तैनात करण्यापूर्वी आमचे ऑपरेशन्स ऑफिसर परिसराची, गेट वाहतुकीची व धोक्याच्या ठिकाणांची पाहणी करतात." },
        { title: "२. २४x७ सरप्राईज नाईट पेट्रोलिंग", desc: "कागल, शिरोली, सांगली, इचलकरंजी, पुणे, मुंबई, गोवा व बेळगाव येथे रात्री अचानक तपासणी केली जाते." },
        { title: "३. झिरो-गॅप रिलीव्हर बॅकअप", desc: "गार्डच्या अचानक सुट्टीवर तात्काळ पर्यायी गार्ड पाठवण्याची राखीव टीम सज्ज असते." },
        { title: "४. मटेरियल व वजनकाटा नियंत्रण", desc: "इनवर्ड/आउटवर्ड चलन, भंगार निर्गमन व कामगार तपासणीद्वारे चोरीला पूर्ण आळा बसवला जातो." },
        { title: "५. ४८ तासांत तक्रार निवारण", desc: "थेट मुख्य कार्यालयाशी संपर्क असल्याने कोणतीही तक्रार किंवा बदल ४८ तासांत पूर्ण केला जातो." },
        { title: "६. पारदर्शक १ ते ३०/३१ बिलिंग", desc: "अचूक हजेरी पत्रकासोबत PF, ESIC आणि GST चलनांची नियमित पूर्तता." },
      ],
      ctaTitle: "तुमच्या साईटचा मोफत सिक्युरिटी रिस्क सर्व्हे बुक करा",
      ctaDesc: "आमची ऑपरेशन्स टीम तुमच्या कारखान्याला किंवा संस्थेला भेट देऊन अचूक सुरक्षा प्लॅन तयार करेल.",
      ctaBtn: "साईट सर्व्हे बुक करा",
    },
    training: {
      bannerTitle: "गार्ड प्रशिक्षण व इंडक्शन",
      bannerSub: "PASARA नियमांनुसार परेड, अग्निशमन कवायत, गेट शिष्टाचार आणि रिफ्रेशर प्रशिक्षण.",
      heading: "नेमणुकीपूर्वी प्रशिक्षण — साईटवर तपासणी",
      intro: "सुरक्षा रक्षक हा त्याच्या प्रशिक्षणाएवढाच सक्षम असतो. Spearhead Security Service मध्ये प्रत्येक जवानाची पोलीस व आधार पडताळणी झाल्यानंतर अनुभवी माजी सैनिक प्रशिक्षकांमार्फत प्रात्यक्षिक प्रशिक्षण दिले जाते.",
      badge1: "फायर-होझ प्रात्यक्षिक",
      badge2: "PASARA अभ्यासक्रम",
      modules: [
        { title: "मॉड्यूल १: गणवेश व परेड शिस्त", points: ["सलामी, स्वच्छ गणवेश आणि शिफ्ट हस्तांतरण परेड", "शारीरिक तंदुरुस्ती आणि सतर्कता", "वॉकी-टॉकी व आपत्कालीन सिग्नल शिस्त"] },
        { title: "मॉड्यूल २: गेट प्रवेश व मटेरियल ऑडिट", points: ["अभ्यागत ओळखपत्र व वाहन तपासणी", "इनवर्ड/आउटवर्ड चलन व वजनकाटा नोंदवही", "मेटल डिटेक्टर व बॅग तपासणी"] },
        { title: "मॉड्यूल ३: अग्निशमन व प्रथमोपचार", points: ["फायर एक्स्टिंग्विशर व हायड्रंट होझ प्रात्यक्षिक", "प्रथमोपचार, अ‍ॅम्ब्युलन्स समन्वय व गर्दी नियंत्रण", "रात्रपाळी गस्त व धोका ओळखणे"] },
        { title: "मॉड्यूल ४: संवाद कौशल्य व विशेष क्षेत्र", points: ["हॉस्पिटल व ऑफिसमध्ये रुग्ण/पाहुण्यांशी विनम्र वर्तन", "शाळा व वसतिगृहांसाठी विद्यार्थी सुरक्षा नियम", "POSH जाणीव व दक्ष निरीक्षण कौशल्य"] },
      ],
      ctaBtn: "गार्ड भरती व प्रशिक्षणासाठी अर्ज करा",
    },
    whyUs: {
      bannerTitle: "स्पिअरहेड सिक्युरिटी सर्व्हिस का निवडावे?",
      bannerSub: "१२+ वर्षे • १९०+ क्लायंट्स • २०००+ कर्मचारी • १००% कायदेशीर पूर्तता.",
      heading: "आघाडीचे उद्योग Spearhead Security Service वर विश्वास का ठेवतात — ११ कारणे",
      billingTitle: "आमच्या मानक शिफ्ट व बिलिंग अटी",
      billingPoints: [
        "०८ तास आणि १२ तासांचे (२६/३० दिवस) सोयीस्कर मासिक शिफ्ट प्लॅन.",
        "प्रत्येक महिन्याच्या १ ते ३०/३१ तारखेपर्यंत स्पष्ट बिलिंग चक्र.",
        "शासकीय नियमांनुसार GST (संपूर्ण इनपुट टॅक्स क्रेडिटसह).",
        "सिक्युरिटी ऑफिसर, सुपरवायझर, गार्ड, लेडी गार्ड, HK सुपरवायझर, HK बॉय व HK लेडी उपलब्ध.",
      ],
      ctaBtn: "कस्टमाइज्ड कोटेशन मागवा",
    },
    clients: {
      bannerTitle: "आमचे १९०+ प्रतिष्ठित क्लायंट्स",
      bannerSub: "आघाडीचे कारखाने, फाउंड्रीज, टेक्सटाईल मिल्स, हॉस्पिटल्स, बँका व विद्यापीठांचा विश्वास.",
      searchPlaceholder: "क्लायंटचे नाव किंवा शहर शोधा (उदा. Kirloskar, Kagal, Hospital)...",
      allSectors: "सर्व क्षेत्रे (औद्योगिक, हॉस्पिटल, शिक्षण...)",
      allLocations: "सर्व शहरे / ठिकाणे",
      showingPrefix: "दाखवत आहे:",
      ofText: "पैकी",
      verifiedSuffix: "नोंदणीकृत क्लायंट साईट्स",
      resetBtn: "फिल्टर काढा",
      reviewsHeading: "ग्राहकांचे अभिप्राय (प्रातिनिधिक नमुने)",
    },
    career: {
      bannerTitle: "करिअर — स्पिअरहेड सिक्युरिटी सर्व्हिस",
      bannerSub: "PF आणि ESIC लाभांसह २०००+ शिस्तबद्ध सुरक्षा व फॅसिलिटी टीममध्ये सामील व्हा.",
      heading: "सन्मानजनक सुरक्षा करिअर घडवा",
      intro: "आम्ही शिस्त, वेळेचे बंधन आणि प्रामाणिकपणाला महत्त्व देतो. प्रत्येक कर्मचाऱ्यास PF (EPFO), ESIC आरोग्य सुरक्षा, गणवेश आणि वेळेवर बँक खात्यात पगार दिला जातो.",
      docsHeading: "नोकरीसाठी आवश्यक कागदपत्रे:",
      docs: ["आधार कार्ड व पॅन / बँक पासबुक", "पोलीस पडताळणी / स्थानिक रहिवासी पुरावा", "माजी सैनिकांसाठी डिस्चार्ज बुक व शस्त्र परवाना (लागू असल्यास)", "४ पासपोर्ट फोटो व शैक्षणिक प्रमाणपत्र"],
      formHeading: "ऑनलाईन अर्ज करा (HR भरती विभाग)",
      namePh: "पूर्ण नाव *",
      phonePh: "मोबाईल / व्हॉट्सॲप नंबर *",
      submitBtn: "HR कडे पाठवा",
      waBtn: "व्हॉट्सॲप HR",
      doneTitle: "अर्ज तयार आहे!",
      doneDesc: "मुलाखतीची तारीख मिळवण्यासाठी खालील बटणावरून थेट HR टीमला WhatsApp वर माहिती पाठवा.",
    },
    faq: {
      bannerTitle: "नेहमी विचारले जाणारे प्रश्न (FAQ)",
      bannerSub: "PASARA परवाना, शिफ्ट दर, कायदेशीर पूर्तता आणि जलद नेमणुकीबद्दल स्पष्ट माहिती.",
      items: [
        { q: "Spearhead Security Service कडे PASARA परवाना आणि सर्व कायदेशीर नोंदण्या आहेत का?", a: "होय. आमच्याकडे वैध PASARA Act 2007 परवाना (PSA/L/15/MH/2022/JAN/3/1499) तसेच Contract Labour, EPFO (PF), ESIC, GST, Shop & Establishment, Professional Tax आणि UDYAM नोंदणी आहे." },
        { q: "तुमची सेवा कोणत्या शहरांत व औद्योगिक वसाहतींत उपलब्ध आहे?", a: "आमचे मुख्य कार्यालय जयसिंगपूर (जि. कोल्हापूर) येथे असून कोल्हापूर (कागल, शिरोली, गोकुळ शिरगाव, इचलकरंजी), सांगली (मिरज, कुपवाड), पुणे, मुंबई (बोईसरसह), गोवा आणि बेळगाव (हुबळी व निपाणीसह) येथे सेवा कार्यरत आहे." },
        { q: "तुमचे शिफ्टचे तास आणि बिलिंग पद्धत कशी आहे?", a: "आम्ही ०८ तास आणि १२ तासांच्या (२६/३० दिवस) शिफ्टमध्ये सेवा देतो. बिलिंग प्रत्येक महिन्याच्या १ ते ३०/३१ तारखेनुसार असून १५ दिवसांची पेमेंट टर्म असते." },
        { q: "तुम्ही सिक्युरिटी गार्डसोबत हाऊसकीपिंग आणि लेबर स्टाफही देता का?", a: "होय. सुरक्षा रक्षकांसोबतच हाऊसकीपिंग सुपरवायझर, बॉईज, लेडीज, ऑफिस बॉय, पँट्री स्टाफ आणि कुशल/अकुशल कामगारही पुरवले जातात." },
        { q: "रात्रपाळीतील गार्ड्स सतर्क राहतात याची खात्री कशी केली जाते?", a: "आमचे फील्ड ऑफिसर आणि एरिया सुपरवायझर रात्री अचानक भेटी देतात, लॉगबुक तपासतात आणि रिलीव्हर बॅकअप ठेवतात." },
        { q: "नवीन साईटवर गार्ड्स किती दिवसांत उपलब्ध होतात?", a: "साईट सर्व्हे झाल्यानंतर २४ ते ७२ तासांत गणवेशधारी सुरक्षा टीम तैनात केली जाते." },
      ],
    },
    contact: {
      bannerTitle: "संपर्क — स्पिअरहेड सिक्युरिटी सर्व्हिस",
      bannerSub: "कोल्हापूर, सांगली, पुणे, मुंबई, गोवा आणि बेळगाव विभागात संपर्क साधा.",
      hqTitle: "नोंदणीकृत मुख्य कार्यालय — जयसिंगपूर (कोल्हापूर)",
      branchesTitle: "६ प्रादेशिक कार्यालये / शाखा",
      fraudTitle: "नोकरी फसवणूक सावधानता सूचना:",
      fraudText: "Spearhead Security Service ची भरती थेट जयसिंगपूर मुख्य कार्यालय, करिअर पेज किंवा अधिकृत हेल्पलाईन (+91 95526 66896 / spearhead076@gmail.com) द्वारेच होते. अनोळखी एजंटपासून सावध रहा.",
      chatWa: "व्हॉट्सॲपवर बोला",
      callNow: "कॉल करा",
    },
    securityPage: {
      bannerTitle: "सुरक्षा सेवा (Security Services)",
      bannerSub: "PASARA परवानाधारक विविध प्रकारचे सुरक्षा दल आणि प्रत्येक उद्योगासाठी स्वतंत्र सुरक्षा कवच.",
      group1Title: "विशेष सुरक्षा दले",
      group2Title: "उद्योग क्षेत्रनिहाय सुरक्षा सेवा",
    },
    facilityPage: {
      bannerTitle: "फॅसिलिटी मॅनेजमेंट सेवा",
      bannerSub: "प्रशिक्षित हाऊसकीपिंग सुपरवायझर, बॉईज, लेडीज, ऑफिस बॉय आणि पँट्री स्टाफ.",
    },
    manpowerPage: {
      bannerTitle: "मॅनपावर सेवा",
      bannerSub: "PF आणि ESIC पूर्ततेसह कुशल/अकुशल कामगार, ऑफिस व इव्हेंट स्टाफ.",
    },
  },
  hi: {
    about: {
      bannerTitle: "स्पीयरहेड सिक्योरिटी सर्विस के बारे में",
      bannerSub: "सतर्कता • अनुशासन • विश्वास (2014 से) — 190+ औद्योगिक और संस्थागत क्लाइंट्स की सुरक्षा।",
      tabs: { about: "संस्था परिचय", mission: "मिशन व विज़न", whatsnew: "प्रमुख उपलब्धियाँ", compliance: "प्रमाणपत्र व लाइसेंस" },
      heading: "12+ वर्षों का अनुशासित सुरक्षा सेवा अनुभव",
      p1: "2014 में जयसिंगपुर (जिला कोल्हापुर) में स्थापित Spearhead Security Service एक PASARA Act 2007 लाइसेंस प्राप्त सुरक्षा, फैसिलिटी मैनेजमेंट और औद्योगिक मैनपावर कंपनी है जो सरकारी, अर्ध-सरकारी और निजी क्षेत्रों में कार्यरत है।",
      p2: "कोल्हापुर, सांगली, पुणे, मुंबई, गोवा और बेलगावी में सक्रिय संचालन के साथ हम 2000+ प्रशिक्षित कर्मी — भूतपूर्व सैनिक, सशस्त्र गार्ड, सिविलियन व लेडी गार्ड, बाउंसर, हाउसकीपिंग व कॉन्ट्रैक्ट लेबर प्रदान करते हैं।",
      p3: "सख्त पुलिस वेरिफिकेशन, सरप्राइज नाइट चेकिंग, ज़ीरो-गैप रिलीवर और 100% समय पर PF, ESIC व GST अनुपालन हमारे 190+ क्लाइंट्स के विश्वास का आधार है।",
      btnClients: "190+ क्लाइंट्स देखें",
      btnBrochure: "कंपनी प्रोफाइल डाउनलोड करें",
      missionTitle: "हमारा मिशन",
      missionText: "24 घंटे, 365 दिन मानव जीवन, औद्योगिक संपत्ति और कॉर्पोरेट प्रतिष्ठा की रक्षा करने वाले विश्वसनीय और कानून-सम्मत सुरक्षा समाधान प्रदान करना।",
      visionTitle: "हमारा विज़न",
      visionText: "पश्चिम और दक्षिण भारत का सबसे भरोसेमंद सिंगल-विंडो सुरक्षा एवं मैनपावर पार्टनर बनना।",
      milestonesTitle: "विकास यात्रा (2014 – 2026)",
      complianceTitle: "वैधानिक लाइसेंस एवं पंजीकरण",
      complianceSub: "प्रिंसिपल एम्प्लॉयर को श्रम कानून जोखिमों से 100% सुरक्षा।",
      tenderReady: "सरकारी व कॉर्पोरेट टेंडर के लिए तैयार: हर मासिक बिल के साथ EPFO, ESIC, और GST चालान उपलब्ध कराए जाते हैं।",
      requestCopy: "दस्तावेज़ की प्रति माँगें",
    },
    operation: {
      bannerTitle: "सुरक्षा ऑपरेशंस व कमांड",
      bannerSub: "साइट ऑडिट, 24x7 सरप्राइज नाइट पेट्रोलिंग और ज़ीरो-गैप शिफ्ट निगरानी।",
      heading: "स्पीयरहेड का 6-स्तंभ संचालन ढांचा",
      pillars: [
        { title: "1. तैनाती-पूर्व सुरक्षा सर्वे", desc: "गार्ड तैनात करने से पहले हमारे अधिकारी परिसर, गेट ट्रैफिक और जोखिम बिंदुओं का ऑडिट करते हैं।" },
        { title: "2. 24x7 सरप्राइज नाइट पेट्रोलिंग", desc: "कागल, शिरोली, सांगली, इचलकरंजी, पुणे, मुंबई, गोवा व बेलगावी में रात में औचक निरीक्षण।" },
        { title: "3. ज़ीरो-गैप रिलीवर बैकअप", desc: "किसी भी गार्ड के अवकाश पर तुरंत वैकल्पिक गार्ड की व्यवस्था सुनिश्चित रहती है।" },
        { title: "4. मटेरियल व धर्मकांटा नियंत्रण", desc: "इनवर्ड/आउटवर्ड चालान, स्क्रैप जांच व श्रमिक जांच से चोरी की पूरी रोकथाम।" },
        { title: "5. 48 घंटे में शिकायत समाधान", desc: "सीधे हेड ऑफिस से जुड़ाव होने के कारण हर समस्या 48 घंटे में हल की जाती है।" },
        { title: "6. पारदर्शी 1 से 30/31 बिलिंग", desc: "सटीक उपस्थिति रजिस्टर के साथ PF, ESIC और GST चालान समय पर प्रदान किए जाते हैं।" },
      ],
      ctaTitle: "अपनी साइट का नि:शुल्क सुरक्षा जोखिम मूल्यांकन बुक करें",
      ctaDesc: "हमारी टीम आपके प्लांट, अस्पताल या कैंपस का निरीक्षण कर उपयुक्त सुरक्षा योजना तैयार करेगी।",
      ctaBtn: "साइट सर्वे बुक करें",
    },
    training: {
      bannerTitle: "गार्ड प्रशिक्षण व इंडक्शन",
      bannerSub: "PASARA आधारित इंडक्शन, फायर ड्रिल, गेट प्रोटोकॉल और नियमित रिफ्रेशर प्रशिक्षण।",
      heading: "तैनाती से पहले प्रशिक्षण — साइट पर जांच",
      intro: "एक सुरक्षा गार्ड उतना ही सक्षम होता है जितना उसका प्रशिक्षण। Spearhead Security Service में पुलिस और आधार सत्यापन के बाद अनुभवी भूतपूर्व सैनिक प्रशिक्षकों द्वारा कक्षा व ग्राउंड ट्रेनिंग दी जाती है।",
      badge1: "फायर-होज़ प्रैक्टिकल",
      badge2: "PASARA पाठ्यक्रम",
      modules: [
        { title: "मॉड्यूल 1: परेड व वर्दी अनुशासन", points: ["सैल्यूटिंग, साफ वर्दी और शिफ्ट हैंडओवर परेड", "शारीरिक फिटनेस और सतर्क मुद्रा", "वॉकी-टॉकी व आपातकालीन संकेत अनुशासन"] },
        { title: "मॉड्यूल 2: गेट व मटेरियल ऑडिटिंग", points: ["विज़िटर आईडी, पास जारी करना व वाहन जांच", "इनवर्ड/आउटवर्ड चालान व धर्मकांटा रजिस्टर", "हैंडहेल्ड मेटल डिटेक्टर से जांच"] },
        { title: "मॉड्यूल 3: अग्निशमन व प्राथमिक उपचार", points: ["फायर एक्सटिंग्विशर व हाइड्रेंट होज़ ड्रिल", "फर्स्ट एड, एम्बुलेंस समन्वय व सुरक्षित निकासी", "रात्रि गश्त व खतरे की रिपोर्टिंग"] },
        { title: "मॉड्यूल 4: विज़िटर शिष्टाचार व सेक्टर ट्रेनिंग", points: ["अस्पताल व ऑफिस में विनम्र व्यवहार", "स्कूल व हॉस्टल के लिए छात्र सुरक्षा प्रोटोकॉल", "POSH जागरूकता व सतर्क निगरानी"] },
      ],
      ctaBtn: "गार्ड भर्ती व प्रशिक्षण के लिए आवेदन करें",
    },
    whyUs: {
      bannerTitle: "स्पीयरहेड सिक्योरिटी सर्विस ही क्यों चुनें?",
      bannerSub: "12+ वर्ष • 190+ क्लाइंट्स • 2000+ कर्मी • 100% वैधानिक अनुपालन।",
      heading: "प्रमुख उद्योग Spearhead Security Service पर भरोसा क्यों करते हैं — 11 कारण",
      billingTitle: "हमारी मानक शिफ्ट व बिलिंग शर्तें",
      billingPoints: [
        "08 घंटे और 12 घंटे (26/30 दिन) के लचीले मासिक शिफ्ट प्लान।",
        "स्पष्ट बिलिंग चक्र: प्रत्येक माह की 1 से 30/31 तारीख तक।",
        "सरकारी नियमों के अनुसार GST (पूर्ण इनपुट टैक्स क्रेडिट सहित)।",
        "सिक्योरिटी ऑफिसर, सुपरवाइज़र, गार्ड, लेडी गार्ड, HK सुपरवाइज़र, HK बॉय व HK लेडी उपलब्ध।",
      ],
      ctaBtn: "कस्टम कोटेशन प्राप्त करें",
    },
    clients: {
      bannerTitle: "हमारे 190+ प्रतिष्ठित क्लाइंट्स",
      bannerSub: "प्रमुख फैक्ट्रियों, फाउंड्री, टेक्सटाइल मिल, अस्पतालों, बैंकों और विश्वविद्यालयों का विश्वास।",
      searchPlaceholder: "क्लाइंट का नाम या शहर खोजें (जैसे Kirloskar, Kagal, Hospital)...",
      allSectors: "सभी सेक्टर (औद्योगिक, अस्पताल, शिक्षा...)",
      allLocations: "सभी स्थान / शहर",
      showingPrefix: "दिखा रहे हैं:",
      ofText: "में से",
      verifiedSuffix: "सत्यापित क्लाइंट साइट्स",
      resetBtn: "फ़िल्टर हटाएँ",
      reviewsHeading: "क्लाइंट प्रशंसा व अनुभव (सैंपल समीक्षाएं)",
    },
    career: {
      bannerTitle: "स्पीयरहेड सिक्योरिटी सर्विस में करियर",
      bannerSub: "PF और ESIC लाभों के साथ 2000+ अनुशासित सुरक्षा व फैसिलिटी टीम से जुड़ें।",
      heading: "सम्मानजनक सुरक्षा करियर बनाएँ",
      intro: "हम अनुशासन, समय की पाबंदी और ईमानदारी को महत्व देते हैं। प्रत्येक कर्मी को PF (EPFO), ESIC स्वास्थ्य सुरक्षा, वर्दी और समय पर बैंक वेतन मिलता है।",
      docsHeading: "जॉइनिंग के समय आवश्यक दस्तावेज़:",
      docs: ["आधार कार्ड व पैन / बैंक पासबुक", "पुलिस वेरिफिकेशन / स्थानीय पता प्रमाण", "भूतपूर्व सैनिकों के लिए डिस्चार्ज बुक व आर्म्स लाइसेंस (यदि लागू हो)", "4 पासपोर्ट फोटो व शैक्षणिक प्रमाणपत्र"],
      formHeading: "ऑनलाइन आवेदन करें (HR भर्ती डेस्क)",
      namePh: "पूरा नाम *",
      phonePh: "मोबाइल / व्हाट्सएप नंबर *",
      submitBtn: "HR को भेजें",
      waBtn: "व्हाट्सएप HR",
      doneTitle: "आवेदन तैयार है!",
      doneDesc: "इंटरव्यू शेड्यूल करने के लिए नीचे क्लिक करके सीधे HR डेस्क को व्हाट्सएप भेजें।",
    },
    faq: {
      bannerTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
      bannerSub: "PASARA लाइसेंस, शिफ्ट शुल्क, वैधानिक अनुपालन व त्वरित तैनाती से जुड़े उत्तर।",
      items: [
        { q: "क्या Spearhead Security Service PASARA लाइसेंस प्राप्त है?", a: "हाँ। हमारे पास वैध PASARA Act 2007 लाइसेंस (PSA/L/15/MH/2022/JAN/3/1499) तथा Contract Labour, EPFO (PF), ESIC, GST, Shop & Establishment, Professional Tax व UDYAM पंजीकरण उपलब्ध हैं।" },
        { q: "आप किन शहरों और औद्योगिक क्षेत्रों में सेवा देते हैं?", a: "हमारा मुख्यालय जयसिंगपुर (कोल्हापुर) में है और कोल्हापुर, सांगली, पुणे, मुंबई (बोईसर सहित), गोवा और बेलगावी (हुबली व निपाणी सहित) में सक्रिय संचालन है।" },
        { q: "आपके शिफ्ट विकल्प और बिलिंग चक्र क्या हैं?", a: "हम 08-घंटे और 12-घंटे की शिफ्ट (26/30 दिन) में सेवाएँ देते हैं। बिलिंग हर माह की 1 से 30/31 तारीख तक होती है और भुगतान अवधि 15 दिन है।" },
        { q: "क्या आप सुरक्षा गार्ड के साथ हाउसकीपिंग और लेबर स्टाफ भी देते हैं?", a: "हाँ। सुरक्षा गार्ड के साथ-साथ हाउसकीपिंग सुपरवाइज़र, बॉयज़, लेडीज़, ऑफिस बॉय, पैंट्री स्टाफ व कुशल/अकुशल श्रमिक भी उपलब्ध कराते हैं।" },
        { q: "रात्रि शिफ्ट में गार्ड की सतर्कता कैसे सुनिश्चित होती है?", a: "हमारे फील्ड ऑफिसर और सुपरवाइज़र रात में सरप्राइज निरीक्षण करते हैं और बैकअप रिलीवर तैयार रखते हैं।" },
        { q: "नई साइट पर गार्ड कितनी जल्दी तैनात किए जा सकते हैं?", a: "साइट मूल्यांकन के बाद 24 से 72 घंटों के भीतर वर्दीधारी सुरक्षा टीम तैनात की जा सकती है।" },
      ],
    },
    contact: {
      bannerTitle: "संपर्क करें — स्पीयरहेड सिक्योरिटी सर्विस",
      bannerSub: "कोल्हापुर, सांगली, पुणे, मुंबई, गोवा और बेलगावी में संपर्क करें।",
      hqTitle: "पंजीकृत मुख्यालय — जयसिंगपुर (कोल्हापुर)",
      branchesTitle: "6 क्षेत्रीय संचालन केंद्र",
      fraudTitle: "नौकरी धोखाधड़ी से सावधान:",
      fraudText: "Spearhead Security Service में भर्ती केवल जयसिंगपुर मुख्यालय, आधिकारिक करियर पेज या हेल्पलाइन (+91 95526 66896 / spearhead076@gmail.com) से ही होती है। अनधिकृत एजेंटों से सावधान रहें।",
      chatWa: "व्हाट्सएप पर चैट करें",
      callNow: "कॉल करें",
    },
    securityPage: {
      bannerTitle: "सुरक्षा सेवाएँ (Security Services)",
      bannerSub: "PASARA लाइसेंस प्राप्त विशेषज्ञ सुरक्षा बल और प्रत्येक उद्योग के लिए सुरक्षा समाधान।",
      group1Title: "विशेष सुरक्षा बल",
      group2Title: "उद्योग क्षेत्र सुरक्षा समाधान",
    },
    facilityPage: {
      bannerTitle: "फैसिलिटी मैनेजमेंट सेवा",
      bannerSub: "प्रशिक्षित हाउसकीपिंग सुपरवाइज़र, बॉयज़, लेडीज़, ऑफिस बॉय और पैंट्री स्टाफ।",
    },
    manpowerPage: {
      bannerTitle: "मैनपावर सेवाएँ",
      bannerSub: "पूर्ण PF/ESIC अनुपालन के साथ कुशल/अकुशल श्रमिक, ऑफिस और इवेंट स्टाफ।",
    },
  },
  kn: {
    about: {
      bannerTitle: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್ ಬಗ್ಗೆ",
      bannerSub: "ಜಾಗರೂಕತೆ • ಶಿಸ್ತು • ನಂಬಿಕೆ (2014 ರಿಂದ) — 190+ ಕೈಗಾರಿಕಾ ಮತ್ತು ಸಂಸ್ಥೆಗಳ ಭದ್ರತೆ.",
      tabs: { about: "ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ", mission: "ಧ್ಯೇಯ ಮತ್ತು ದೃಷ್ಟಿ", whatsnew: "ಮೈಲಿಗಲ್ಲುಗಳು", compliance: "ಪ್ರಮಾಣಪತ್ರಗಳು" },
      heading: "12+ ವರ್ಷಗಳ ಶಿಸ್ತುಬದ್ಧ ಭದ್ರತಾ ಸೇವೆಯ ಅನುಭವ",
      p1: "2014 ರಲ್ಲಿ ಜಯಸಿಂಗಪುರ (ಕೊಲ್ಹಾಪುರ ಜಿಲ್ಲೆ) ದಲ್ಲಿ ಸ್ಥಾಪಿತವಾದ Spearhead Security Service PASARA Act 2007 ಪರವಾನಗಿ ಪಡೆದ ಪ್ರಮುಖ ಭದ್ರತೆ, ಫೆಸಿಲಿಟಿ ಮತ್ತು ಮ್ಯಾನ್‌ಪವರ್ ಸಂಸ್ಥೆಯಾಗಿದೆ.",
      p2: "ಕೊಲ್ಹಾಪುರ, ಸಾಂಗ್ಲಿ, ಪುಣೆ, ಮುಂಬೈ, ಗೋವಾ ಮತ್ತು ಬೆಳಗಾವಿಯಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿರುವ ನಾವು 2000+ ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ — ಮಾಜಿ ಸೈನಿಕರು, ಶಸ್ತ್ರಸಜ್ಜಿತ ಗಾರ್ಡ್‌ಗಳು, ಸಿವಿಲಿಯನ್ ಮತ್ತು ಲೇಡಿ ಗಾರ್ಡ್‌ಗಳು, ಬೌನ್ಸರ್ ಮತ್ತು ಹೌಸ್‌ಕೀಪಿಂಗ್ ಸಿಬ್ಬಂದಿಯನ್ನು ನಿಯೋಜಿಸುತ್ತೇವೆ.",
      p3: "ಕಟ್ಟುನಿಟ್ಟಿನ ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ, ದಿಢೀರ್ ರಾತ್ರಿ ತಪಾಸಣೆ, ಜೀರೋ-ಗ್ಯಾಪ್ ಬದಲಿ ಸಿಬ್ಬಂದಿ ಮತ್ತು 100% PF, ESIC, GST ಪಾಲನೆಯೇ ನಮ್ಮ 190+ ಗ್ರಾಹಕರ ನಂಬಿಕೆಗೆ ಕಾರಣ.",
      btnClients: "190+ ಗ್ರಾಹಕರನ್ನು ನೋಡಿ",
      btnBrochure: "ಕಂಪನಿ ಪ್ರೊಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      missionTitle: "ನಮ್ಮ ಧ್ಯೇಯ (Mission)",
      missionText: "ವರ್ಷದ 365 ದಿನಗಳೂ ಮಾನವ ಜೀವ, ಕೈಗಾರಿಕಾ ಆಸ್ತಿ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಗೌರವವನ್ನು ರಕ್ಷಿಸುವ ಕಾನೂನುಬದ್ಧ ಭದ್ರತಾ ಸೇವೆ ನೀಡುವುದು.",
      visionTitle: "ನಮ್ಮ ದೃಷ್ಟಿ (Vision)",
      visionText: "ಪಶ್ಚಿಮ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತದ ಅತ್ಯಂತ ವಿಶ್ವಾಸಾರ್ಹ ಸಿಂಗಲ್-ವಿಂಡೋ ಭದ್ರತೆ ಮತ್ತು ಮ್ಯಾನ್‌ಪವರ್ ಪಾಲುದಾರರಾಗುವುದು.",
      milestonesTitle: "ಬೆಳವಣಿಗೆಯ ಮೈಲಿಗಲ್ಲುಗಳು (2014 – 2026)",
      complianceTitle: "ಶಾಸನಬದ್ಧ ಪರವಾನಗಿಗಳು ಮತ್ತು ನೋಂದಣಿಗಳು",
      complianceSub: "ಪ್ರಿನ್ಸಿಪಲ್ ಎಂಪ್ಲಾಯರ್‌ಗಳಿಗೆ ಕಾನೂನು ಅಪಾಯಗಳಿಂದ 100% ರಕ್ಷಣೆ.",
      tenderReady: "ಸರ್ಕಾರಿ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಟೆಂಡರ್‌ಗಳಿಗೆ ಸಿದ್ಧ: ಪ್ರತಿ ಮಾಸಿಕ ಬಿಲ್‌ನೊಂದಿಗೆ EPFO, ESIC ಮತ್ತು GST ಚಲನ್ ನೀಡಲಾಗುತ್ತದೆ.",
      requestCopy: "ದಾಖಲೆ ಪ್ರತಿ ಕೇಳಿ",
    },
    operation: {
      bannerTitle: "ಭದ್ರತಾ ಕಾರ್ಯಾಚರಣೆ ಮತ್ತು ನಿಯಂತ್ರಣ",
      bannerSub: "ಸೈಟ್ ಆಡಿಟ್, 24x7 ದಿಢೀರ್ ರಾತ್ರಿ ಗಸ್ತು ಮತ್ತು ಜೀರೋ-ಗ್ಯಾಪ್ ಶಿಫ್ಟ್ ಮೇಲ್ವಿಚಾರಣೆ.",
      heading: "ಸ್ಪಿಯರ್‌ಹೆಡ್‌ನ 6-ಸ್ತಂಭ ಕಾರ್ಯಾಚರಣಾ ಚೌಕಟ್ಟು",
      pillars: [
        { title: "1. ನಿಯೋಜನೆ-ಪೂರ್ವ ಭದ್ರತಾ ಸಮೀಕ್ಷೆ", desc: "ಗಾರ್ಡ್ ನೇಮಕದ ಮುನ್ನ ನಮ್ಮ ಅಧಿಕಾರಿಗಳು ಆವರಣ, ಗೇಟ್ ಸಂಚಾರ ಮತ್ತು ಅಪಾಯದ ಸ್ಥಳಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ." },
        { title: "2. 24x7 ದಿಢೀರ್ ರಾತ್ರಿ ಗಸ್ತು", desc: "ಕಾಗಲ್, ಶಿರೋಲಿ, ಸಾಂಗ್ಲಿ, ಇಚಲಕರಂಜಿ, ಪುಣೆ, ಮುಂಬೈ, ಗೋವಾ ಮತ್ತು ಬೆಳಗಾವಿಯಲ್ಲಿ ರಾತ್ರಿ ಅನಿರೀಕ್ಷಿತ ತಪಾಸಣೆ." },
        { title: "3. ಜೀರೋ-ಗ್ಯಾಪ್ ಬದಲಿ ವ್ಯವಸ್ಥೆ", desc: "ಗಾರ್ಡ್ ರಜೆ ತೆಗೆದುಕೊಂಡಾಗ ತಕ್ಷಣ ಬದಲಿ ಸಿಬ್ಬಂದಿ ನಿಯೋಜಿಸಲು ಮೀಸಲು ತಂಡ ಸಿದ್ಧವಿರುತ್ತದೆ." },
        { title: "4. ಮೆಟೀರಿಯಲ್ ಮತ್ತು ವೇಬ್ರಿಡ್ಜ್ ನಿಯಂತ್ರಣ", desc: "ಚಲನ್ ಪರಿಶೀಲನೆ, ಸ್ಕ್ರ್ಯಾಪ್ ತಪಾಸಣೆ ಮತ್ತು ಕಾರ್ಮಿಕರ ತಪಾಸಣೆಯಿಂದ ಕಳ್ಳತನ ತಡೆಗಟ್ಟಲಾಗುತ್ತದೆ." },
        { title: "5. 48 ಗಂಟೆಗಳಲ್ಲಿ ಸಮಸ್ಯೆ ಪರಿಹಾರ", desc: "ಪ್ರಧಾನ ಕಚೇರಿಯೊಂದಿಗೆ ನೇರ ಸಂಪರ್ಕವಿರುವುದರಿಂದ 48 ಗಂಟೆಗಳಲ್ಲಿ ಪರಿಹಾರ ನೀಡಲಾಗುತ್ತದೆ." },
        { title: "6. ಪಾರದರ್ಶಕ 1 ರಿಂದ 30/31 ಬಿಲ್ಲಿಂಗ್", desc: "ಸ್ಪಷ್ಟ ಹಾಜರಾತಿ ಪಟ್ಟಿಯೊಂದಿಗೆ PF, ESIC ಮತ್ತು GST ಚಲನ್‌ಗಳನ್ನು ಸಕಾಲದಲ್ಲಿ ನೀಡಲಾಗುತ್ತದೆ." },
      ],
      ctaTitle: "ನಿಮ್ಮ ಸೈಟ್‌ನಲ್ಲಿ ಉಚಿತ ಭದ್ರತಾ ಅಪಾಯದ ಸಮೀಕ್ಷೆ ಕಾಯ್ದಿರಿಸಿ",
      ctaDesc: "ನಮ್ಮ ತಂಡವು ನಿಮ್ಮ ಕಾರ್ಖಾನೆ, ಆಸ್ಪತ್ರೆ ಅಥವಾ ಕ್ಯಾಂಪಸ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ಸೂಕ್ತ ಯೋಜನೆ ರೂಪಿಸುತ್ತದೆ.",
      ctaBtn: "ಸೈಟ್ ಸಮೀಕ್ಷೆ ಕಾಯ್ದಿರಿಸಿ",
    },
    training: {
      bannerTitle: "ಗಾರ್ಡ್ ತರಬೇತಿ ಮತ್ತು ಇಂಡಕ್ಷನ್",
      bannerSub: "PASARA ಆಧಾರಿತ ಪರೇಡ್, ಅಗ್ನಿಶಾಮಕ ತರಬೇತಿ, ಗೇಟ್ ನಿಯಮಗಳು ಮತ್ತು ನಿರಂತರ ತರಬೇತಿ.",
      heading: "ನಿಯೋಜನೆಗೆ ಮುನ್ನ ತರಬೇತಿ — ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲನೆ",
      intro: "ಭದ್ರತಾ ಸಿಬ್ಬಂದಿಯ ದಕ್ಷತೆ ಅವರ ತರಬೇತಿಯ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ. Spearhead Security Service ನಲ್ಲಿ ಪೊಲೀಸ್ ಮತ್ತು ಆಧಾರ್ ಪರಿಶೀಲನೆಯ ನಂತರ ಅನುಭವಿ ಮಾಜಿ ಸೈನಿಕ ತರಬೇತುದಾರರಿಂದ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ ನೀಡಲಾಗುತ್ತದೆ.",
      badge1: "ಫೈರ್-ಹೋಸ್ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ",
      badge2: "PASARA ಪಠ್ಯಕ್ರಮ",
      modules: [
        { title: "ಘಟಕ 1: ದೈಹಿಕ ಶಿಸ್ತು ಮತ್ತು ಪರೇಡ್", points: ["ಸಲ್ಯೂಟ್, ಶುದ್ಧ ಸಮವಸ್ತ್ರ ಮತ್ತು ಶಿಫ್ಟ್ ಹಸ್ತಾಂತರ ಪರೇಡ್", "ದೈಹಿಕ ಕ್ಷಮತೆ ಮತ್ತು ಜಾಗರೂಕ ನಿಲುವು", "ವಾಕಿ-ಟಾಕಿ ಮತ್ತು ತುರ್ತು ಸೀಟಿ ಶಿಸ್ತು"] },
        { title: "ಘಟಕ 2: ಗೇಟ್ ಪ್ರವೇಶ ಮತ್ತು ಮೆಟೀರಿಯಲ್ ಆಡಿಟ್", points: ["ಸಂದರ್ಶಕರ ಗುರುತಿನ ಚೀಟಿ, ಪಾಸ್ ಮತ್ತು ವಾಹನ ತಪಾಸಣೆ", "ಚಲನ್, ಲಾರಿ ಮತ್ತು ವೇಬ್ರಿಡ್ಜ್ ದಾಖಲಾತಿ", "ಮೆಟಲ್ ಡಿಟೆಕ್ಟರ್ ತಪಾಸಣೆ"] },
        { title: "ಘಟಕ 3: ಅಗ್ನಿ ಸುರಕ್ಷತೆ ಮತ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ", points: ["ಅಗ್ನಿಶಾಮಕ ಉಪಕರಣ ಮತ್ತು ಹೈಡ್ರಂಟ್ ಹೋಸ್ ತರಬೇತಿ", "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ, ಆಂಬ್ಯುಲೆನ್ಸ್ ಸಮನ್ವಯ ಮತ್ತು ಸ್ಥಳಾಂತರ", "ರಾತ್ರಿ ಗಸ್ತು ಮತ್ತು ಅಪಾಯ ವರದಿ"] },
        { title: "ಘಟಕ 4: ಸೌಜನ್ಯ ಮತ್ತು ವಲಯ ತರಬೇತಿ", points: ["ಆಸ್ಪತ್ರೆ ಮತ್ತು ಕಚೇರಿಗಳಲ್ಲಿ ಸೌಜನ್ಯಯುತ ವರ್ತನೆ", "ಶಾಲೆ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿಗಳ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು", "POSH ಜಾಗೃತಿ ಮತ್ತು ಜಾಗರೂಕ ವೀಕ್ಷಣೆ"] },
      ],
      ctaBtn: "ಗಾರ್ಡ್ ನೇಮಕಾತಿ ಮತ್ತು ತರಬೇತಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
    },
    whyUs: {
      bannerTitle: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್ ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?",
      bannerSub: "12+ ವರ್ಷಗಳು • 190+ ಗ್ರಾಹಕರು • 2000+ ಸಿಬ್ಬಂದಿ • 100% ಕಾನೂನು ಪಾಲನೆ.",
      heading: "ಪ್ರಮುಖ ಉದ್ಯಮಗಳು Spearhead Security Service ಅನ್ನು ನಂಬಲು 11 ಕಾರಣಗಳು",
      billingTitle: "ನಮ್ಮ ಪ್ರಮಾಣಿತ ಶಿಫ್ಟ್ ಮತ್ತು ಬಿಲ್ಲಿಂಗ್ ನಿಯಮಗಳು",
      billingPoints: [
        "08 ಗಂಟೆ ಮತ್ತು 12 ಗಂಟೆಗಳ (26/30 ದಿನಗಳು) ಹೊಂದಿಕೊಳ್ಳುವ ಮಾಸಿಕ ಶಿಫ್ಟ್ ಯೋಜನೆಗಳು.",
        "ಸ್ಪಷ್ಟ ಬಿಲ್ಲಿಂಗ್ ಚಕ್ರ: ಪ್ರತಿ ತಿಂಗಳ 1 ರಿಂದ 30/31 ರವರೆಗೆ.",
        "ಸರ್ಕಾರಿ ನಿಯಮಗಳ ಪ್ರಕಾರ GST (ಸಂಪೂರ್ಣ ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ ಸಹಿತ).",
        "ಸೆಕ್ಯುರಿಟಿ ಆಫೀಸರ್, ಸೂಪರ್‌ವೈಸರ್, ಗಾರ್ಡ್, ಲೇಡಿ ಗಾರ್ಡ್, HK ಸೂಪರ್‌ವೈಸರ್, HK ಬಾಯ್ ಮತ್ತು HK ಲೇಡಿ ಲಭ್ಯ.",
      ],
      ctaBtn: "ಕಸ್ಟಮ್ ಕೊಟೇಶನ್ ಕೇಳಿ",
    },
    clients: {
      bannerTitle: "ನಮ್ಮ 190+ ಪ್ರತಿಷ್ಠಿತ ಗ್ರಾಹಕರು",
      bannerSub: "ಪ್ರಮುಖ ಕಾರ್ಖಾನೆಗಳು, ಫೌಂಡ್ರಿ, ಟೆಕ್ಸ್‌ಟೈಲ್, ಆಸ್ಪತ್ರೆಗಳು, ಬ್ಯಾಂಕ್ ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯಗಳ ನಂಬಿಕೆ.",
      searchPlaceholder: "ಗ್ರಾಹಕರ ಹೆಸರು ಅಥವಾ ನಗರ ಹುಡುಕಿ (ಉದಾ. Kirloskar, Kagal, Hospital)...",
      allSectors: "ಎಲ್ಲಾ ವಲಯಗಳು (ಕೈಗಾರಿಕಾ, ಆಸ್ಪತ್ರೆ, ಶಿಕ್ಷಣ...)",
      allLocations: "ಎಲ್ಲಾ ಸ್ಥಳಗಳು / ನಗರಗಳು",
      showingPrefix: "ತೋರಿಸಲಾಗುತ್ತಿದೆ:",
      ofText: "ರಲ್ಲಿ",
      verifiedSuffix: "ಪರಿಶೀಲಿಸಿದ ಗ್ರಾಹಕ ತಾಣಗಳು",
      resetBtn: "ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ",
      reviewsHeading: "ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳು (ಮಾದರಿ ವಿಮರ್ಶೆಗಳು)",
    },
    career: {
      bannerTitle: "ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್‌ನಲ್ಲಿ ಉದ್ಯೋಗಾವಕಾಶ",
      bannerSub: "PF ಮತ್ತು ESIC ಸೌಲಭ್ಯಗಳೊಂದಿಗೆ 2000+ ಶಿಸ್ತುಬದ್ಧ ಭದ್ರತೆ ಮತ್ತು ಫೆಸಿಲಿಟಿ ತಂಡವನ್ನು ಸೇರಿ.",
      heading: "ಗೌರವಯುತ ಭದ್ರತಾ ವೃತ್ತಿಜೀವನವನ್ನು ನಿರ್ಮಿಸಿ",
      intro: "ನಾವು ಶಿಸ್ತು, ಸಮಯಪಾಲನೆ ಮತ್ತು ಪ್ರಾಮಾಣಿಕತೆಗೆ ಬೆಲೆ ನೀಡುತ್ತೇವೆ. ಪ್ರತಿಯೊಬ್ಬ ಸಿಬ್ಬಂದಿಗೂ PF (EPFO), ESIC ವೈದ್ಯಕೀಯ ಸೌಲಭ್ಯ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಸಕಾಲಿಕ ಬ್ಯಾಂಕ್ ವೇತನ ನೀಡಲಾಗುತ್ತದೆ.",
      docsHeading: "ಸೇರುವ ಸಮಯದಲ್ಲಿ ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು:",
      docs: ["ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಪ್ಯಾನ್ / ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್", "ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ / ಸ್ಥಳೀಯ ವಿಳಾಸ ಪುರಾವೆ", "ಮಾಜಿ ಸೈನಿಕರಿಗೆ ಡಿಸ್ಚಾರ್ಜ್ ಬುಕ್ ಮತ್ತು ಶಸ್ತ್ರಾಸ್ತ್ರ ಪರವಾನಗಿ (ಅನ್ವಯಿಸಿದರೆ)", "4 ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಪ್ರಮಾಣಪತ್ರ"],
      formHeading: "ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (HR ವಿಭಾಗ)",
      namePh: "ಪೂರ್ಣ ಹೆಸರು *",
      phonePh: "ಮೊಬೈಲ್ / ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ *",
      submitBtn: "HR ಗೆ ಕಳುಹಿಸಿ",
      waBtn: "ವಾಟ್ಸಾಪ್ HR",
      doneTitle: "ಅರ್ಜಿ ಸಿದ್ಧವಾಗಿದೆ!",
      doneDesc: "ಸಂದರ್ಶನದ ದಿನಾಂಕ ಪಡೆಯಲು ಕೆಳಗಿನ ಬಟನ್ ಮೂಲಕ ನೇರವಾಗಿ HR ತಂಡಕ್ಕೆ ವಾಟ್ಸಾಪ್ ಕಳುಹಿಸಿ.",
    },
    faq: {
      bannerTitle: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು (FAQ)",
      bannerSub: "PASARA ಪರವಾನಗಿ, ಶಿಫ್ಟ್ ದರ, ಕಾನೂನು ಪಾಲನೆ ಮತ್ತು ತ್ವರಿತ ನಿಯೋಜನೆ ಕುರಿತು ಉತ್ತರಗಳು.",
      items: [
        { q: "Spearhead Security Service PASARA ಪರವಾನಗಿ ಹೊಂದಿದೆಯೇ?", a: "ಹೌದು. ನಾವು ಮಾನ್ಯ PASARA Act 2007 ಪರವಾನಗಿ (PSA/L/15/MH/2022/JAN/3/1499) ಹಾಗೂ Contract Labour, EPFO (PF), ESIC, GST, Shop & Establishment, Professional Tax ಮತ್ತು UDYAM ನೋಂದಣಿ ಹೊಂದಿದ್ದೇವೆ." },
        { q: "ನೀವು ಯಾವ ನಗರಗಳಲ್ಲಿ ಸೇವೆ ಒದಗಿಸುತ್ತೀರಿ?", a: "ನಮ್ಮ ಪ್ರಧಾನ ಕಚೇರಿ ಜಯಸಿಂಗಪುರ (ಕೊಲ್ಹಾಪುರ) ದಲ್ಲಿದ್ದು, ಕೊಲ್ಹಾಪುರ, ಸಾಂಗ್ಲಿ, ಪುಣೆ, ಮುಂಬೈ, ಗೋವಾ ಮತ್ತು ಬೆಳಗಾವಿ (ಹುಬ್ಬಳ್ಳಿ ಮತ್ತು ನಿಪ್ಪಾಣಿ ಸೇರಿದಂತೆ) ನಲ್ಲಿ ಸೇವೆ ಸಕ್ರಿಯವಾಗಿದೆ." },
        { q: "ನಿಮ್ಮ ಶಿಫ್ಟ್ ಆಯ್ಕೆಗಳು ಮತ್ತು ಬಿಲ್ಲಿಂಗ್ ಚಕ್ರ ಹೇಗಿದೆ?", a: "ನಾವು 08 ಗಂಟೆ ಮತ್ತು 12 ಗಂಟೆಗಳ ಶಿಫ್ಟ್ (26/30 ದಿನಗಳು) ನೀಡುತ್ತೇವೆ. ಪ್ರತಿ ತಿಂಗಳ 1 ರಿಂದ 30/31 ರವರೆಗೆ ಬಿಲ್ಲಿಂಗ್ ನಡೆಯುತ್ತದೆ." },
        { q: "ನೀವು ಸೆಕ್ಯುರಿಟಿ ಗಾರ್ಡ್ ಜೊತೆಗೆ ಹೌಸ್‌ಕೀಪಿಂಗ್ ಮತ್ತು ಕಾರ್ಮಿಕರನ್ನು ನೀಡುತ್ತೀರಾ?", a: "ಹೌದು. ಸೆಕ್ಯುರಿಟಿ ಗಾರ್ಡ್‌ಗಳ ಜೊತೆಗೆ ಹೌಸ್‌ಕೀಪಿಂಗ್ ಸೂಪರ್‌ವೈಸರ್, ಬಾಯ್ಸ್, ಲೇಡೀಸ್, ಆಫೀಸ್ ಬಾಯ್ ಮತ್ತು ನುರಿತ/ಅಕುಶಲ ಕಾರ್ಮಿಕರನ್ನೂ ಪೂರೈಸುತ್ತೇವೆ." },
        { q: "ರಾತ್ರಿ ಪಾಳಿಯಲ್ಲಿ ಗಾರ್ಡ್‌ಗಳು ಎಚ್ಚರವಾಗಿರುವುದನ್ನು ಹೇಗೆ ಖಚಿತಪಡಿಸುತ್ತೀರಿ?", a: "ನಮ್ಮ ಫೀಲ್ಡ್ ಆಫೀಸರ್‌ಗಳು ರಾತ್ರಿ ದಿಢೀರ್ ತಪಾಸಣೆ ನಡೆಸುತ್ತಾರೆ ಮತ್ತು ತುರ್ತು ಬದಲಿ ಸಿಬ್ಬಂದಿಯನ್ನು ಸಿದ್ಧವಾಗಿಟ್ಟಿರುತ್ತಾರೆ." },
        { q: "ಹೊಸ ಸೈಟ್‌ಗೆ ಎಷ್ಟು ಬೇಗ ಗಾರ್ಡ್‌ಗಳನ್ನು ನಿಯೋಜಿಸಬಹುದು?", a: "ಸೈಟ್ ಪರಿಶೀಲನೆಯ ನಂತರ 24 ರಿಂದ 72 ಗಂಟೆಗಳಲ್ಲಿ ಸಮವಸ್ತ್ರಧಾರಿ ಭದ್ರತಾ ತಂಡವನ್ನು ನಿಯೋಜಿಸಲಾಗುತ್ತದೆ." },
      ],
    },
    contact: {
      bannerTitle: "ಸಂಪರ್ಕಿಸಿ — ಸ್ಪಿಯರ್‌ಹೆಡ್ ಸೆಕ್ಯುರಿಟಿ ಸರ್ವಿಸ್",
      bannerSub: "ಕೊಲ್ಹಾಪುರ, ಸಾಂಗ್ಲಿ, ಪುಣೆ, ಮುಂಬೈ, ಗೋವಾ ಮತ್ತು ಬೆಳಗಾವಿ ವಲಯಗಳಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.",
      hqTitle: "ನೋಂದಾಯಿತ ಪ್ರಧಾನ ಕಚೇರಿ — ಜಯಸಿಂಗಪುರ (ಕೊಲ್ಹಾಪುರ)",
      branchesTitle: "6 ಪ್ರಾದೇಶಿಕ ಶಾಖೆಗಳು",
      fraudTitle: "ಉದ್ಯೋಗ ವಂಚನೆ ಎಚ್ಚರಿಕೆ:",
      fraudText: "Spearhead Security Service ನೇಮಕಾತಿಯನ್ನು ಜಯಸಿಂಗಪುರ ಪ್ರಧಾನ ಕಚೇರಿ, ಅಧಿಕೃತ ಕರಿಯರ್ ಪುಟ ಅಥವಾ ಸಹಾಯವಾಣಿ (+91 95526 66896 / spearhead076@gmail.com) ಮೂಲಕ ಮಾತ್ರ ನಡೆಸುತ್ತದೆ.",
      chatWa: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ",
      callNow: "ಕರೆ ಮಾಡಿ",
    },
    securityPage: {
      bannerTitle: "ಭದ್ರತಾ ಸೇವೆಗಳು (Security Services)",
      bannerSub: "PASARA ಪರವಾನಗಿ ಪಡೆದ ವಿಶೇಷ ಭದ್ರತಾ ಪಡೆಗಳು ಮತ್ತು ವಿವಿಧ ಕೈಗಾರಿಕಾ ವಲಯಗಳಿಗೆ ಸೇವೆ.",
      group1Title: "ವಿಶೇಷ ಭದ್ರತಾ ಪಡೆಗಳು",
      group2Title: "ವಲಯವಾರು ಭದ್ರತಾ ಪರಿಹಾರಗಳು",
    },
    facilityPage: {
      bannerTitle: "ಫೆಸಿಲಿಟಿ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಸೇವೆ",
      bannerSub: "ತರಬೇತಿ ಪಡೆದ ಹೌಸ್‌ಕೀಪಿಂಗ್ ಸೂಪರ್‌ವೈಸರ್, ಬಾಯ್ಸ್, ಲೇಡೀಸ್, ಆಫೀಸ್ ಬಾಯ್ ಮತ್ತು ಪ್ಯಾಂಟ್ರಿ ಸಿಬ್ಬಂದಿ.",
    },
    manpowerPage: {
      bannerTitle: "ಮ್ಯಾನ್‌ಪವರ್ ಸೇವೆಗಳು",
      bannerSub: "ಸಂಪೂರ್ಣ PF/ESIC ಅನುಸರಣೆಯೊಂದಿಗೆ ನುರಿತ/ಅಕುಶಲ ಕಾರ್ಮಿಕರು, ಆಫೀಸ್ ಮತ್ತು ಇವೆಂಟ್ ಸಿಬ್ಬಂದಿ.",
    },
  },
};
