export interface ClientItem {
  id: number;
  name: string;
  location: string;
  sector:
    | "Industrial & Manufacturing"
    | "Healthcare & Hospitals"
    | "Education & Institutions"
    | "Textile & Spinning"
    | "Agro, Dairy & Sugar"
    | "Commercial & Corporate";
}

function inferSector(name: string): ClientItem["sector"] {
  const n = name.toLowerCase();
  if (
    n.includes("hospital") ||
    n.includes("healthcare") ||
    n.includes("haematology") ||
    n.includes("lifescience") ||
    n.includes("sevasadan") ||
    n.includes("unichem") ||
    n.includes("digestive")
  ) {
    return "Healthcare & Hospitals";
  }
  if (
    n.includes("school") ||
    n.includes("university") ||
    n.includes("vidyapeeth") ||
    n.includes("college") ||
    n.includes("institute") ||
    n.includes("sanstha") ||
    n.includes("arts, commerce") ||
    n.includes("eduserve") ||
    n.includes("pratisthan")
  ) {
    return "Education & Institutions";
  }
  if (
    n.includes("textile") ||
    n.includes("yarn") ||
    n.includes("spintex") ||
    n.includes("cotton") ||
    n.includes("weaving") ||
    n.includes("fabrica") ||
    n.includes("fabrics") ||
    n.includes("spinning") ||
    n.includes("texfin") ||
    n.includes("powerloom") ||
    n.includes("cottex") ||
    n.includes("sizer") ||
    n.includes("polycot") ||
    n.includes("texhub") ||
    n.includes("tessitura") ||
    n.includes("creation") ||
    n.includes("finishers")
  ) {
    return "Textile & Spinning";
  }
  if (
    n.includes("dairy") ||
    n.includes("agro") ||
    n.includes("sugar") ||
    n.includes("sakhar") ||
    n.includes("shetkari") ||
    n.includes("masale") ||
    n.includes("foods") ||
    n.includes("namkin") ||
    n.includes("cold storage") ||
    n.includes("freshner") ||
    n.includes("extraction")
  ) {
    return "Agro, Dairy & Sugar";
  }
  if (
    n.includes("builders") ||
    n.includes("palace") ||
    n.includes("banglo") ||
    n.includes("farm house") ||
    n.includes("bhavan") ||
    n.includes("qubic") ||
    n.includes("it park") ||
    n.includes("tech park") ||
    n.includes("furniture") ||
    n.includes("motors") ||
    n.includes("royal infield")
  ) {
    return "Commercial & Corporate";
  }
  return "Industrial & Manufacturing";
}

const RAW_CLIENTS: Array<[number, string, string]> = [
  [1, "Kirloskar Oil Engines Ltd.", "Kagal"],
  [2, "Kolhapur Oxygen & Acetylene Pvt. Ltd.", "Kagal"],
  [3, "Nilanjan Iron Pvt. Ltd.", "Kagal"],
  [4, "Sunstar Extraction Pvt Ltd.", "Kagal"],
  [5, "F. M. Hammerle Textile Limited", "Kagal"],
  [6, "Lucky Star Paper Mill", "Kagal"],
  [7, "Vimal Dairy", "Kagal"],
  [8, "Synergy Green Industries Ltd (Unit 2)", "Kagal"],
  [9, "Pinnacle Precision Technologies", "Kagal"],
  [10, "Anantsiddh Engineering Pvt. Ltd.", "Kagal"],
  [11, "Techno-Casts Metal", "Kagal"],
  [12, "3 Dot Lam Industries", "Kagal"],
  [13, "Saroj Precision Components LLP.", "Kagal"],
  [14, "Astalaxmi Fabrics Pvt. Ltd.", "Kagal"],
  [15, "Sterling Lead Pvt. Ltd.", "Kagal"],
  [16, "Akshay Precision Castings Pvt. Ltd.", "Kagal"],
  [17, "Arni Mech Metallics", "Kagal"],
  [18, "Metacast Auto Pvt. Ltd.", "Kagal"],
  [19, "Padamchand Milapchand Jain", "Kagal"],
  [20, "Classic Gypsum India Pvt. Ltd.", "Hubali"],
  [21, "Ghodawat Freshner LLP.", "Kagal"],
  [22, "Unichem Laboratories Ltd.", "Kagal"],
  [23, "Caspro Metal Industries Pvt. Ltd. (Unit-3)", "Kagal"],
  [24, "Gravity Industries Pvt. Ltd.", "Kagal"],
  [25, "Ghatage Patil Industries Limited", "Kagal"],
  [26, "Grasim Industries Limited", "Kagal"],
  [27, "V P Industries Group", "Kagal"],
  [28, "Sound Casting Pvt. Ltd. (Unit-2)", "Kagal"],
  [29, "Rajvee Polymers", "Kagal"],
  [30, "New Melting Centre Pvt. Ltd.", "Nippani"],
  [31, "Winren Energy Pvt. Ltd.", "Tamgaon"],
  [32, "Tessitura Monti India (P) Ltd.", "Uchgaon"],
  [33, "Ghatage Patil Industries Limited (Unit-1)", "Sangvade"],
  [34, "Manibhadra Polycot Pvt. Ltd.", "Uchgaon"],
  [35, "Ghatage Patil Industries Limited (Unit-2)", "Uchgaon"],
  [36, "Aditek", "Uchgaon"],
  [37, "Vibgyor High & Kids", "Sangli"],
  [38, "Shwas Healthcare Pvt. Ltd.", "Sangli"],
  [39, "Usha Haematology Centre", "Sangli"],
  [40, "Sanjay Kulkarni Hospital", "Ashta"],
  [41, "J D Thote Dairys", "Peth"],
  [42, "Epic Yarns Pvt. Ltd.", "Sangli"],
  [43, "Sevasadan Lifeline", "Islampur"],
  [44, "Prakash Hospital & Research Centre", "Sangli"],
  [45, "J V Motors", "Sangli"],
  [46, "Samarth Neuro & Superspeciality Hospital", "Sangli"],
  [47, "Mehta Hospital", "Sangli"],
  [48, "Shri Ambabai Talim Sansthas", "Sangli"],
  [49, "Jadhav Hospital", "Sangli"],
  [50, "Mhaishalkar Hospital", "Miraj"],
  [51, "Unique Hospital", "Miraj"],
  [52, "Prani Hospital", "Sangli"],
  [53, "SPANDAN HOSPITAL", "Sangli"],
  [54, "Synergy Hospital", "Ichalkaranji"],
  [55, "Reliable Polymers", "Ichalkaranji"],
  [56, "Patni Group (Bangalo)", "Ichalkaranji"],
  [57, "Credence Cotton Mills", "Ichalkaranji"],
  [58, "Advance Techno Works", "Ichalkaranji"],
  [59, "Arihant Cottex", "Hatkanangale"],
  [60, "Arihant Creation (280 CCM)", "Hatkanangale"],
  [61, "A.V. Spintex (Lalwani Sizing)", "Hatkanangale"],
  [62, "Arihant Weaving Mills", "Hatkanangale"],
  [63, "Ramjanaki Textile Industries", "Tilvani"],
  [64, "Mahalaxmi Textile (Kesari Textile)", "Korochi"],
  [65, "Mechasoft (HTK)", "Hatkanangale"],
  [66, "Carbone Global LLP.", "Hatkanangale"],
  [67, "Technovision Auto Comp. Pvt. Ltd. (T3)", "Hatkanangale"],
  [68, "Technovision Auto Comp. Pvt. Ltd. (T2)", "Hatkanangale"],
  [69, "LA Trendz Fabrica Pvt. Ltd.", "Hatkanangale"],
  [70, "Shraddha Institute", "Korochi"],
  [71, "Padamchand Milapchand Jain (Ichal)", "Ichalkaranji"],
  [72, "Trimurti Spinning Mill Ltd.", "Ichalkaranji"],
  [73, "Global Texfin", "Tilvani"],
  [74, "Ichalkaranji Powerloom Mega Cluster", "Ichalkaranji"],
  [75, "Baldev Textile Mills Pvt. Ltd.", "Hatkanangale"],
  [76, "Anantsiddh Engineering Pvt. Ltd.", "Rui"],
  [77, "Kamlesh Rathi Group", "Ichalkaranji"],
  [78, "Totla Textile", "Ichalkaranji"],
  [79, "Ranjeet Builders", "Sangli"],
  [80, "Motor India Royal Infield", "Nimshirgaon"],
  [81, "Biyani Paper Converters Pvt. Ltd.", "Jaysingpur"],
  [82, "PMK Energy Pvt. Ltd.", "Jaysingpur"],
  [83, "Swabhimani Agro Products Producer Pvt. Ltd.", "Nandani"],
  [84, "Samruddhi Industries Ltd. (Jb2)", "Jaysingpur"],
  [85, "Samruddhi Industries Ltd. (JD)", "Jaysingpur"],
  [86, "Technovision Auto Comp. Pvt. Ltd. (T1)", "Jaysingpur"],
  [87, "Engineering Technologies (1)", "Jaysingpur"],
  [88, "Engineering Technologies (U2)", "Jaysingpur"],
  [89, "Shreem Electric Ltd.", "Jaysingpur"],
  [90, "Manav Vikas Kalyan Pratisthan", "Chipari"],
  [91, "Shri Datta Shetkari S.S.K.", "Shirol"],
  [92, "LTD Urjankur Shree Datta Power Co. Ltd.", "Shirol"],
  [93, "Dilip Patil Banglo", "Jaysingpur"],
  [94, "Malu Palace", "Jaysingpur"],
  [95, "Om Namo Namkin", "Jaysingpur"],
  [96, "Kondigre Farm House", "Jaysingpur"],
  [97, "Maheshwari Bhavan", "Sangli"],
  [98, "Bharati Vidyapeeth", "Sangli"],
  [99, "Dharmasi Digestive World", "Sangli"],
  [100, "Sahyadri PET Preform", "Kupwad"],
  [101, "Samruddhi Industries Ltd. (N17)", "Sangli"],
  [102, "Samruddhi Industries Ltd. (J98)", "Sangli"],
  [103, "Samruddhi Industries Ltd. (IT PARK)", "Sangli"],
  [104, "Pentagon Industries Pvt. Ltd.", "Kupwad"],
  [105, "Manohar Cold Storage & Agrotech", "Sangli"],
  [106, "Planet Agro Industries", "Sangli"],
  [107, "Quality Power Electricals Equipments Ltd. (N17)", "Kupwad"],
  [108, "Quality Power Electricals Equipments Ltd. (Banglo)", "Kupwad"],
  [109, "Quality Power Electricals Equipments Ltd. (L61)", "Kupwad"],
  [110, "Quality Power Electricals Equipments Ltd. (J22)", "Kupwad"],
  [111, "Shrinidhi Agro Processing & Cold Storage", "Sangli"],
  [112, "Western Precicast Pvt. Ltd.", "Kupwad"],
  [113, "R A Masale Pvt. Ltd.", "Kavathe"],
  [114, "R A Masale Pvt. Ltd. (Unit 2)", "Vasumbe"],
  [115, "Astral Limited", "Sangli"],
  [116, "Suchitra Lifescience", "Sangli"],
  [117, "Vijeta Switchgear Pvt. Ltd.", "Kupwad"],
  [118, "Jenux Power Solution", "Kupwad"],
  [119, "The Supreme Industries", "Bamnoli"],
  [120, "Astral Limited", "Ch. Sambhajinagar"],
  [121, "Miatela Etailapvt Ltd.", "Boisar"],
  [122, "AL Aziz Plastics Pvt. Ltd.", "Acchad"],
  [123, "AL Aziz Plastics Pvt. Ltd.", "Daman"],
  [124, "Astral Coating Pvt. Ltd.", "Ch. Sambhajinagar"],
  [125, "Pragati Automation Pvt. Ltd. (5)", "Tardal"],
  [126, "Mehta Weaving Mills", "Tardal"],
  [127, "Shri Om & Gajanan Industries", "Tardal"],
  [128, "Ghodawat Eduserve LLP. (92Acre)", "Majale"],
  [129, "M M Totla Group", "Tardal"],
  [130, "Baldev Industries LLP", "Tardal"],
  [131, "Vijet Products Pvt. Ltd.", "Tardal"],
  [132, "Samadhan Industries LLP.", "Laxmiwadi"],
  [133, "Kabra Unit 1", "Tardal"],
  [134, "Annasaheb Dange Arts, Commerce", "Hatkanangale"],
  [135, "Saad Sizers LLP", "Tardal"],
  [136, "Rathi Industries 1", "Tardal"],
  [137, "Rathi Industries 2", "Tardal"],
  [138, "Iconic Casting Pvt. Ltd.", "Tardal"],
  [139, "Sound Casting Pvt Ltd (Unit 3)", "Tardal"],
  [140, "Jainco Group", "Ichalkaranji"],
  [141, "Ronak Textile", "Ichalkaranji"],
  [142, "Texfab Innovation (Pride India)", "Pride India"],
  [143, "Primo By Ajab Furniture", "Ichalkaranji"],
  [144, "Sanjay Ghodawat University", "Atigre"],
  [145, "Inani Textile Unit 1 & 2", "Tardal"],
  [146, "Riddhi Casting Pvt. Ltd.", "Tardal"],
  [147, "Shri Datta Sakhar Karkhana (Dalmia Sugar)", "Asurle Porle"],
  [148, "Urjankur Shree Tatyasaheb Kore Warana Power Co. Ltd.", "Warana"],
  [149, "Dhavalikar Engineering Works", "Shiroli"],
  [150, "Shri Balaji Industries", "Shiroli"],
  [151, "Nova Enterprises", "Shiroli"],
  [152, "Girnar Spintex Industries Ltd.", "Sangvade"],
  [153, "Pinnacle Precision Technologies Pvt. Ltd.", "Shiroli"],
  [154, "Akshay Metals Pvt. Ltd.", "Shiroli"],
  [155, "Foundtech Sky Global Industries Pvt. Ltd.", "Shiroli"],
  [156, "Shree Ganesh Cable", "Shiroli"],
  [157, "The Qubic", "Kolhapur"],
  [158, "Versatile Engineers", "Gokul Shirgaon"],
  [159, "Versatile Industries India Pvt. Ltd. (U 1)", "Shiroli"],
  [160, "Versatile Industries India Pvt. Ltd. (U 2)", "Shiroli"],
  [161, "Rohit Engineers", "Shiroli"],
  [162, "RV Exhaust Systems", "Shiroli"],
  [163, "Tirupati Metals", "Shiroli"],
  [164, "Rama Metals", "Shiroli"],
  [165, "Kunal Patil Group", "Ichalkaranji"],
  [166, "Kamakshi Industries", "Ichalkaranji"],
  [167, "Intexo Industries", "Shahapur"],
  [168, "Venktesh Industries", "Shahapur"],
  [169, "Alphonsa School and Junior College", "Yadrav"],
  [170, "Kiran Global Chems Limited", "Yadrav"],
  [171, "Mechasoft (Yadrav)", "Yadrav"],
  [172, "Texhub Industries", "Ichalkaranji"],
  [173, "Shri Laxmi Venkatesh Industries", "Khotwadi"],
  [174, "Sarda & Marda Sizer", "Ichalkaranji"],
  [175, "Podar International School", "Yadrav"],
  [176, "Supreme Autocasts", "Ichalkaranji"],
  [177, "Haripriya Finishers", "Ichalkaranji"],
  [178, "Netmech Engineering Pvt. Ltd.", "Yadrav"],
  [179, "Arihant Weaving Mills Pvt. Ltd.", "Khotwadi"],
  [180, "Sultanpure Textile Mills Pvt. Ltd.", "Kondigre"],
  [181, "Charbhuja Tech Park Pvt. Ltd.", "Kondigre"],
  [182, "Jai Jagannath Exports", "Ichalkaranji"],
  [183, "Pragati Automation Pvt. Ltd. (4)", "Yadrav"],
  [184, "Shivparvati Foods & Beverages P. Ltd.", "Shivnakwadi"],
  [185, "Ghodawat Packers LLP.", "Mankapur"],
  [186, "Gattani Fabrics", "Ichalkaranji"],
  [187, "Climax Engineering", "Yadrav"],
  [188, "Supreme Iron", "Ichalkaranji"],
  [189, "Ghodawat Industries LLP.", "Mankapur"],
  [190, "Ghodawat Freshner LLP.", "Mankapur"],
];

export const ALL_CLIENTS: ClientItem[] = RAW_CLIENTS.map(([id, name, location]) => ({
  id,
  name,
  location,
  sector: inferSector(name),
}));

export const FEATURED_CLIENT_LOGOS = [
  { name: "Kirloskar Oil Engines Ltd.", location: "Kagal", sector: "Engineering" },
  { name: "Unichem Laboratories Ltd.", location: "Kagal", sector: "Pharma" },
  { name: "Grasim Industries Ltd.", location: "Kagal", sector: "Manufacturing" },
  { name: "The Supreme Industries", location: "Bamnoli", sector: "Polymers" },
  { name: "Astral Limited", location: "Sangli & Aurangabad", sector: "Piping & Coatings" },
  { name: "Sanjay Ghodawat University", location: "Atigre", sector: "Education" },
  { name: "Ghatage Patil Industries", location: "Kagal & Shiroli", sector: "Foundry & Auto" },
  { name: "Podar International School", location: "Yadrav", sector: "Education" },
  { name: "Dalmia Sugar (Datta SSK)", location: "Asurle Porle", sector: "Sugar & Power" },
  { name: "Bharati Vidyapeeth", location: "Sangli", sector: "Education" },
  { name: "Quality Power Electricals", location: "Kupwad", sector: "Power Systems" },
  { name: "Synergy Green Industries", location: "Kagal", sector: "Wind Castings" },
];
