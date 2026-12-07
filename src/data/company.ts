export type Lang = "en" | "mr" | "hi" | "kn";

export const COMPANY = {
  name: "Spearhead Security Service",
  shortName: "SPEARHEAD",
  tagline: "Vigilance • Discipline • Trust Since 2014",
  foundedYear: 2014,
  type: "Proprietorship",
  refPrefix: "SPRH/HR",
  phoneLandline: "(02322) 227380",
  phoneLandlineTel: "tel:+912322227380",
  mobileDisplay: "+91 95526 66896",
  mobileRaw: "919552666896",
  mobileTel: "tel:+919552666896",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=919552666896&text=Hello%20Spearhead%20Security%20Service%2C%20I%20would%20like%20to%20inquire%20about%20your%20security%20%26%20facility%20services.",
  email: "spearhead076@gmail.com",
  headOffice: {
    city: "Jaysingpur (Kolhapur)",
    address:
      "Yashashree Apartment, 1st Floor, Flat No.: F1 & F2, 9th Lane, Near Zele Talkies, Jaysingpur, Dist.: Kolhapur (MH) - 416 101",
    phone: "(02322) 227380 / +91 95526 66896",
    email: "spearhead076@gmail.com",
  },
  pasaraNo: "PSA/L/15/MH/2022/JAN/3/1499",
  udyamNo: "UDYAM-MH-15-0107710",
};

export interface ComplianceItem {
  label: string;
  code: string;
  note: string;
}

export const COMPLIANCE_ITEMS: ComplianceItem[] = [
  {
    label: "PASARA Act 2007 Licence",
    code: "PSA/L/15/MH/2022/JAN/3/1499",
    note: "Licensed by Home Department, Govt. of Maharashtra for private security operations.",
  },
  {
    label: "UDYAM MSME Registration",
    code: "UDYAM-MH-15-0107710",
    note: "Government-recognized Micro, Small & Medium Enterprise.",
  },
  {
    label: "Contract Labour Licence",
    code: "1731200110022113",
    note: "Registered under Contract Labour (Regulation & Abolition) Act.",
  },
  {
    label: "GST Registration",
    code: "27AHRPB3426B2ZO",
    note: "100% GST-compliant corporate invoicing & input tax credit.",
  },
  {
    label: "Provident Fund (EPFO)",
    code: "PUKOL1459458000",
    note: "Timely statutory PF compliance for every deployed guard & staff member.",
  },
  {
    label: "ESIC Allotment",
    code: "33000523140000999",
    note: "Comprehensive medical & social security coverage under ESIC.",
  },
  {
    label: "Shop & Establishment Act",
    code: "2531200319905147",
    note: "Registered commercial establishment in Maharashtra.",
  },
  {
    label: "Professional Tax Registration",
    code: "27261522608P",
    note: "Full Maharashtra State Professional Tax compliance.",
  },
];

export interface BranchInfo {
  slug: string;
  city: string;
  state: string;
  regionLabel: string;
  address: string;
  phone: string;
  email: string;
  coverage: string[];
  summary: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    slug: "kolhapur",
    city: "Kolhapur (Jaysingpur HQ)",
    state: "Maharashtra",
    regionLabel: "Head Office & Industrial Hub",
    address:
      "Yashashree Apartment, 1st Floor, Flat No.: F1 & F2, 9th Lane, Near Zele Talkies, Jaysingpur, Dist.: Kolhapur (MH) - 416 101",
    phone: "(02322) 227380 / +91 95526 66896",
    email: "spearhead076@gmail.com",
    coverage: [
      "Jaysingpur",
      "Kagal Five Star MIDC",
      "Shiroli MIDC",
      "Gokul Shirgaon",
      "Ichalkaranji",
      "Hatkanangale",
      "Tardal",
      "Uchgaon",
      "Warana",
    ],
    summary:
      "Headquartered in Jaysingpur (Dist. Kolhapur), Spearhead Security Service protects over 120+ foundries, textile mills, sugar factories, universities, and hospitals across the Kolhapur industrial belt.",
  },
  {
    slug: "sangli",
    city: "Sangli",
    state: "Maharashtra",
    regionLabel: "Regional Operations Hub",
    address: "Sangli - Miraj - Kupwad Industrial & Commercial Operations Desk (Managed via Jaysingpur HQ)",
    phone: "+91 95526 66896",
    email: "spearhead076@gmail.com",
    coverage: ["Sangli", "Miraj", "Kupwad MIDC", "Islampur", "Ashta", "Kavathe", "Peth"],
    summary:
      "Dedicated quick-response supervision and manned guarding for multi-specialty hospitals, cold storages, electrical engineering plants, and educational campuses across Sangli, Miraj, and Kupwad.",
  },
  {
    slug: "pune",
    city: "Pune",
    state: "Maharashtra",
    regionLabel: "Corporate, IT & Manufacturing Desk",
    address: "Pune Regional Security & Facility Operations Desk (Central Helpline: +91 95526 66896)",
    phone: "+91 95526 66896",
    email: "spearhead076@gmail.com",
    coverage: ["Chakan", "Pimpri-Chinchwad", "Hinjewadi", "Ranjangaon", "Hadapsar", "Pune City"],
    summary:
      "PSARA-compliant corporate guards, front-office manpower, housekeeping teams, and executive protection serving Pune's IT parks, automotive OEMs, and commercial complexes.",
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    regionLabel: "MMR & Banking Security Desk",
    address: "Mumbai Metropolitan & Boisar Industrial Operations Desk (Central Helpline: +91 95526 66896)",
    phone: "+91 95526 66896",
    email: "spearhead076@gmail.com",
    coverage: ["Mumbai", "Thane", "Navi Mumbai", "Boisar MIDC", "Acchad", "Palghar"],
    summary:
      "Trained banking guards, armed escorts, corporate office security, and industrial perimeter guarding across Mumbai and the Boisar-Palghar manufacturing corridor.",
  },
  {
    slug: "goa",
    city: "Goa",
    state: "Goa",
    regionLabel: "Hospitality, Pharma & Event Desk",
    address: "Goa Hospitality, Industrial & Event Security Desk (Central Helpline: +91 95526 66896)",
    phone: "+91 95526 66896",
    email: "spearhead076@gmail.com",
    coverage: ["Panaji", "Margao", "Verna Industrial Estate", "Vasco", "Mapusa"],
    summary:
      "Disciplined resort, hospitality, pharmaceutical plant, and VIP event security personnel tailored for Goa's tourism and industrial establishments.",
  },
  {
    slug: "belagavi",
    city: "Belagavi",
    state: "Karnataka",
    regionLabel: "North Karnataka Operations",
    address: "Belagavi, Hubballi & Nippani Cross-Border Operations Desk (Central Helpline: +91 95526 66896)",
    phone: "+91 95526 66896",
    email: "spearhead076@gmail.com",
    coverage: ["Belagavi", "Nippani", "Hubballi", "Dharwad", "Sankeshwar"],
    summary:
      "Multilingual (Kannada, Marathi, Hindi, English) trained guards and industrial supervisors supporting foundries, sugar units, and institutions across Belagavi and Hubballi.",
  },
];

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  sector: string;
  rating: number;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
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
];

export const CONCERNS_LIST = [
  "Are your current guards sleeping on night duty or frequently absent without relief?",
  "Worried about non-compliance with PASARA Act 2007, PF, ESIC, and Contract Labour audits?",
  "Facing rude visitor handling or poor discipline at your factory gate or hospital reception?",
  "Do you struggle with delayed replacements when a guard takes sudden leave?",
  "Is lack of regular surprise night checks putting your raw material and assets at risk?",
  "Are you paying hidden charges without clear shift attendance and statutory challans?",
];

export const WHY_CHOOSE_POINTS = [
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
];

export const FAQ_ITEMS = [
  {
    q: "Is Spearhead Security Service PASARA licensed and legally compliant?",
    a: "Yes. Spearhead Security Service holds valid PASARA Act 2007 Licence No. PSA/L/15/MH/2022/JAN/3/1499 along with Contract Labour, EPFO (PF), ESIC, GST, Shop & Establishment, Professional Tax, and UDYAM registrations.",
  },
  {
    q: "Which cities and industrial areas do you cover?",
    a: "Our Head Office is in Jaysingpur (Dist. Kolhapur) with active operations across Kolhapur (Kagal, Shiroli, Gokul Shirgaon, Ichalkaranji), Sangli (Miraj, Kupwad), Pune, Mumbai (including Boisar), Goa, and Belagavi (including Hubballi & Nippani).",
  },
  {
    q: "What shift options and billing cycles do you offer?",
    a: "We offer flexible 08-hour and 12-hour duty shifts (26/30 days) for Security Officers, Supervisors, Security Guards, Lady Guards, HK Supervisors, HK Boys, and HK Ladies. Our standard billing cycle runs from the 1st to the 30th/31st of every month with 15-day payment terms.",
  },
  {
    q: "Do you provide both Security Guards and Housekeeping / Facility staff?",
    a: "Yes. Beyond manned guarding and armed security, we supply trained Housekeeping Supervisors, Housekeeping Boys & Ladies, Office Boys, Pantry Staff, and Skilled/Unskilled Industrial Labour.",
  },
  {
    q: "How do you ensure guards stay alert during night shifts?",
    a: "Our Field Officers and Area Supervisors conduct unannounced night rounds, physical logbook audits, and real-time supervisor check-ins. Any lapse is addressed immediately with backup relievers.",
  },
  {
    q: "How quickly can Spearhead deploy guards for a new factory, hospital, or event?",
    a: "Following a rapid site assessment, we can deploy regular uniformed guards within 24 to 72 hours, and event bouncers/escort teams on priority notice.",
  },
];

export const BLOG_POSTS = [
  {
    slug: "industrial-security-kolhapur-kagal-shiroli",
    title: "Industrial & MIDC Security Best Practices for Kolhapur, Kagal & Shiroli Plants",
    city: "Kolhapur",
    date: "2026-11-18",
    readTime: "4 min read",
    excerpt:
      "How foundries, textile mills, and engineering plants in Kagal Five Star and Shiroli MIDC prevent pilferage, manage weighbridge logs, and enforce gate discipline.",
    content: [
      "Manufacturing hubs like Kagal Five Star MIDC, Shiroli, Gokul Shirgaon, and Hatkanangale operate round the clock with high-value raw materials, finished castings, and continuous truck movement.",
      "Effective industrial guarding requires more than a watchman at the gate. Spearhead Security Service deploys trained industrial guards who verify inward/outward challans, maintain vehicle & visitor registers, inspect scrap exits, and coordinate fire-safety readiness.",
      "With 100% PF, ESIC, and PASARA compliance, factory HR teams avoid statutory audit risks while enjoying uninterrupted 3-shift gate coverage.",
    ],
  },
  {
    slug: "hospital-security-sangli-miraj",
    title: "24x7 Hospital & Healthcare Security: Balancing Strict Access & Patient Empathy",
    city: "Sangli & Miraj",
    date: "2026-11-05",
    readTime: "4 min read",
    excerpt:
      "Why multi-specialty hospitals in Sangli, Miraj, and Ichalkaranji rely on trained male and lady guards for ICU access, parking flow, and emergency de-escalation.",
    content: [
      "Hospitals face unique security pressures — anxious relatives, restricted ICU/OT zones, pharmacy inventory, and 24-hour ambulance bays.",
      "Spearhead trains healthcare guards in polite visitor guidance, pass verification, female patient frisking/assistance (via trained Lady Guards), and calm crowd control during peak OPD hours.",
    ],
  },
  {
    slug: "pasara-compliance-checklist-pune-mumbai",
    title: "Why Hiring a PASARA-Licensed Security Agency Protects Your Company in Pune & Mumbai",
    city: "Pune & Mumbai",
    date: "2026-10-22",
    readTime: "5 min read",
    excerpt:
      "Principal employers face heavy penalties if contractors skip PASARA, PF, or ESIC. Here is the exact 6-point compliance checklist every facility manager should verify.",
    content: [
      "Under Indian labour laws and the Private Security Agencies (Regulation) Act 2007 (PASARA), the principal employer shares legal responsibility for verifying their security vendor's statutory credentials.",
      "Always verify: (1) Valid State PASARA Licence, (2) Contract Labour Registration, (3) Monthly EPFO PF Challans, (4) ESIC Coverage Cards, (5) GST Tax Invoices, and (6) Police Verification records.",
      "Spearhead Security Service provides transparent documentation with every contract so corporate and government clients stay 100% audit-ready.",
    ],
  },
  {
    slug: "campus-security-schools-universities",
    title: "Protecting Schools, Colleges & Universities: Gate Protocol & Lady Guard Deployment",
    city: "Jaysingpur & Atigre",
    date: "2026-10-10",
    readTime: "3 min read",
    excerpt:
      "Essential perimeter, bus-bay, and hostel security standards for schools and universities across Western Maharashtra.",
    content: [
      "Educational institutions require vigilant perimeter control without creating an intimidating atmosphere for students and parents.",
      "Our campus teams combine uniformed male guards at vehicle gates with trained Lady Guards for girls' hostels, exam halls, and visitor reception verification.",
    ],
  },
  {
    slug: "security-in-belagavi-goa-cross-border",
    title: "Cross-Border Security & Multilingual Guarding for Belagavi & Goa Enterprises",
    city: "Belagavi & Goa",
    date: "2026-09-28",
    readTime: "4 min read",
    excerpt:
      "How multilingual guards fluent in Kannada, Marathi, Hindi, and English streamline operations for factories, resorts, and warehouses.",
    content: [
      "Businesses operating across the Maharashtra–Karnataka–Goa corridor interact daily with drivers, vendors, and guests speaking Kannada, Marathi, Hindi, and English.",
      "Spearhead's Belagavi and Goa operations deploy locally vetted, multilingual personnel who ensure smooth communication at weighbridges, hotel lobbies, and industrial gates.",
    ],
  },
  {
    slug: "security-guard-job-faq-spearhead",
    title: "Security Guard & Ex-Servicemen Career FAQ — Join Spearhead Security Service",
    city: "All Branches",
    date: "2026-09-12",
    readTime: "3 min read",
    excerpt:
      "Eligibility, required documents, training, PF/ESIC benefits, and how to apply safely without paying middlemen.",
    content: [
      "Spearhead Security Service hires disciplined Ex-Servicemen, Civilian Guards, Lady Guards, Security Supervisors, and Housekeeping staff across all 6 branches.",
      "Important Notice: Always apply directly via our official Career page, WhatsApp (+91 95526 66896), or Jaysingpur Head Office. We offer statutory PF, ESIC, and timely monthly salaries directly to bank accounts.",
    ],
  },
];
