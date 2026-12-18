export type Lang = 'en' | 'bn';

export interface CompanyInfo {
  nameEn: string;
  nameBn: string;
  since: string;
  foundedYear: number;
  taglineEn: string;
  taglineBn: string;
  pillars: string;
  hotline: string;
  email: string;
  officeEn: string;
  officeBn: string;
  serviceAreaEn: string;
  serviceAreaBn: string;
  hoursEn: string;
  hoursBn: string;
  coreSloganBn: string;
  coreSloganEn: string;
  images: {
    hero: string;
    residence: string;
    commercial: string;
    construction: string;
    architecture: string;
    interior: string;
    steel: string;
    leadPortrait: string;
  };
}

export const COMPANY_INFO: CompanyInfo = {
  nameEn: 'Babul Engineering',
  nameBn: 'বাবুল ইঞ্জিনিয়ারিং',
  since: 'Since 2007',
  foundedYear: 2007,
  taglineEn: 'Complete Building Solutions Under One Accountable Roof',
  taglineBn: 'আপনার বিল্ডিংয়ের সকল সমাধান, এক ঠিকানায়',
  pillars: 'Architecture · Construction · Interior · Fabrication',
  hotline: '01805 853 261',
  email: 'babulengineering20@gmail.com',
  officeEn:
    'Room 11, Level-07, Polwel Carnation Shopping Centre, Sector-08, Uttara, Abdullahpur, Dhaka-1230',
  officeBn:
    'রুম ১১, লেভেল-০৭, পলওয়েল কার্নেশন শপিং সেন্টার, সেক্টর-০৮, উত্তরা, আব্দুল্লাহপুর, ঢাকা-১২৩০',
  serviceAreaEn: 'Uttara, Bashundhara, Mirpur, Gazipur, Dhaka & Nationwide',
  serviceAreaBn: 'উত্তরা, বসুন্ধরা, মিরপুর, গাজীপুর, ঢাকা এবং ক্রমান্বয়ে দেশব্যাপী',
  hoursEn: 'Saturday – Thursday · 9:30 AM – 7:00 PM',
  hoursBn: 'শনিবার – বৃহস্পতিবার · সকাল ৯:৩০ – সন্ধ্যা ৭:০০',
  coreSloganBn: '“আমরা কথায় নয়, কাজে বিশ্বাসী”',
  coreSloganEn: 'Action Over Words — Earning Trust Through Positive, Precision Delivery',
  images: {
    hero: '/src/assets/images/hero_babul_architecture_1797103168682.jpg',
    residence: '/src/assets/images/showcase_uttara_residence_1797327734577.jpg',
    commercial: '/src/assets/images/showcase_commercial_facade_1797327735336.jpg',
    construction: '/src/assets/images/service_construction_site_1797327735903.jpg',
    architecture: '/src/assets/images/service_mep_architecture_1797327735913.jpg',
    interior: '/src/assets/images/service_interior_finish_1797103168873.jpg',
    steel: '/src/assets/images/service_steel_aluminum_1797103169631.jpg',
    leadPortrait: '/src/assets/images/portrait_sakib_engineer_1797103169119.jpg',
  },
};

export type DisciplineCategory =
  | 'all'
  | 'architecture'
  | 'construction'
  | 'interior'
  | 'fabrication'
  | 'supply';

export interface EngineeringService {
  id: string;
  code: string;
  category: Exclude<DisciplineCategory, 'all'>;
  boqModuleKey: 'structure' | 'interior' | 'aluminumGlass' | 'mep' | 'ssMsGrill' | 'all';
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  deliverablesEn: string[];
  deliverablesBn: string[];
  rateRange: string;
  timeline: string;
  image?: string;
}

export const ENGINEERING_SERVICES: EngineeringService[] = [
  {
    id: 'arch-rajuk',
    code: '01',
    category: 'architecture',
    boqModuleKey: 'all',
    titleEn: 'Architecture Design & RAJUK Approval',
    titleBn: 'আর্কিটেকচার ডিজাইন ও রাজউক প্ল্যান অনুমোদন',
    subtitleEn: '2D Working Drawings · 3D Exterior · ECPS Submission',
    subtitleBn: '২ডি ওয়ার্কিং ড্রয়িং · ৩ডি ফাসাদ · রাজউক/পৌরসভা অনুমোদন',
    descriptionEn:
      'Code-compliant architectural planning tailored for Dhaka plots, maximizing natural ventilation, structural economy, and rapid RAJUK or Paurashava approval.',
    descriptionBn:
      'ঢাকা ও পার্শ্ববর্তী অঞ্চলের জমির মাপ অনুযায়ী আধুনিক আর্কিটেকচারাল ডিজাইন, ৩ডি ভিউ এবং রাজউক/পৌরসভার প্ল্যান অনুমোদনের পূর্ণাঙ্গ সহায়তা।',
    deliverablesEn: [
      '2D Architectural & Structural Working Sheets',
      'Photorealistic 3D Exterior & Night Lighting Views',
      'RAJUK / Paurashava Plan Approval Documentation',
    ],
    deliverablesBn: [
      '২ডি আর্কিটেকচারাল ও স্ট্রাকচারাল ওয়ার্কিং ড্রয়িং',
      'বাস্তবসম্মত ৩ডি এক্সটেরিয়র ও লাইটিং ভিউ',
      'রাজউক ও পৌরসভা অনুমোদন নথিপত্র প্রস্তুত ও সমন্বয়',
    ],
    rateRange: '৳12 – ৳28 / sqft',
    timeline: '2–4 Weeks',
    image: COMPANY_INFO.images.architecture,
  },
  {
    id: 'civil-construction',
    code: '02',
    category: 'construction',
    boqModuleKey: 'structure',
    titleEn: 'Turnkey Construction & Site Supervision',
    titleBn: 'টার্নকি ভবন নির্মাণ ও সাইট সুপারভিশন',
    subtitleEn: 'Residential & Commercial · Rebar & Concrete QA · Daily Logs',
    subtitleBn: 'আবাসিক ও কমার্শিয়াল ভবন · রড-ঢালাই মান নিয়ন্ত্রণ · দৈনিক লগ',
    descriptionEn:
      'End-to-end structural execution with verified 60/72-grade deformed rebar checks, cylinder slump monitoring, curing discipline, and itemized measurement billing.',
    descriptionBn:
      'উন্নত মানের রড, সিমেন্ট ও পাথর দিয়ে আবাসিক বা কমার্শিয়াল ভবন নির্মাণ এবং প্রতিটি ঢালাই, রড বাঁধাই ও গাঁথুনির ধাপে সরাসরি ইঞ্জিনিয়ারিং তদারকি।',
    deliverablesEn: [
      'Turnkey Civil Structure or Labor-Contract Execution',
      'Pre-Casting Rebar, Formwork & Slump Checklist',
      'As-Built Measurement Book (MB) & Stage Billing',
    ],
    deliverablesBn: [
      'টার্নকি সিভিল স্ট্রাকচার অথবা লেবার-কনট্রাক্ট নির্মাণ',
      'ঢালাই-পূর্ব রড, শাটারিং ও কিউরিং চেকলিস্ট',
      'মেজারমেন্ট বুক (MB) ভিত্তিক স্বচ্ছ বিলিং',
    ],
    rateRange: '৳1,450 – ৳2,150 / sqft',
    timeline: '6–16 Months',
    image: COMPANY_INFO.images.construction,
  },
  {
    id: 'interior-finishing',
    code: '03',
    category: 'interior',
    boqModuleKey: 'interior',
    titleEn: 'Interior Fit-Out, Tiles, Marble & Paint',
    titleBn: 'ইন্টেরিয়র ফিট-আউট, টাইলস, মার্বেল ও পেইন্ট',
    subtitleEn: 'Residential Luxury · Office & Showroom · Floor Grinding',
    subtitleBn: 'আবাসিক ও কর্পোরেট ইন্টেরিয়র · ফ্লোর গ্রাইন্ডিং ও রিপেয়ার',
    descriptionEn:
      'Complete interior transformations combining custom cabinetry, acoustic ceiling lines, Italian marble or porcelain tiling, floor leveling, and low-VOC luxury paints.',
    descriptionBn:
      'ফ্লোর টাইলস, মার্বেল, গ্রানাইট, প্রিমিয়াম পেইন্ট, ফলস সিলিং ও পূর্ণাঙ্গ ইন্টেরিয়রের পাশাপাশি পুরাতন ফ্লোর রিপেয়ার, গ্রাইন্ডিং ও প্লাস্টার সমাধান।',
    deliverablesEn: [
      'Floor Grinding, Epoxy Leveling & Damp Treatment',
      'Porcelain, Marble & Granite Precision Fixing',
      'Custom Ceiling, Lighting Cove & Wall Finishes',
    ],
    deliverablesBn: [
      'ফ্লোর গ্রাইন্ডিং, লেভেলিং ও ড্যাম্প ট্রিটমেন্ট',
      'মার্বেল, গ্রানাইট ও পোরসেলিন টাইলস ফিটিং',
      'সিলিং, লাইটিং কোভ ও প্রিমিয়াম ওয়াল পেইন্ট',
    ],
    rateRange: '৳420 – ৳1,150 / sqft',
    timeline: '3–8 Weeks',
    image: COMPANY_INFO.images.interior,
  },
  {
    id: 'aluminum-steel',
    code: '04',
    category: 'fabrication',
    boqModuleKey: 'aluminumGlass',
    titleEn: 'Aluminium, Safety Glass & SS/MS Steel',
    titleBn: 'অ্যালুমিনিয়াম, সেফটি গ্লাস ও এসএস/এমএস স্টিল',
    subtitleEn: 'Curtain Wall · 10–12mm Tempered · SS 304 Railings',
    subtitleBn: 'কার্টেন ওয়াল · টেম্পার্ড গ্লাস · এসএস ৩০৪ রেলিং ও গেট',
    descriptionEn:
      'Precision-measured architectural aluminum sliding profiles, commercial curtain glass, ACP cladding, SS 304 staircase railings, and heavy MS security fabrication.',
    descriptionBn:
      'অ্যালুমিনিয়াম প্রোফাইল, স্লাইডিং উইন্ডো, ১০–১২ মিমি টেম্পার্ড সেফটি গ্লাস, এসএস ৩০৪ সিঁড়ির রেলিং, বারান্দার গ্রিল ও ইন্ডাস্ট্রিয়াল স্টিল স্ট্রাকচার।',
    deliverablesEn: [
      'Thai & Thermal-Break Aluminum Window Systems',
      '10mm–12mm Tempered Partition & Curtain Facades',
      'SS 304 & Epoxy-Primed MS Grills, Gates & Sheds',
    ],
    deliverablesBn: [
      'থাই ও থার্মাল-ব্রেক অ্যালুমিনিয়াম উইন্ডো সিস্টেম',
      '১০–১২ মিমি টেম্পার্ড গ্লাস পার্টিশন ও ফাসাদ',
      'এসএস ৩০৪ ও জং-প্রতিরোধী এমএস গ্রিল, গেট ও শেড',
    ],
    rateRange: '৳480 – ৳1,350 / sqft',
    timeline: '2–5 Weeks',
    image: COMPANY_INFO.images.steel,
  },
  {
    id: 'mep-smart',
    code: '05',
    category: 'construction',
    boqModuleKey: 'mep',
    titleEn: 'Electrical, Smart Lighting & Plumbing (MEP)',
    titleBn: 'ইলেকট্রিক্যাল, স্মার্ট লাইটিং ও প্লাম্বিং সিস্টেম',
    subtitleEn: '3-Phase DB Panels · Concealed PPR · Pressure Tested',
    subtitleBn: 'থ্রি-ফেজ ডিবি প্যানেল · কনসিল্ড পিপিআর লাইন · প্রেসার টেস্ট',
    descriptionEn:
      'Load-balanced 3-phase electrical distribution, architectural lighting automation, concealed PPR water lines, and sanitary installations tested prior to plastering.',
    descriptionBn:
      'লোড-ব্যালেন্সড থ্রি-ফেজ মেইন লাইন ও ডিবি প্যানেল, স্মার্ট হোম লাইটিং, কনসিল্ড পিপিআর প্লাম্বিং ও আধুনিক স্যানিটারি ফিটিং।',
    deliverablesEn: [
      '3-Phase Distribution Board & Earthing Safety',
      'Architectural Cove, Track & CCTV Conduiting',
      'Pressure-Tested Concealed PPR & Sanitary Lines',
    ],
    deliverablesBn: [
      'থ্রি-ফেজ ডিস্ট্রিবিউশন বোর্ড ও আর্থিং সুরক্ষা',
      'আর্কিটেকচারাল লাইটিং ও সিসিটিভি কনডুইট',
      'প্রেসার-টেস্টেড কনসিল্ড পিপিআর ও স্যানিটারি লাইন',
    ],
    rateRange: '৳230 – ৳480 / sqft',
    timeline: '2–6 Weeks',
  },
  {
    id: 'supply-amc',
    code: '06',
    category: 'supply',
    boqModuleKey: 'all',
    titleEn: 'BOQ Estimation, Material Supply & AMC',
    titleBn: 'নিখুঁত BOQ এস্টিমেশন, মালামাল সাপ্লাই ও মেইনটেন্যান্স',
    subtitleEn: 'Soil Test · Itemized Costing · Direct Site Delivery',
    subtitleBn: 'সয়েল টেস্ট · আইটেমাইজড কস্টিং · সরাসরি সাইটে সাপ্লাই',
    descriptionEn:
      'Independent geotechnical soil testing, detailed BOQ & material schedules, dealer-direct cement/rebar/tile delivery, and annual building maintenance retainers.',
    descriptionBn:
      'ডিজিটাল ল্যান্ড সার্ভে, সয়েল টেস্ট, নির্ভুল BOQ ডাটা শিট, সরাসরি ডিলার রেটে সাইটে রড-সিমেন্ট-টাইলস সাপ্লাই এবং বার্ষিক ভবন রক্ষণাবেক্ষণ চুক্তি।',
    deliverablesEn: [
      'Digital Total Station Survey & SPT Soil Report',
      'Itemized BOQ, Wastage Control & Vendor Rate Audit',
      'Annual Maintenance (AMC) & Roof Waterproofing',
    ],
    deliverablesBn: [
      'ডিজিটাল টোটাল স্টেশন সার্ভে ও সয়েল টেস্ট রিপোর্ট',
      'বিস্তারিত BOQ এবং ভেন্ডর রেট অডিট',
      'বার্ষিক মেইনটেন্যান্স (AMC) ও ছাদ ওয়াটারপ্রুফিং',
    ],
    rateRange: 'Custom / Per-Site',
    timeline: '1–2 Weeks',
  },
];

export interface SpecializedCapability {
  no: string;
  titleEn: string;
  titleBn: string;
  specEn: string;
  specBn: string;
}

export const SPECIALIZED_CAPABILITIES: SpecializedCapability[] = [
  {
    no: '01',
    titleEn: 'Land Survey & SPT Soil Investigation',
    titleBn: 'ডিজিটাল ল্যান্ড সার্ভে ও সয়েল টেস্ট',
    specEn: 'Total Station boundary mapping & borehole bearing capacity analysis',
    specBn: 'টোটাল স্টেশন বাউন্ডারি ম্যাপ ও ফাউন্ডেশনের ভারবহন ক্ষমতা বিশ্লেষণ',
  },
  {
    no: '02',
    titleEn: 'Building Renovation & Structural Repair',
    titleBn: 'পুরাতন ভবন সংস্কার ও স্ট্রাকচারাল রিপেয়ার',
    specEn: 'Column jacketing, retrofitting, layout remodeling & facade upgrade',
    specBn: 'কলাম জ্যাকেটিং, লেআউট পরিবর্তন ও ভবনের আধুনিকায়ন',
  },
  {
    no: '03',
    titleEn: 'Roof Waterproofing & Damp Treatment',
    titleBn: 'ছাদ ও দেয়ালের ওয়াটারপ্রুফিং ও ড্যাম্প ট্রিটমেন্ট',
    specEn: 'Elastomeric membrane coating, heat insulation & chemical grouting',
    specBn: 'ইলাস্টোমেরিক মেমব্রেন কোটিং, হিট ইনস্যুলেশন ও কেমিক্যাল গ্রাউটিং',
  },
  {
    no: '04',
    titleEn: 'Industrial Floor Grinding & Epoxy',
    titleBn: 'ইন্ডাস্ট্রিয়াল ফ্লোর গ্রাইন্ডিং ও ইপোক্সি',
    specEn: 'Heavy-duty warehouse self-leveling epoxy & mirror concrete polishing',
    specBn: 'ফ্যাক্টরি ও শোরুমের জন্য হেভি-ডিউটি ইপোক্সি ও ফ্লোর পলিশিং',
  },
  {
    no: '05',
    titleEn: 'Verified 11-Trade Skilled Crew Supply',
    titleBn: '১১ ট্রেডের দক্ষ মিস্ত্রী ও টেকনিশিয়ান',
    specEn: 'Masons, tile setters, electricians, plumbers, welders & aluminum fitters',
    specBn: 'রাজমিস্ত্রী, টাইলস, পেইন্ট, ইলেকট্রিক্যাল, প্লাম্বিং ও ওয়েল্ডিং দল',
  },
  {
    no: '06',
    titleEn: 'Annual Building Maintenance (AMC)',
    titleBn: 'বার্ষিক ভবন রক্ষণাবেক্ষণ চুক্তি (AMC)',
    specEn: 'Scheduled monthly MEP, plumbing, waterproofing & facade upkeep',
    specBn: 'অফিস, ব্যাংক ও অ্যাপার্টমেন্টের নিয়মিত মাসিক মেইনটেন্যান্স সেবা',
  },
];

export type ProjectCategory = 'all' | 'residential' | 'commercial' | 'fabrication';

export interface PortfolioProject {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  titleEn: string;
  titleBn: string;
  locationEn: string;
  locationBn: string;
  year: string;
  areaSqft: number;
  floors: number;
  duration: string;
  scopeSummaryEn: string;
  scopeSummaryBn: string;
  challengeEn: string;
  challengeBn: string;
  engineeringHighlightsEn: string[];
  engineeringHighlightsBn: string[];
  image: string;
  boqPreset: {
    areaPerFloorSqft: number;
    floors: number;
    tier: 'economy' | 'standard' | 'luxury';
  };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'uttara-residences',
    category: 'residential',
    titleEn: 'Sector-08 Contemporary Multi-Story Residence',
    titleBn: 'সেক্টর-০৮ আধুনিক মাল্টি-স্টোরি আবাসিক ভবন',
    locationEn: 'Uttara Sector-08, Dhaka',
    locationBn: 'উত্তরা সেক্টর-০৮, ঢাকা',
    year: '2025',
    areaSqft: 9600,
    floors: 6,
    duration: '14 Months',
    scopeSummaryEn: 'Architecture, RAJUK ECPS Approval, Civil Structure & Exterior Facade',
    scopeSummaryBn: 'আর্কিটেকচার, রাজউক অনুমোদন, সিভিল স্ট্রাকচার ও এক্সটেরিয়র ফাসাদ',
    challengeEn:
      'Delivering deep thermal sun-shading on a west-facing urban plot while maximizing floor efficiency and keeping structural steel variance within 1.5% of BOQ.',
    challengeBn:
      'পশ্চিমমুখী প্লটে প্রাকৃতিক আলো-বাতাস নিশ্চিত করে তাপ নিয়ন্ত্রণ এবং নির্ধারিত BOQ-এর ১.৫% সীমার মধ্যে রড-সিমেন্ট ব্যয় ধরে রাখা।',
    engineeringHighlightsEn: [
      'Borehole SPT soil verification & pile-cap foundation supervision',
      '60-grade rebar batch inspection with 28-day concrete cylinder testing',
      'Custom timber-toned aluminum louvers & tempered glass balconies',
    ],
    engineeringHighlightsBn: [
      'সয়েল টেস্ট ও পাইল-ক্যাপ ফাউন্ডেশনের নিবিড় তদারকি',
      '৬০-গ্রেড রড চেকিং ও ২৮-দিনের কংক্রিট সিলিন্ডার টেস্ট',
      'উড-টোনড অ্যালুমিনিয়াম লুভার ও টেম্পার্ড গ্লাস ব্যালকনি',
    ],
    image: COMPANY_INFO.images.residence,
    boqPreset: { areaPerFloorSqft: 1600, floors: 6, tier: 'luxury' },
  },
  {
    id: 'commercial-curtain-plaza',
    category: 'commercial',
    titleEn: 'Corporate Glass Atrium & Office Facade',
    titleBn: 'কর্পোরেট গ্লাস অ্যাট্রিয়াম ও অফিস ফাসাদ',
    locationEn: 'Airport Road Corridor, Dhaka',
    locationBn: 'এয়ারপোর্ট রোড করিডোর, ঢাকা',
    year: '2025',
    areaSqft: 14400,
    floors: 4,
    duration: '7 Months',
    scopeSummaryEn: 'Curtain Wall Glazing, Travertine Podium & 3-Phase MEP',
    scopeSummaryBn: 'কার্টেন ওয়াল গ্লেজিং, স্টোন ক্ল্যাডিং ও থ্রি-ফেজ ইলেকট্রিক্যাল',
    challengeEn:
      'Executing high-altitude structural glazing and storm-sealed aluminum mullions on an active commercial corridor without disrupting ground-floor retail access.',
    challengeBn:
      'ব্যস্ত বাণিজ্যিক এলাকায় নিচতলার চলাচল স্বাভাবিক রেখে উচ্চতায় স্ট্রাকচারাল কার্টেন গ্লাস ও ওয়াটারটাইট অ্যালুমিনিয়াম ফ্রেমিং স্থাপন।',
    engineeringHighlightsEn: [
      '12mm reflective tempered double-glazed acoustic facade panels',
      'Thermal-break anodized aluminum mullions with weather silicone',
      'Balanced 3-phase main distribution panels & architectural uplighting',
    ],
    engineeringHighlightsBn: [
      '১২ মিমি রিফ্লেক্টিভ টেম্পার্ড ডাবল-গ্লেজড অ্যাকুস্টিক প্যানেল',
      'থার্মাল-ব্রেক অ্যানোডাইজড অ্যালুমিনিয়াম ও ওয়েদার সিলিং',
      'থ্রি-ফেজ মেইন ডিস্ট্রিবিউশন প্যানেল ও আর্কিটেকচারাল লাইটিং',
    ],
    image: COMPANY_INFO.images.commercial,
    boqPreset: { areaPerFloorSqft: 3600, floors: 4, tier: 'luxury' },
  },
  {
    id: 'bashundhara-interior',
    category: 'residential',
    titleEn: 'Bashundhara R/A Duplex Marble & Interior Fit-Out',
    titleBn: 'বসুন্ধরা আবাসিক ডুপ্লেক্স মার্বেল ও ইন্টেরিয়র',
    locationEn: 'Bashundhara R/A, Block-D, Dhaka',
    locationBn: 'বসুন্ধরা আ/এ, ব্লক-ডি, ঢাকা',
    year: '2024',
    areaSqft: 3400,
    floors: 2,
    duration: '10 Weeks',
    scopeSummaryEn: 'Italian Marble Tiling, Acoustic Ceiling, Lighting & Custom Woodwork',
    scopeSummaryBn: 'মার্বেল ফ্লোরিং, অ্যাকুস্টিক সিলিং, কোভ লাইটিং ও কাস্টম ক্যাবিনেট্রি',
    challengeEn:
      'Completing precision floor grinding, concealed MEP rewiring, and seamless marble book-matching inside an occupied luxury duplex within a strict 10-week window.',
    challengeBn:
      'মাত্র ১০ সপ্তাহের মধ্যে ডুপ্লেক্স বাসায় কনসিল্ড ওয়্যারিং, ফ্লোর গ্রাইন্ডিং এবং নিখুঁত জয়েন্ট-ফ্রি মার্বেল পলিশিং সম্পন্ন করা।',
    engineeringHighlightsEn: [
      'Laser-leveled floor screed & mirror-polished marble installation',
      'Recessed architectural warm LED coves & concealed AC ducting',
      'Low-VOC washable matte finish & damp-proof primer system',
    ],
    engineeringHighlightsBn: [
      'লেজার-লেভেলড ফ্লোর স্ক্রিড ও মিরর-পলিশ মার্বেল ফিটিং',
      'আর্কিটেকচারাল ওয়ার্ম এলইডি কোভ ও কনসিল্ড এসি ডাক্টিং',
      'লো-ভিওসি ওয়াশেবল ম্যাট পেইন্ট ও ড্যাম্প-প্রুফ প্রাইমার',
    ],
    image: COMPANY_INFO.images.interior,
    boqPreset: { areaPerFloorSqft: 1700, floors: 2, tier: 'luxury' },
  },
  {
    id: 'gazipur-steel-works',
    category: 'fabrication',
    titleEn: 'Gazipur Structural Steel Shed & SS 304 Staircase',
    titleBn: 'গাজীপুর স্টিল স্ট্রাকচার শেড ও এসএস ৩০৪ সিঁড়ি',
    locationEn: 'Tongi – Gazipur Industrial Belt',
    locationBn: 'টঙ্গী – গাজীপুর শিল্পাঞ্চল',
    year: '2024',
    areaSqft: 6800,
    floors: 1,
    duration: '8 Weeks',
    scopeSummaryEn: 'MS Truss Fabrication, Epoxy Floor Polish & SS 304 Safety Railings',
    scopeSummaryBn: 'এমএস ট্রাস ফ্যাব্রিকেশন, ইপোক্সি ফ্লোর ও এসএস ৩০৪ রেলিং',
    challengeEn:
      'Delivering long-span industrial truss stiffness and heavy-load warehouse flooring with anti-corrosion epoxy protection ahead of monsoon season.',
    challengeBn:
      'বর্ষা মৌসুমের আগেই দীর্ঘ-স্প্যান ইন্ডাস্ট্রিয়াল স্টিল শেড, জং-প্রতিরোধী প্রাইমার ও হেভি-লোড ইপোক্সি ফ্লোর হস্তান্তর।',
    engineeringHighlightsEn: [
      'Verified MS steel gauge & double-coat anti-rust epoxy priming',
      'Brushed SS 304 staircase railings with 10mm toughened glass',
      'Diamond-ground industrial floor slab with dust-proof sealer',
    ],
    engineeringHighlightsBn: [
      'যাচাইকৃত এমএস স্টিল গেজ ও ডাবল-কোট অ্যান্টি-রাস্ট প্রাইমার',
      'ব্রাশড এসএস ৩০৪ সিঁড়ির রেলিং ও ১০ মিমি টাফেন্ড গ্লাস',
      'ডায়মন্ড-গ্রাউন্ড ইন্ডাস্ট্রিয়াল ফ্লোর ও ডাস্ট-প্রুফ সিলার',
    ],
    image: COMPANY_INFO.images.steel,
    boqPreset: { areaPerFloorSqft: 6800, floors: 1, tier: 'standard' },
  },
];

export interface ProcessStep {
  step: string;
  titleEn: string;
  titleBn: string;
  durationEn: string;
  durationBn: string;
  detailEn: string;
  detailBn: string;
}

export const DELIVERY_PROCESS: ProcessStep[] = [
  {
    step: '01',
    titleEn: 'Site Visit & Technical Survey',
    titleBn: 'সাইট ভিজিট ও কারিগরি সার্ভে',
    durationEn: 'Day 01 – 03',
    durationBn: 'দিন ০১ – ০৩',
    detailEn:
      'On-site plot measurement, soil/structural condition check, and client requirement briefing at your property in Dhaka or Gazipur.',
    detailBn:
      'সরাসরি প্রজেক্ট সাইটে গিয়ে জমির মাপ, কাঠামোগত অবস্থা যাচাই এবং ক্লায়েন্টের চাহিদা অনুযায়ী প্রাথমিক ব্রিফ গ্রহণ।',
  },
  {
    step: '02',
    titleEn: '2D/3D Design & Itemized BOQ',
    titleBn: '২ডি/৩ডি ডিজাইন ও বিস্তারিত BOQ',
    durationEn: 'Week 01 – 03',
    durationBn: 'সপ্তাহ ০১ – ০৩',
    detailEn:
      'Transparent Bill of Quantities (BOQ), material brand schedule, and fixed milestone pricing signed off before work begins.',
    detailBn:
      'প্রতিটি আইটেমের মাপ, মালামালের ব্র্যান্ড ও মাইলস্টোন পেমেন্ট শিডিউলসহ স্বচ্ছ BOQ এবং চূড়ান্ত কোটেশন হস্তান্তর।',
  },
  {
    step: '03',
    titleEn: 'Supervised Execution & QA',
    titleBn: 'সরাসরি তদারকি ও গুণগত মান যাচাই',
    durationEn: 'Execution Phase',
    durationBn: 'নির্মাণ ধাপ',
    detailEn:
      'Dedicated civil engineer oversight, 11-trade skilled crews, challan weight checks, and weekly photo progress updates.',
    detailBn:
      'সিভিল ইঞ্জিনিয়ারের তত্ত্বাবধানে ১১ ট্রেডের দক্ষ মিস্ত্রী দল, মালামালের চালান যাচাই এবং নিয়মিত সাইট অগ্রগতি রিপোর্ট।',
  },
  {
    step: '04',
    titleEn: 'Measured Handover & Support',
    titleBn: 'মেজারমেন্ট যাচাই ও হস্তান্তর',
    durationEn: 'Final Sign-Off',
    durationBn: 'চূড়ান্ত হস্তান্তর',
    detailEn:
      'As-built measurement verification, pressure & load testing, final finishing inspection, and ongoing maintenance support.',
    detailBn:
      'মেজারমেন্ট বুক অনুযায়ী চূড়ান্ত হিসাব, ইলেকট্রিক্যাল-প্লাম্বিং টেস্টিং এবং প্রজেক্ট পরবর্তী রক্ষণাবেক্ষণ সহায়তা।',
  },
];

export interface LeadershipProfile {
  nameEn: string;
  nameBn: string;
  roleEn: string;
  roleBn: string;
  credentials: string;
  bioEn: string;
  bioBn: string;
  image?: string;
}

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    nameEn: 'Janab Babul Saheb',
    nameBn: 'জনাব বাবুল সাহেব',
    roleEn: 'Founder & Chief Executive Officer',
    roleBn: 'প্রতিষ্ঠাতা ও প্রধান নির্বাহী (Founder & CEO)',
    credentials: 'Leading Babul Engineering Since 2007 · Dhaka',
    bioEn:
      'Established Babul Engineering in 2007 with a commitment to honest materials, dependable craftsmanship, and long-term client relationships across Uttara and greater Dhaka.',
    bioBn:
      '২০০৭ সালে সততা, মানসম্মত নির্মাণ সামগ্রী এবং ক্লায়েন্টের সাথে দীর্ঘমেয়াদি আস্থার অঙ্গীকার নিয়ে বাবুল ইঞ্জিনিয়ারিং প্রতিষ্ঠা করেন।',
  },
  {
    nameEn: 'MD Sakib Miah',
    nameBn: 'মো. সাকিব মিয়া',
    roleEn: 'Engineering & Operations Lead',
    roleBn: 'ইঞ্জিনিয়ারিং ও অপারেশনস লিড',
    credentials: 'Diploma Engineer (Civil) · Estimation, Design & Site QA',
    bioEn:
      'Oversees technical estimation, itemized BOQ accuracy, structural site checklists, vendor quality verification, and multi-trade project coordination.',
    bioBn:
      'প্রজেক্টের নিখুঁত মাপ, বিস্তারিত BOQ, সাইট সুপারভিশন, মালামালের মান যাচাই এবং ১১ ট্রেডের কারিগরি টিম পরিচালনা ও সমন্বয় করেন।',
    image: COMPANY_INFO.images.leadPortrait,
  },
];
