export interface ServiceItem {
  slug: string;
  category: "security" | "facility" | "manpower";
  group?: "personnel" | "vertical";
  title: string;
  shortDesc: string;
  image: string;
  heroSubtitle: string;
  overview: string[];
  features: string[];
  idealFor: string[];
  shiftNote: string;
}

export const SECURITY_SERVICES: ServiceItem[] = [
  // Group 1: Specialized Personnel & Guarding (8)
  {
    slug: "security-guard",
    category: "security",
    group: "personnel",
    title: "Security Guard",
    shortDesc:
      "PASARA-certified uniformed civilian guards trained in access control, patrolling, visitor verification, and 24x7 vigilance.",
    image: "/images/hero-guard.jpg",
    heroSubtitle: "Disciplined Manned Guarding Under PASARA Act 2007",
    overview: [
      "Spearhead Security Service deploys physically fit, police-verified, and rigorously trained civilian security guards tailored to the operational pulse of your premises.",
      "From maintaining inward/outward material registers at factory gates to welcoming corporate visitors with courteous firmness, our guards serve as your dependable first line of defense.",
    ],
    features: [
      "100% Aadhaar KYC, police verification & background screening",
      "Gate pass, vehicle & material movement register management",
      "Trained in fire-fighting basics, first aid & emergency response",
      "08-hour and 12-hour shift coverage with zero-gap reliever backup",
      "Regular surprise night inspections by Area Field Officers",
    ],
    idealFor: ["Corporate Offices", "Factories & MIDC Units", "Residential Townships", "Warehouses"],
    shiftNote: "Available in 08-Hour & 12-Hour shifts (26/30 days cycle)",
  },
  {
    slug: "armed-guard",
    category: "security",
    group: "personnel",
    title: "Armed Guard",
    shortDesc:
      "Licensed firearm-bearing guards & Ex-Servicemen deployed for banks, cash vaults, bullion, and high-value industrial perimeters.",
    image: "/images/service-armed.jpg",
    heroSubtitle: "High-Alert Armed Protection for Critical Assets & Banking",
    overview: [
      "High-value establishments demand visible deterrence backed by calm, disciplined weapon handling. Spearhead supplies licensed Armed Guards with verified firearm permits and defence/paramilitary backgrounds.",
      "Every armed deployment undergoes strict psychological screening, firearm safety drills, and compliance auditing under Maharashtra PASARA regulations.",
    ],
    features: [
      "Valid individual/institutional arms licence verification",
      "Experienced Ex-Servicemen and trained armed gunmen",
      "Strict weapon safety, storage & escalation protocols",
      "24x7 high-risk perimeter and vault monitoring",
      "Full statutory PF, ESIC & insurance coverage",
    ],
    idealFor: ["Banks & NBFCs", "Cash Vaults & ATMs", "Jewellery Showrooms", "High-Security Plants"],
    shiftNote: "Licensed Armed Guarding with Ex-Servicemen priority",
  },
  {
    slug: "ex-servicemen-guard",
    category: "security",
    group: "personnel",
    title: "Ex-Servicemen Guard",
    shortDesc:
      "Retired Army, Navy, Air Force & Paramilitary veterans delivering unmatched command discipline and crisis leadership.",
    image: "/images/hero-team.jpg",
    heroSubtitle: "Veteran Precision, Leadership & Unwavering Discipline",
    overview: [
      "Our Ex-Servicemen cadre brings decades of real-world defence experience into industrial, institutional, and government security operations.",
      "They excel in leading large guard contingents, handling high-pressure emergencies, conducting shift parades, and enforcing zero-tolerance perimeter protocols.",
    ],
    features: [
      "Verified discharge book & service record authentication",
      "Natural command authority for multi-gate industrial plants",
      "Expertise in crisis containment, drills & perimeter sweeps",
      "Ideal for Security Officer & Shift Commander roles",
    ],
    idealFor: ["Government & Semi-Govt Sites", "Universities", "Large Sugar & Power Plants", "MIDC Campuses"],
    shiftNote: "Available as Security Officers, Supervisors & Armed Guards",
  },
  {
    slug: "bouncer-and-bodyguard",
    category: "security",
    group: "personnel",
    title: "Bouncer & Bodyguard",
    shortDesc:
      "Close protection officers, VIP bodyguards, and sharp-suited event bouncers trained in threat anticipation and crowd de-escalation.",
    image: "/images/service-bouncer.jpg",
    heroSubtitle: "Discreet Executive Protection & Crowd Control",
    overview: [
      "Whether protecting visiting industrialists, corporate directors, public figures, or managing high-footfall hospitality venues, our Bouncers and Bodyguards combine commanding presence with tactical restraint.",
      "Trained in close-quarter protection, route reconnaissance, and non-violent conflict de-escalation, they safeguard VIPs without disrupting event decorum.",
    ],
    features: [
      "Physically imposing, sharp-suited or tactical attire options",
      "Close Protection Officer (CPO) route & venue advance checks",
      "Polite yet firm VIP access & backstage perimeter control",
      "Short-term event hiring or permanent personal escort plans",
    ],
    idealFor: ["Corporate VIPs & Directors", "Concerts & Weddings", "Hotels & Lounges", "AGM & Expo Venues"],
    shiftNote: "On-demand daily, event-based, or monthly retainers",
  },
  {
    slug: "escort-guard",
    category: "security",
    group: "personnel",
    title: "Escort Guard",
    shortDesc:
      "Dedicated transit & late-night employee/material escort guards ensuring safe movement across highways and industrial corridors.",
    image: "/images/service-armed.jpg",
    heroSubtitle: "Safe Transit Protection for Personnel & High-Value Cargo",
    overview: [
      "Vulnerabilities multiply during transit. Spearhead provides trained Escort Guards for high-value freight convoys, inter-branch cash movement, and late-night female employee cab drops.",
      "Our escort teams maintain continuous GPS/phone check-ins with our central control desk until safe handover is confirmed.",
    ],
    features: [
      "Late-night corporate shift & women employee cab escorts",
      "High-value cargo & raw material transit accompaniment",
      "Route risk awareness across Kolhapur–Pune–Mumbai–Goa–Belagavi",
      "Real-time checkpoint reporting to client logistics desk",
    ],
    idealFor: ["IT & BPO Night Shifts", "Logistics Fleets", "Bullion & Cash Transit", "Pharma Shipments"],
    shiftNote: "Route-based & round-the-clock escort deployment",
  },
  {
    slug: "female-security-guard",
    category: "security",
    group: "personnel",
    title: "Lady Security Guard",
    shortDesc:
      "Courteous, alert, and trained female security guards for frisking, reception desk security, girls' hostels, hospitals, and retail.",
    image: "/images/lady-guard.jpg",
    heroSubtitle: "Empathetic Vigilance for Campuses, Hospitals & Corporate Lobbies",
    overview: [
      "Modern workplaces, hospitals, malls, and educational campuses require dedicated Lady Security Guards for compliant female visitor screening and safe campus environments.",
      "Spearhead's female security personnel are trained in soft-skill communication, baggage/metal-detector screening, hostel access control, and emergency assistance.",
    ],
    features: [
      "Compliant female visitor & employee bag/frisking checks",
      "Warm, professional front-desk & reception presence",
      "Essential for girls' hostels, maternity wards & schools",
      "Trained in POSH awareness & emergency evacuation support",
    ],
    idealFor: ["Hospitals & Clinics", "Schools & Universities", "Textile & Garment Units", "Malls & Corporate Offices"],
    shiftNote: "Day & rotational shifts with full ESIC/PF benefits",
  },
  {
    slug: "security-officer-supervisor",
    category: "security",
    group: "personnel",
    title: "Security Officer & Supervisor",
    shortDesc:
      "Experienced site commanders overseeing shift handovers, guard turnout, incident reporting, and client liaison.",
    image: "/images/hero-team.jpg",
    heroSubtitle: "On-Site Command, Audits & Incident Management",
    overview: [
      "Large plants and multi-gate campuses run smoothly when backed by an accountable Security Officer or Supervisor on site.",
      "Our officers conduct daily roll-calls, inspect guard alertness, verify material challans, prepare MIS incident reports, and act as the single point of coordination for your Admin/HR team.",
    ],
    features: [
      "Daily shift parade, uniform & turnout inspections",
      "Weighbridge, scrap & material-outward verification audits",
      "Fire-drill coordination and safety register maintenance",
      "Direct coordination with local police & emergency services",
    ],
    idealFor: ["Multi-Shift Factories", "Sugar & Power Plants", "Universities", "IT & Industrial Parks"],
    shiftNote: "Dedicated Officer & Supervisor cadres (08h / 12h)",
  },
  {
    slug: "event-security",
    category: "security",
    group: "personnel",
    title: "Event Security",
    shortDesc:
      "End-to-end crowd flow, VIP enclosure protection, parking coordination, and access scanning for exhibitions and mega events.",
    image: "/images/service-bouncer.jpg",
    heroSubtitle: "Seamless Crowd Management for Corporate & Public Gatherings",
    overview: [
      "From university convocations and industrial expos to weddings and public gatherings, Spearhead designs structured venue security plans before gates open.",
      "Our coordinated teams manage ticketing/badge checks, VVIP green rooms, emergency exits, and traffic marshalling using walkie-talkie communication.",
    ],
    features: [
      "Pre-event venue vulnerability mapping & deployment chart",
      "Uniformed guards + suit-clad bouncers + lady frisking staff",
      "Walkie-talkie coordinated entry/exit & parking marshals",
      "Rapid emergency medical & fire-lane clearance",
    ],
    idealFor: ["Trade Expos & Summits", "University Convocations", "Corporate Annual Days", "Social & Cultural Events"],
    shiftNote: "Flexible short-term packages for 1 to 15+ day events",
  },

  // Group 2: Industry Verticals (8)
  {
    slug: "office-security",
    category: "security",
    group: "vertical",
    title: "Office Security",
    shortDesc:
      "Smartly dressed front-desk security & access-card monitoring tailored for corporate offices, IT parks, and business hubs.",
    image: "/images/service-manpower.jpg",
    heroSubtitle: "Polished Corporate Lobby Protection & Visitor Control",
    overview: [
      "Your reception desk sets the first impression for every visiting client. Spearhead's corporate office guards blend polished hospitality with strict visitor badge protocols and CCTV vigilance.",
    ],
    features: [
      "Visitor logbook / digital pass & ID verification",
      "Access-card & server-room perimeter monitoring",
      "After-hours office lock-up & energy/fire safety checks",
    ],
    idealFor: ["Corporate Headquarters", "IT & Tech Parks", "Co-Working Spaces", "Chartered & Legal Offices"],
    shiftNote: "Includes Front-Office Guard + Reception Security options",
  },
  {
    slug: "building-security",
    category: "security",
    group: "vertical",
    title: "Building & Society Security",
    shortDesc:
      "24x7 gate verification, intercom/MyGate coordination, delivery tracking, and night patrolling for residential towers & complexes.",
    image: "/images/hero-guard.jpg",
    heroSubtitle: "Safe, Peaceful Living for Residential & Commercial Complexes",
    overview: [
      "Residential societies and commercial complexes trust Spearhead to verify every courier, vendor, domestic help, and guest while keeping common areas and basements safe round the clock.",
    ],
    features: [
      "Delivery & visitor entry verification via gate app/intercom",
      "Basement parking & terrace night patrolling rounds",
      "Polite assistance for senior citizens & emergency ambulances",
    ],
    idealFor: ["Gated Townships", "Commercial Towers", "Co-operative Housing Societies", "Bungalows"],
    shiftNote: "24x7 rotational 3-shift or 2-shift coverage",
  },
  {
    slug: "bank-security",
    category: "security",
    group: "vertical",
    title: "Bank & Finance Security",
    shortDesc:
      "Trusted armed & unarmed guards protecting co-operative banks, NBFCs, gold-loan branches, and ATM lobbies across Maharashtra.",
    image: "/images/service-armed.jpg",
    heroSubtitle: "Zero-Compromise Protection for Banking & Financial Institutions",
    overview: [
      "Banking and finance institutions face strict regulatory and cash-handling security requirements. Spearhead deploys alert, courteous, and police-verified guards for branch floors, strong-rooms, and ATMs.",
    ],
    features: [
      "Armed & unarmed branch security personnel",
      "Strong-room opening/closing witness protocols",
      "Customer queue discipline & suspicious-activity vigilance",
    ],
    idealFor: ["Nationalized & Co-op Banks", "Gold Loan & NBFC Branches", "Credit Societies", "ATM Kiosks"],
    shiftNote: "Trusted by banking & finance institutions since 2014",
  },
  {
    slug: "industrial-security",
    category: "security",
    group: "vertical",
    title: "Industrial & Factory Security",
    shortDesc:
      "Specialized MIDC plant protection covering material gate control, weighbridge verification, labour frisking, and fire watch.",
    image: "/images/service-industrial.jpg",
    heroSubtitle: "Battle-Tested Protection for MIDC Plants, Foundries & Sugar Mills",
    overview: [
      "Serving 100+ leading factories across Kagal Five Star, Shiroli, Gokul Shirgaon, Kupwad, Tardal, Ichalkaranji, and Boisar, Spearhead is a specialist in heavy industrial & textile security.",
      "Our teams prevent raw-material pilferage, control contractor labour entry, audit inward/outward invoices, and safeguard sprawling factory perimeters 365 days a year.",
    ],
    features: [
      "Inward/outward challan, lorry & weighbridge cross-checking",
      "Worker shift-change bag & metal-detector screening",
      "Perimeter watchtowers & night patrolling checkpoints",
      "Scrap yard & finished-goods dispatch auditing",
    ],
    idealFor: ["Foundries & Auto OEMs", "Textile & Spinning Mills", "Sugar & Power Plants", "Pharma & Chemical Units"],
    shiftNote: "Our core specialization with 12+ years of MIDC track record",
  },
  {
    slug: "retail-security",
    category: "security",
    group: "vertical",
    title: "Retail & Showroom Security",
    shortDesc:
      "Shrinkage prevention, billing-counter vigilance, and courteous customer assistance for malls, jewellery, and auto showrooms.",
    image: "/images/service-manpower.jpg",
    heroSubtitle: "Loss Prevention Paired with Courteous Customer Hospitality",
    overview: [
      "Retail showrooms need alert guards who deter shoplifting without making genuine shoppers uncomfortable. Spearhead deploys well-groomed male and lady guards trained in discreet observation and exit receipt verification.",
    ],
    features: [
      "Entry bag tagging & exit invoice verification",
      "Valet & customer parking bay traffic coordination",
      "High-value jewellery & automobile showroom vigilance",
    ],
    idealFor: ["Jewellery Showrooms", "Automobile Dealerships", "Shopping Malls & Supermarkets", "Branded Retail"],
    shiftNote: "Groomed & customer-friendly retail guard teams",
  },
  {
    slug: "hospital-security",
    category: "security",
    group: "vertical",
    title: "Hospital & Healthcare Security",
    shortDesc:
      "Compassionate yet firm crowd management for OPDs, ICUs, emergency wards, and parking zones across multi-specialty hospitals.",
    image: "/images/lady-guard.jpg",
    heroSubtitle: "Protecting Doctors, Patients & Healthcare Infrastructure 24x7",
    overview: [
      "Trusted by leading hospitals across Sangli, Miraj, Kolhapur, and Ichalkaranji, Spearhead understands the delicate balance between emergency accessibility and strict ward discipline.",
    ],
    features: [
      "ICU, OT & NICU restricted visitor pass enforcement",
      "Trained de-escalation during sensitive medical situations",
      "Dedicated Lady Guards for maternity & female wards",
      "24x7 ambulance bay clearance & pharmacy safety",
    ],
    idealFor: ["Multi-Specialty Hospitals", "Diagnostic & Research Centres", "Medical Colleges", "Pharma Labs"],
    shiftNote: "Proven track record across 15+ regional hospitals",
  },
  {
    slug: "property-security",
    category: "security",
    group: "vertical",
    title: "Property & Warehouse Security",
    shortDesc:
      "24x7 anti-encroachment guarding and cold-storage / warehouse inventory protection for open plots, godowns, and estates.",
    image: "/images/service-industrial.jpg",
    heroSubtitle: "Safeguarding Land Assets, Cold Storages & Logistics Godowns",
    overview: [
      "High-value land parcels, under-construction sites, and cold-storage warehouses require reliable round-the-clock perimeter custody to prevent encroachment, theft, or unauthorized access.",
    ],
    features: [
      "Anti-encroachment perimeter guarding for open land/plots",
      "Godown seal checks & night floodlight patrolling",
      "Contractor & construction material entry logging",
    ],
    idealFor: ["Cold Storages & Agro Godowns", "Under-Construction Projects", "Open Industrial Plots", "Farmhouses"],
    shiftNote: "Available for remote & peri-urban sites",
  },
  {
    slug: "school-security",
    category: "security",
    group: "vertical",
    title: "School & University Security",
    shortDesc:
      "Child-safe gate verification, school-bus boarding supervision, and hostel protection for schools, colleges, and universities.",
    image: "/images/service-school.jpg",
    heroSubtitle: "Safe Campuses for Students, Faculty & Parents",
    overview: [
      "Trusted by premier universities and international schools in Kolhapur and Sangli, Spearhead implements strict student-safety gate protocols, parent ID verification, and hostel security.",
    ],
    features: [
      "Strict student pick-up verification & bus-bay safety",
      "Lady Guards for girls' hostels & primary school wings",
      "Exam hall, convocation & campus fest crowd management",
    ],
    idealFor: ["Universities", "CBSE/ICSE International Schools", "Engineering & Medical Colleges", "Hostels"],
    shiftNote: "Police-verified & child-safety sensitized staff",
  },
];

export const FACILITY_SERVICES: ServiceItem[] = [
  {
    slug: "housekeeping-service",
    category: "facility",
    title: "Housekeeping Services",
    shortDesc:
      "Trained Housekeeping Supervisors, Boys & Ladies delivering spotless sanitization, floor care, and industrial hygiene.",
    image: "/images/service-facility.jpg",
    heroSubtitle: "Hygiene, Discipline & Sparkling Premises Every Day",
    overview: [
      "Clean, hygienic workplaces boost employee morale and impress visiting clients. Spearhead provides supervised Housekeeping Teams (HK Supervisors, HK Boys & HK Ladies) equipped for corporate offices, hospitals, schools, and factories.",
    ],
    features: [
      "Dedicated HK Supervisors for daily checklist monitoring",
      "Hospital-grade sanitization & washroom hygiene protocols",
      "Office workstation, glass facade & shop-floor cleaning",
      "Full statutory PF, ESIC & uniform compliance",
    ],
    idealFor: ["Corporate Offices", "Hospitals & Clinics", "Schools & Universities", "Manufacturing Plants"],
    shiftNote: "Available in 08-Hour & 12-Hour shifts with HK Supervisor",
  },
  {
    slug: "office-boy",
    category: "facility",
    title: "Office Boy",
    shortDesc:
      "Verified, courteous office runners for inter-desk document movement, bank errands, conference setup, and daily office support.",
    image: "/images/service-manpower.jpg",
    heroSubtitle: "Dependable Daily Support for Smooth Office Operations",
    overview: [
      "Keep your administrative teams focused on core work while Spearhead's verified Office Boys handle internal file distribution, courier coordination, meeting room readiness, and general errands.",
    ],
    features: [
      "Background-verified, punctual & neatly uniformed staff",
      "Conference room setup, filing & stationery support",
      "Bank/post errands & visitor hospitality assistance",
    ],
    idealFor: ["Corporate Offices", "Banks & NBFCs", "Educational Admin Blocks", "CA/Law Firms"],
    shiftNote: "Single or multi-office staffing under Spearhead payroll",
  },
  {
    slug: "pantry-boy",
    category: "facility",
    title: "Pantry & Support Staff",
    shortDesc:
      "Hygienic, polite pantry staff trained in executive beverage service, canteen upkeep, and boardroom hospitality.",
    image: "/images/service-facility.jpg",
    heroSubtitle: "Hygienic Beverage & Boardroom Hospitality Staff",
    overview: [
      "Our trained Pantry Boys maintain spotless kitchenettes, manage tea/coffee service for directors and guests, and uphold strict food-hygiene standards across corporate and industrial offices.",
    ],
    features: [
      "Personal hygiene & clean serving etiquette training",
      "Boardroom & VIP guest refreshment service",
      "Pantry inventory tracking & appliance sanitization",
    ],
    idealFor: ["Executive Offices", "Industrial Admin Buildings", "Hospitals", "Co-Working Hubs"],
    shiftNote: "Managed payroll with reliever support",
  },
];

export const MANPOWER_SERVICES: ServiceItem[] = [
  {
    slug: "skilled-unskilled-labour",
    category: "manpower",
    title: "Skilled & Unskilled Labour",
    shortDesc:
      "Compliant contract workforce for manufacturing assembly lines, packaging, loading, cold storage, and plant helpers.",
    image: "/images/service-industrial.jpg",
    heroSubtitle: "Compliant Industrial Workforce Under Contract Labour Act",
    overview: [
      "Managing large factory floor headcount brings heavy HR and statutory burdens. Spearhead supplies verified Skilled & Unskilled industrial workers under our valid Contract Labour Licence, EPFO, and ESIC codes.",
    ],
    features: [
      "100% Contract Labour, PF, ESIC & PT compliant payroll",
      "Technicians, machine helpers, packers, loaders & sweepers",
      "Zero principal-employer compliance headaches",
      "Scalable headcount for seasonal sugar, textile & agro peaks",
    ],
    idealFor: ["MIDC Factories", "Packaging & Cold Storage", "Textile & Spinning Units", "Sugar & Agro Plants"],
    shiftNote: "Backed by Contract Labour Licence 1731200110022113",
  },
  {
    slug: "front-back-office-manpower",
    category: "manpower",
    title: "Front & Back Office Manpower",
    shortDesc:
      "Trained receptionists, data-entry operators, dispatch clerks, and admin coordinators ready to plug into your operations.",
    image: "/images/service-manpower.jpg",
    heroSubtitle: "Reliable Clerical, Reception & Operations Talent",
    overview: [
      "From front-desk visitor coordinators to back-office MIS, dispatch, and billing clerks, Spearhead bridges staffing gaps quickly with pre-screened, computer-literate personnel.",
    ],
    features: [
      "Receptionists, admin assistants & dispatch clerks",
      "Basic MS Office, tally/register & ERP data handling",
      "Flexible contract staffing with complete HR administration",
    ],
    idealFor: ["Corporate Offices", "Hospitals OPD Desks", "Logistics & Warehouses", "Institutions"],
    shiftNote: "Seamless onboarding & monthly statutory invoicing",
  },
  {
    slug: "temp-event-staff",
    category: "manpower",
    title: "Temp & Event Staff",
    shortDesc:
      "On-demand temporary marshals, ushers, registration volunteers, and seasonal workforce for exhibitions, drives, and peak demand.",
    image: "/images/hero-team.jpg",
    heroSubtitle: "Agile Temporary Staffing When Deadlines & Events Demand Scale",
    overview: [
      "Scale up rapidly for trade fairs, university admissions, factory audits, or festive retail rushes without adding permanent payroll overheads.",
    ],
    features: [
      "Fast mobilization for 1-day to 90-day assignments",
      "Event ushers, registration desk staff & parking marshals",
      "Coordinated supervision by Spearhead field managers",
    ],
    idealFor: ["Exhibitions & Expos", "Retail Festive Peaks", "Campus Admissions", "Seasonal Agro Drives"],
    shiftNote: "Rapid mobilization across 6 regional hubs",
  },
];

export const ALL_SERVICES: ServiceItem[] = [
  ...SECURITY_SERVICES,
  ...FACILITY_SERVICES,
  ...MANPOWER_SERVICES,
];
