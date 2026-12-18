export type DivisionCode = '01' | '02' | '03' | '04' | '05';

export interface BusinessDivision {
  code: DivisionCode;
  name: string;
  nameBn: string;
  scopeSummary: string;
  deliveryModel: string;
}

export interface ServiceItem {
  code: string;
  divisionCode: DivisionCode;
  divisionLabel: string;
  title: string;
  titleBn: string;
  category: 'Core Engineering' | 'Finishing & Fabrication' | 'Supply & Alliances';
  summary: string;
  deliverables: string[];
  rateGuide: string;
  sakibRole: string;
  image?: string;
}

export interface NewServiceItem {
  no: string;
  title: string;
  titleBn: string;
  executionModel: string;
  targetSegment: string;
  revenueType: string;
}

export interface TwelveMonthGoal {
  no: string;
  area: string;
  areaBn: string;
  goal: string;
}

export interface OrgDepartment {
  id: string;
  title: string;
  titleBn: string;
  lead: string;
  scope: string[];
}

export interface ApprovalMatrixRow {
  workArea: string;
  sakibRole: string;
  finalApproval: string;
}

export interface RbacTier {
  level: 'Tier 01 · Public' | 'Tier 02 · Internal' | 'Tier 03 · Restricted';
  labelBn: string;
  audience: string;
  items: string[];
}

export interface ClientWorkflowStep {
  step: string;
  title: string;
  titleBn: string;
  owner: string;
  deliverable: string;
}

export interface DocumentCategoryGroup {
  code: string;
  category: string;
  categoryBn: string;
  documents: string[];
}

export interface SetupBudgetItem {
  no: string;
  item: string;
  itemBn: string;
  amountBdt: number;
  notes: string;
}

export interface BudgetLine {
  category: string;
  categoryBn: string;
  monthlyBdt: number;
  notes: string;
}

export interface SalaryStage {
  stage: string;
  period: string;
  focus: string;
  reviewBasis: string;
  noteBn: string;
}

export interface GanttTrack {
  activity: string;
  activityBn: string;
  phase: 'Phase 01' | 'Phase 02' | 'Phase 03';
  startWeek: number; // 1-12
  endWeek: number; // 1-12
  owner: string;
}

export interface TeamRole {
  id: string;
  title: string;
  titleBn: string;
  holder: string;
  department: string;
  reportsTo: string;
  monthlyBudgetBdt: number;
  status: 'Active' | 'Hiring Priority' | 'On-Call Syndicate';
  responsibilities: string[];
  approvalAuthority: string;
}

export interface RoadmapPhase {
  phase: string;
  timeframe: string;
  title: string;
  titleBn: string;
  objectives: string[];
  deliverables: string[];
  revenueTarget: string;
}

export interface RiskRegisterItem {
  id: string;
  risk: string;
  riskBn: string;
  category: 'Financial' | 'Technical' | 'Commercial' | 'Operational' | 'Compliance';
  probability: number; // 1-5
  impact: number; // 1-5
  mitigation: string;
  owner: string;
}

export interface SupplierCategory {
  code: string;
  category: string;
  categoryBn: string;
  items: string;
  procurementNote: string;
}

export interface PartnershipModel {
  code: string;
  title: string;
  titleBn: string;
  description: string;
  benefit: string;
}

export interface ReportingCadence {
  cadence: 'Daily Site & Operations Report' | 'Weekly Management Review (30–60 min)' | 'Monthly Executive Review';
  titleBn: string;
  owner: string;
  items: string[];
}

export interface ComplianceItem {
  code: string;
  title: string;
  titleBn: string;
  requirement: string;
  verificationNote: string;
}

export interface First30DayWeek {
  week: string;
  title: string;
  titleBn: string;
  tasks: string[];
}

export interface DecisionTrackerItem {
  id: string;
  title: string;
  titleBn: string;
  defaultStatus: 'Pending Review' | 'Approved' | 'Deferred';
}

export const COMPANY_PROFILE = {
  nameBn: 'বাবুল ইঞ্জিনিয়ারিং',
  nameEn: 'BABUL ENGINEERING',
  since: 'SINCE : 2007',
  tagline: 'Exclusive Engineering Solution',
  completeTagline: 'আপনার বিল্ডিংয়ের সকল সমাধান, এক ঠিকানায়',
  pillars: 'ARCHITECTURE | CONSTRUCTION | INTERIOR',
  hotline: '01805 853 261',
  email: 'babulengineering20@gmail.com',
  office:
    'Room 11, Level-07, Polwel Carnation Shopping Centre, Sector-08, Uttara, Abdullahpur, Dhaka-1230.',
  serviceArea: 'উত্তরা, গাজীপুর, মিরপুর, বসুন্ধরা, ঢাকা এবং ক্রমান্বয়ে দেশব্যাপী',
  heroImage: '/src/assets/images/hero_babul_architecture_1797103168682.jpg',
  sakibPortrait: '/src/assets/images/portrait_sakib_engineer_1797103169119.jpg',
  interiorImage: '/src/assets/images/service_interior_finish_1797103168873.jpg',
  steelImage: '/src/assets/images/service_steel_aluminum_1797103169631.jpg',
};

export const SAKIB_CHARTER = {
  name: 'MD Sakib Miah',
  qualification: 'Diploma Engineer (Civil)',
  currentDesignation: 'Estimation, Design & Site Engineer',
  proposedDesignation: 'Advisor to Founder & CEO · Engineering & Operations Lead',
  titleLine1: 'MD Sakib Miah',
  titleLine2: 'Advisor to Founder & CEO',
  titleLine3: 'Engineering & Operations Lead',
  companyLine: 'BABUL ENGINEERING',
  reportingLine: 'Directly under Founder & CEO — জনাব বাবুল সাহেব (Monthly Report to Chairman)',
  startingSalaryBdt: 15000,
  governanceNote:
    'প্রতিষ্ঠানের মালিকানা, চূড়ান্ত অনুমোদন ও সর্বোচ্চ সিদ্ধান্ত থাকবে ফাউন্ডার ও সিইও জনাব বাবুল সাহেবের হাতে। কোম্পানির অভিভাবক হিসেবে চেয়ারম্যান (ম্যাডাম) মাসে একবার সার্বিক রিপোর্ট, আর্থিক স্বচ্ছতা এবং বড় জমি, বিনিয়োগ ও পার্টনারশিপের বিষয়ে সম্মতি প্রদান করবেন। তাঁদের সরাসরি আস্থা ও লিখিত Delegation of Authority (DOA)-এর অধীনে MD Sakib Miah দৈনন্দিন ইঞ্জিনিয়ারিং, এস্টিমেশন, সাইট তদারকি ও টিম পরিচালনা করবেন।',
  approvalRule:
    'প্রতিটি প্রজেক্টের মাপ, BOQ, কোটেশন, মালামাল চাহিদা ও বিলিং যাচাই MD Sakib Miah-এর মাধ্যমে প্রস্তুত হয়ে ফাউন্ডার ও সিইও জনাব বাবুল সাহেবের চূড়ান্ত অনুমোদনে কার্যকর হবে; আর বড় জমি, বড় বিনিয়োগ ও বড় পার্টনারশিপ চেয়ারম্যান (ম্যাডাম)-এর সম্মতিসহ সম্পন্ন হবে।',
};

export interface ExecutiveTriadMember {
  id: 'founder-ceo' | 'chairman' | 'advisor-lead';
  badge: string;
  roleTitle: string;
  personLabel: string;
  subtitle: string;
  summaryPoints: string[];
  authorityTag: string;
}

export const EXECUTIVE_GOVERNANCE_TRIAD: ExecutiveTriadMember[] = [
  {
    id: 'founder-ceo',
    badge: '01 · Ownership & Final Authority',
    roleTitle: 'Founder & CEO — জনাব বাবুল সাহেব',
    personLabel: 'Proprietor & Chief Executive Officer',
    subtitle: 'কোম্পানির প্রতিষ্ঠাতা, মালিক ও সর্বোচ্চ সিদ্ধান্তদাতা',
    summaryPoints: [
      'কোম্পানির পূর্ণ মালিকানা ও প্রতিটি চূড়ান্ত সিদ্ধান্ত জনাব বাবুল সাহেবের হাতে সংরক্ষিত।',
      'টাকা ছাড়, বড় চুক্তি, বড় প্রজেক্ট ও নতুন পার্টনারশিপ তাঁর অনুমোদন ছাড়া হবে না।',
      'প্রতিষ্ঠানের ভিশন, ক্লায়েন্ট আস্থা ও কৌশলগত দিকনির্দেশনা প্রদান।',
    ],
    authorityTag: '100% Ownership · Final Sign-Off on Finance, Contracts & Partnerships',
  },
  {
    id: 'chairman',
    badge: '02 · Guardian & Monthly Oversight',
    roleTitle: 'Chairman — ম্যাডাম',
    personLabel: 'Company Guardian & Board Chair',
    subtitle: 'প্রতিষ্ঠানের অভিভাবক ও নীতিগত আস্থার প্রতীক',
    summaryPoints: [
      'রোজকার সাইটের কাজে নয়—মাসে একবার সার্বিক অগ্রগতি ও টাকার হিসাব পর্যবেক্ষণ করবেন।',
      'কোম্পানি সঠিক পথে যাচ্ছে কিনা এবং পারিবারিক দৃষ্টিভঙ্গি থেকে সিদ্ধান্ত ঠিক আছে কিনা তা দেখবেন।',
      'বড় কোনো জমি, বড় ইনভেস্টমেন্ট ও বড় পার্টনারশিপে ম্যাডামের সম্মতি থাকলে সবাই নিশ্চিন্ত থাকবে।',
    ],
    authorityTag: 'Monthly Executive Report · Concurrence on Major Land, Investment & JV',
  },
  {
    id: 'advisor-lead',
    badge: '03 · Execution & Operations Command',
    roleTitle: 'MD Sakib Miah',
    personLabel: 'Advisor to Founder & CEO · Engineering & Operations Lead',
    subtitle: 'BABUL ENGINEERING · Diploma Engineer (Civil)',
    summaryPoints: [
      'ফাউন্ডার ও সিইও জনাব বাবুল সাহেবের সরাসরি পরামর্শক ও অপারেশনস লিড হিসেবে দায়িত্ব পালন।',
      'আর্কিটেকচার, নির্মাণ, ইন্টেরিয়র, সাপ্লাই ও ১১ ট্রেডের মিস্ত্রী টিমকে এক সুতোয় পরিচালনা।',
      'BOQ, এস্টিমেশন, সাইট কোয়ালিটি এবং সাপ্তাহিক ও মাসিক রিপোর্ট প্রস্তুত করে জমা দেওয়া।',
    ],
    authorityTag: 'DOA Operational Execution · Technical Verification · Monthly Report Prep',
  },
];

export interface CompanyValuesAndSlogans {
  coreSloganBn: string;
  coreSloganSubEn: string;
  ethicsStatement: string;
  philosophyPillars: Array<{
    no: string;
    titleBn: string;
    detailBn: string;
  }>;
  teamSlogans: Array<{
    code: string;
    teamNameBn: string;
    teamRoleEn: string;
    sloganBn: string;
    commitmentBn: string;
  }>;
}

export const COMPANY_VALUES_AND_SLOGANS: CompanyValuesAndSlogans = {
  coreSloganBn: '“আমরা কথায় নয়, কাজে বিশ্বাসী”',
  coreSloganSubEn: 'Action Over Words · Earning Trust Through Positive Delivery',
  ethicsStatement:
    'আমাদের প্রতিটি কাজ হবে ইতিবাচক ও নীতিবান। আমরা কখনোই নেতিবাচক বা অনৈতিক পদ্ধতিতে যাবো না। সৎ কর্ম, নিখুঁত ডেলিভারি, উৎসাহ ও অনুপ্রেরণার মধ্য দিয়ে আমরা ক্লায়েন্ট ও মানুষের চিরস্থায়ী বিশ্বাস অর্জন করবো।',
  philosophyPillars: [
    {
      no: '০১',
      titleBn: 'ইতিবাচক ও সৎ কর্মপন্থা',
      detailBn: 'আমাদের প্রতিটি পদক্ষেপ হবে গঠনমূলক ও স্বচ্ছ—কোনো নেতিবাচক বা অনৈতিক পথে আমরা কখনোই পা বাড়াবো না।',
    },
    {
      no: '০২',
      titleBn: 'মান ও প্রতিশ্রুতি দিয়ে বিশ্বাস অর্জন',
      detailBn: 'প্রতিটি মাপ, BOQ, মালামাল ও হস্তান্তরে সৎ থাকার মাধ্যমে ক্লায়েন্ট, ভেন্ডর ও অংশীদারদের পূর্ণ আস্থা অর্জন করবো।',
    },
    {
      no: '০৩',
      titleBn: 'উৎসাহ ও অনুপ্রেরণায় সম্মিলিত অগ্রযাত্রা',
      detailBn: 'ভয় বা চাপ নয়—পরস্পরকে সম্মান, উৎসাহ ও অনুপ্রেরণা দিয়ে পুরো টিমকে সাথে নিয়ে সামনে এগিয়ে যাবো।',
    },
  ],
  teamSlogans: [
    {
      code: '01',
      teamNameBn: 'মার্কেটিং ও বিজনেস ডেভেলপমেন্ট টিমের স্লোগান',
      teamRoleEn: 'Marketing, Client Outreach & Growth Team',
      sloganBn: '“আমরা পারবো, আমরাই করে দেখাবো — আমাদের প্রচেষ্টাই আমাদের উন্নতি।”',
      commitmentBn:
        'প্রতিটি ক্লায়েন্ট যোগাযোগ, সাইট ভিজিট ও কর্পোরেট প্রপোজালে ইতিবাচক মনোভাব, দৃঢ় আত্মবিশ্বাস এবং সৎ ও নিরলস প্রচেষ্টার মাধ্যমে বাবুল ইঞ্জিনিয়ারিংয়ের সাফল্য নিশ্চিত করা।',
    },
    {
      code: '02',
      teamNameBn: 'ইঞ্জিনিয়ার ও ওয়ার্কার্স টিমের স্লোগান',
      teamRoleEn: 'Engineers, Site Supervisors & 11-Trade Workers Team',
      sloganBn: '“আমরা আমাদের সর্বোচ্চটা দেবো — সম্মিলিত প্রচেষ্টায় আমরা এগিয়ে যাবো।”',
      commitmentBn:
        'প্রতিটি ড্রয়িং, এস্টিমেশন, সাইট সুপারভিশন এবং ১১ ট্রেডের মিস্ত্রী-টেকনিশিয়ানের নিখুঁত শ্রম ও দলগত শৃঙ্খলায় বাবুল ইঞ্জিনিয়ারিংকে উৎকর্ষের শিখরে পৌঁছে দেওয়া।',
    },
  ],
};

export const TWELVE_MONTH_GOALS: TwelveMonthGoal[] = [
  { no: '০১', area: 'Company Positioning', areaBn: 'প্রতিষ্ঠানের পরিচিতি', goal: 'একটি সুসংগঠিত ইঞ্জিনিয়ারিং, কনস্ট্রাকশন, ইন্টেরিয়র ও সাপ্লাই কোম্পানি হিসেবে প্রতিষ্ঠা' },
  { no: '০২', area: 'Service Standardization', areaBn: 'সার্ভিস স্ট্যান্ডার্ড', goal: 'মূল ৮টি সার্ভিস ও নতুন ১২টি সার্ভিসের জন্য লিখিত SOP ও রেট গাইডলাইন তৈরি' },
  { no: '০৩', area: 'Organization Structure', areaBn: 'সাংগঠনিক কাঠামো', goal: 'কাজ ও প্রজেক্ট বৃদ্ধি অনুযায়ী ধাপে ধাপে ৬টি বিভাগে দক্ষ টিম গড়ে তোলা' },
  { no: '০৪', area: 'Estimation & BOQ System', areaBn: 'এস্টিমেশন ও BOQ', goal: 'নির্ভুল BOQ, ডাটা শিট ও প্রজেক্ট কস্টিং সিস্টেম চালু করা' },
  { no: '০৫', area: 'Digital Management', areaBn: 'ডিজিটাল ব্যবস্থাপনা', goal: 'কোটেশন, রিপোর্টিং, ফলোআপ ও ডকুমেন্টেশনে আধুনিক ডিজিটাল সিস্টেম ব্যবহার' },
  { no: '০৬', area: 'Client Pipeline', areaBn: 'ক্লায়েন্ট পাইপলাইন', goal: 'উত্তরা, গাজীপুর ও ঢাকায় নিয়মিত লিড, কোটেশন ও প্রজেক্ট প্রবাহ তৈরি করা' },
  { no: '০৭', area: 'Vendor & Supply Network', areaBn: 'ভেন্ডর ও সাপ্লাই চেইন', goal: 'রড, সিমেন্ট, টাইলস, অ্যালুমিনিয়াম ও এসএস ভেন্ডরদের নির্ভরযোগ্য ডাটাবেস তৈরি' },
  { no: '০৮', area: 'Labor & Technician Network', areaBn: 'মিস্ত্রী ও টেকনিশিয়ান', goal: '১১টি ট্রেডের দক্ষ মিস্ত্রী ও সাব-কন্ট্রাক্টরদের নিয়মিত রোস্টার তৈরি' },
  { no: '০৯', area: 'Financial Discipline', areaBn: 'আর্থিক শৃঙ্খলা', goal: 'প্রজেক্ট-ভিত্তিক ক্যাশফ্লো, বাজেট, প্রফিট-লস ও মাইলস্টোন পেমেন্ট নিয়ন্ত্রণ' },
  { no: '১০', area: 'Quality Assurance', areaBn: 'কাজের মান', goal: 'প্রতিটি ধাপে চেকলিস্ট ও সাইট সুপারভিশনের মাধ্যমে নির্ভুল ডেলিভারি নিশ্চিত করা' },
  { no: '১১', area: 'Partnership Development', areaBn: 'পার্টনারশিপ', goal: 'ডেভেলপার, আর্কিটেকচার ফার্ম ও কর্পোরেট প্রতিষ্ঠানের সাথে দীর্ঘমেয়াদি চুক্তি' },
  { no: '১২', area: 'Leadership Development', areaBn: 'নেতৃত্ব কাঠামো', goal: 'প্রাথমিক ভিত্তি থেকে স্বচ্ছ ও জবাবদিহিমূলক ম্যানেজমেন্ট সিস্টেম প্রতিষ্ঠা' },
];

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    code: '01',
    name: 'Architecture & Engineering Division',
    nameBn: 'আর্কিটেকচার ও ইঞ্জিনিয়ারিং বিভাগ',
    scopeSummary: 'আর্কিটেকচারাল ডিজাইন, 2D/3D, রাজউক/পৌরসভা অনুমোদন, ল্যান্ড সার্ভে, সয়েল টেস্ট, এস্টিমেশন ও BOQ',
    deliveryModel: 'In-House Lead + Registered Panel Consultant',
  },
  {
    code: '02',
    name: 'Construction & Project Management Division',
    nameBn: 'কনস্ট্রাকশন ও প্রজেক্ট ম্যানেজমেন্ট বিভাগ',
    scopeSummary: 'নতুন ভবন নির্মাণ, সাইট সুপারভিশন, রেনোভেশন, স্ট্রাকচারাল রিপেয়ার ও টার্নকি প্রজেক্ট ডেলিভারি',
    deliveryModel: 'In-House Supervision + Verified Trade Crew',
  },
  {
    code: '03',
    name: 'Interior & Finishing Division',
    nameBn: 'ইন্টেরিয়র ও ফিনিশিং বিভাগ',
    scopeSummary: 'ফ্লোর টাইলস, মার্বেল, গ্রানাইট, ফ্লোর রিপেয়ার, গ্রাইন্ডিং, প্লাস্টার, পেইন্টিং ও কমার্শিয়াল-রেসিডেনশিয়াল ইন্টেরিয়র',
    deliveryModel: 'Fast-Cash Execution Unit (15–45 Days)',
  },
  {
    code: '04',
    name: 'Technical Installation & Fabrication Division',
    nameBn: 'টেকনিক্যাল ইনস্টলেশন ও ফ্যাব্রিকেশন বিভাগ',
    scopeSummary: 'অ্যালুমিনিয়াম ও গ্লাস সল্যুশন, ইলেকট্রিক্যাল ও প্লাম্বিং, এসএস/এমএস গ্রিল, সিঁড়ির রেলিং ও স্টিল ফ্যাব্রিকেশন',
    deliveryModel: 'Precision Measurement & Gauge Verification',
  },
  {
    code: '05',
    name: 'Procurement, Supply & Partnership Division',
    nameBn: 'প্রকিউরমেন্ট, সাপ্লাই ও পার্টনারশিপ বিভাগ',
    scopeSummary: 'নির্মাণ মালামাল সাপ্লাই, দক্ষ লেবার-মিস্ত্রী কনট্রাক্ট, অ্যানুয়াল মেইনটেন্যান্স (AMC) ও কর্পোরেট পার্টনারশিপ',
    deliveryModel: 'Dealer Rate Lock + B2B Subcontracting',
  },
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    code: '০১',
    divisionCode: '01',
    divisionLabel: 'Division 01 · Architecture & Engineering',
    title: 'Architecture Design & Plan Approval',
    titleBn: 'আর্কিটেকচার ডিজাইন ও প্ল্যান অনুমোদন',
    category: 'Core Engineering',
    summary:
      'আধুনিক ডিজাইন, 3D ভিউ, আর রাজউক / পৌরসভার প্ল্যান অনুমোদন সহায়তা। ক্লায়েন্টের সাথে সম্পর্ক গড়ার প্রথম ধাপ।',
    deliverables: [
      '2D Floor Plan & Working Drawing',
      '3D Exterior Facade & Concept View',
      'RAJUK / Paurashava Sheet & Approval Liaison',
    ],
    rateGuide: '৳12 – ৳28 / sqft (Design Package)',
    sakibRole: 'প্রাথমিক ক্লায়েন্ট ব্রিফ গ্রহণ, 2D লেআউট তৈরি ও অনুমোদনের ডকুমেন্ট সমন্বয়।',
  },
  {
    code: '০২',
    divisionCode: '01',
    divisionLabel: 'Division 01 · Architecture & Engineering',
    title: 'Land Survey & Soil Test',
    titleBn: 'ল্যান্ড সার্ভে ও সয়েল টেস্ট',
    category: 'Core Engineering',
    summary:
      'জমি মাপা, বাউন্ডারি নির্ধারণ, টপোগ্রাফিক সার্ভে এবং মাটির ভারবহন ক্ষমতার জন্য নিখুঁত সয়েল টেস্ট ও রিপোর্ট বিশ্লেষণ।',
    deliverables: [
      'Digital Total Station Survey',
      'Borehole SPT Soil Investigation Report',
      'Foundation Bearing Capacity Summary',
    ],
    rateGuide: '৳18,000 – ৳45,000 / site',
    sakibRole: 'সয়েল টেস্ট ল্যাব সমন্বয়, বোরহোল ডাটা চেক ও ফাউন্ডেশন ব্রিফিং নোট তৈরি।',
  },
  {
    code: '০৩',
    divisionCode: '02',
    divisionLabel: 'Division 02 · Construction & PMO',
    title: 'Construction & Supervision',
    titleBn: 'ভবন নির্মাণ ও সাইট সুপারভিশন',
    category: 'Core Engineering',
    summary:
      'উন্নত মানের সামগ্রী দিয়ে আবাসিক বাড়ি বা কমার্শিয়াল ভবন নির্মাণ এবং প্রতিটি ঢালাই, রড বাঁধাই ও গাঁথুনির ধাপে তদারকি।',
    deliverables: [
      'Turnkey or Labor-Contract Civil Construction',
      'Rebar, Formwork & Concrete Quality Checklist',
      'Daily Site Progress & Material Ledger',
    ],
    rateGuide: '৳1,450 – ৳2,150 / sqft (Structure)',
    sakibRole: 'সাইট সুপারভাইজার ও ফোরম্যান পরিচালনা, ঢালাই পূর্ব চেক ও দৈনিক ব্যয় নিয়ন্ত্রণ।',
  },
  {
    code: '০৪',
    divisionCode: '03',
    divisionLabel: 'Division 03 · Interior & Finishing',
    title: 'Tiles, Paint & Interior',
    titleBn: 'টাইলস, পেইন্ট ও ইন্টেরিয়র সল্যুশন',
    category: 'Finishing & Fabrication',
    summary:
      'ফ্লোর টাইলস, মার্বেল, গ্রানাইট, প্রিমিয়াম রং, সম্পূর্ণ ইন্টেরিয়র। সাথে ফ্লোর রিপেয়ার, গ্রাইন্ডিং, প্লাস্টার ও পেইন্টিংয়ের কাজ।',
    deliverables: [
      'Floor Grinding, Leveling & Repair',
      'Marble, Granite & Porcelain Tile Fixing',
      'Plaster, Putty, Paint & Interior Fit-Out',
    ],
    rateGuide: '৳420 – ৳1,150 / sqft (Finishing)',
    sakibRole: 'স্কয়ার-ফিট মাপ যাচাই, ম্যাটেরিয়াল কোয়ালিটি চেক এবং মেজারমেন্ট বুক অনুযায়ী বিল সুপারিশ।',
    image: '/src/assets/images/service_interior_finish_1797103168873.jpg',
  },
  {
    code: '০৫',
    divisionCode: '04',
    divisionLabel: 'Division 04 · Technical & Fabrication',
    title: 'Aluminium & Glass Solution',
    titleBn: 'অ্যালুমিনিয়াম ও সেফটি গ্লাস সল্যুশন',
    category: 'Finishing & Fabrication',
    summary:
      'অ্যালুমিনিয়াম প্রোফাইল, স্লাইডিং উইন্ডো, ডোর, ফাসাদ, টেম্পার্ড এবং লেমিনেটেড সেফটি গ্লাস সল্যুশন।',
    deliverables: [
      'Thai & Thermal-Break Aluminium Profiles',
      '10mm–12mm Tempered Partition & Door',
      'ACP Cladding & Structural Curtain Glass',
    ],
    rateGuide: '৳480 – ৳1,350 / sqft (Opening)',
    sakibRole: 'উইন্ডো শিডিউল চূড়ান্তকরণ, গ্লাস থিকনেস যাচাই ও সাপ্লায়ার রেট তুলনা।',
  },
  {
    code: '০৬',
    divisionCode: '04',
    divisionLabel: 'Division 04 · Technical & Fabrication',
    title: 'Electrical & Plumbing',
    titleBn: 'ইলেকট্রিক্যাল ও প্লাম্বিং সিস্টেম',
    category: 'Core Engineering',
    summary:
      'প্যানেল বোর্ড, মেইন লাইন, স্মার্ট হোম, লাইটিং, প্লাম্বিং এবং আধুনিক স্যানিটারি সিস্টেম।',
    deliverables: [
      '3-Phase Main Line & DB Panel Wiring',
      'Architectural Lighting & CCTV Conduit',
      'Concealed PPR Plumbing & Sanitary Setup',
    ],
    rateGuide: '৳230 – ৳480 / sqft (MEP)',
    sakibRole: 'ইলেকট্রিক্যাল-প্লাম্বিং ড্রয়িং সমন্বয় ও কনসিল্ড লাইন প্রেসার টেস্ট যাচাই।',
  },
  {
    code: '০৭',
    divisionCode: '04',
    divisionLabel: 'Division 04 · Technical & Fabrication',
    title: 'SS & MS Grill, Railing & Steel',
    titleBn: 'এসএস, এমএস গ্রিল, রেলিং ও স্টিল',
    category: 'Finishing & Fabrication',
    summary:
      'এসএস, এমএস গ্রিল, সিঁড়ির রেলিং, বারান্দার রেলিং, জং প্রতিরোধী স্টিলের কাজ এবং ইন্ডাস্ট্রিয়াল স্টিল স্ট্রাকচার।',
    deliverables: [
      'SS 304 Staircase & Balcony Railing',
      'MS Security Grill & Heavy Gate Fabrication',
      'Epoxy Anti-Rust Primer & Steel Truss Shed',
    ],
    rateGuide: '৳145 – ৳220 / sqft (Equiv.) · Weight/Rft Basis',
    sakibRole: 'গেজ ও গ্রেড (304 vs 201) যাচাই, ওজন-রানিং ফুট পরিমাপ ও বিল ভেরিফিকেশন।',
    image: '/src/assets/images/service_steel_aluminum_1797103169631.jpg',
  },
  {
    code: '০৮',
    divisionCode: '01',
    divisionLabel: 'Division 01 · Architecture & Engineering',
    title: 'Estimation, BOQ, 2D & 3D Design',
    titleBn: 'এস্টিমেশন, BOQ, 2D ও 3D ডিজাইন',
    category: 'Core Engineering',
    summary:
      'নিখুঁত মাপ, ডাটা সিট, কোটেশন, বিস্তারিত BOQ, 2D প্ল্যান ও 3D ডিজাইন। এই লাইনটি কোম্পানির সব সার্ভিসকে বাণিজ্যিকভাবে সংযুক্ত করে।',
    deliverables: [
      'Itemized BOQ & Costing Data Sheet',
      'As-Built Measurement Book (MB) & Billing Audit',
      '2D Working Drawing & 3D Concept Presentation',
    ],
    rateGuide: '৳8 – ৳20 / sqft · Core Technical Engine',
    sakibRole: 'মো. সাকিব মিয়ার প্রধান দায়িত্বক্ষেত্র — প্রতিটি প্রজেক্টের প্রাক্কলন ও খরচের স্বচ্ছ হিসাব।',
  },
  {
    code: '০৯',
    divisionCode: '05',
    divisionLabel: 'Division 05 · Procurement & Partnerships',
    title: 'Material Supply & Procurement',
    titleBn: 'নির্মাণ মালামাল সাপ্লাই ও প্রকিউরমেন্ট',
    category: 'Supply & Alliances',
    summary:
      'রড, সিমেন্ট, ইট, বালু, পাথর, টাইলস, পেইন্ট, অ্যালুমিনিয়াম, গ্লাস ও স্টিল মালামাল সরাসরি সাইটে সরবরাহ।',
    deliverables: [
      'Multi-Vendor Price Comparison Sheet',
      'Challan & Weight-Scale Verification',
      'Zero-Wastage Site Material Register',
    ],
    rateGuide: '3% – 7% Direct Supply Margin',
    sakibRole: 'তিনজন ভেন্ডরের রেট তুলনা, চাহিদাপত্র প্রস্তুত ও সাইটে মালামালের চালান মিলিয়ে দেখা।',
  },
  {
    code: '১০',
    divisionCode: '05',
    divisionLabel: 'Division 05 · Procurement & Partnerships',
    title: 'Skilled Labor & Mistri Management',
    titleBn: 'লেবার, মিস্ত্রী ও সাইট টিম সমন্বয়',
    category: 'Supply & Alliances',
    summary:
      'রাজমিস্ত্রী, টাইলস, গ্রাইন্ডিং, পেইন্টার, অ্যালুমিনিয়াম, ইলেকট্রিক্যাল, প্লাম্বিং ও ওয়েল্ডিং মিস্ত্রীদের চুক্তি ও কাজের মান নিয়ন্ত্রণ।',
    deliverables: [
      '11-Trade Verified Mistri Roster',
      'Written Rate & Scope Work Order',
      'Measurement-Based Weekly Billing',
    ],
    rateGuide: 'Fixed Sqft / Rft / Contract Rates',
    sakibRole: 'কাজের মান যাচাই, সাইট হাজিরা এবং মেজারমেন্ট বুকের ভিত্তিতে বিল সুপারিশ।',
  },
  {
    code: '১১',
    divisionCode: '05',
    divisionLabel: 'Division 05 · Procurement & Partnerships',
    title: 'Corporate Coordination & Partnerships',
    titleBn: 'বিভিন্ন কোম্পানির সাথে সমন্বয় ও পার্টনারশিপ',
    category: 'Supply & Alliances',
    summary:
      'ডেভেলপার, আর্কিটেকচার ফার্ম, সাব-কন্ট্রাক্টর ও কর্পোরেট ক্লায়েন্টের সাথে রেফারেল, সাব-কন্ট্রাক্ট ও কৌশলগত পার্টনারশিপ।',
    deliverables: [
      'B2B Vendor Empanelment & Proposals',
      'Sub-Contract & Joint Project Coordination',
      'Annual Building Maintenance (AMC) Contracts',
    ],
    rateGuide: 'Custom B2B / Retainer Model',
    sakibRole: 'পার্টনার কোম্পানির সাথে টেকনিক্যাল সমন্বয় এবং এমডির অনুমোদনের জন্য প্রপোজাল প্রস্তুত।',
  },
];

export const NEW_SERVICES_EXPANSION: NewServiceItem[] = [
  { no: '০১', title: 'Building Renovation & Remodeling', titleBn: 'পুরাতন ভবন সংস্কার ও আধুনিকায়ন', executionModel: 'Technical + Interior', targetSegment: 'আবাসিক ও বাণিজ্যিক ভবন', revenueType: 'Project Contract' },
  { no: '০২', title: 'Industrial & Commercial Floor Solutions', titleBn: 'ফ্লোর রিপেয়ার, গ্রাইন্ডিং, প্লাস্টার ও ইপোক্সি', executionModel: 'Site Team + Partner Crew', targetSegment: 'ফ্যাক্টরি, শোরুম ও ওয়্যারহাউস', revenueType: 'Sqft Contract + Material' },
  { no: '০৩', title: 'Office & Showroom Interior Fit-Out', titleBn: 'অফিস, ক্লিনিক ও শোরুম টার্নকি ইন্টেরিয়র', executionModel: 'Design + MEP + Interior Crew', targetSegment: 'কর্পোরেট ও রিটেইল ক্লায়েন্ট', revenueType: 'Turnkey Package' },
  { no: '০৪', title: 'Staircase & Balcony Custom Fabrication', titleBn: 'এসএস, এমএস, টেম্পার্ড গ্লাস ও রেলিং কাজ', executionModel: 'Workshop + Site Fitting', targetSegment: 'ডুপ্লেক্স, অ্যাপার্টমেন্ট ও অফিস', revenueType: 'Rft / Sqft / Unit Basis' },
  { no: '০৫', title: 'Waterproofing & Damp Treatment', titleBn: 'ছাদ ও দেয়ালের ড্যাম্প-ওয়াটারপ্রুফিং সমাধান', executionModel: 'Chemical Partner + Specialist', targetSegment: 'নতুন ও পুরাতন ভবন মালিক', revenueType: 'Sqft Warranty Service' },
  { no: '০৬', title: 'Construction Material Supply', titleBn: 'সরাসরি সাইটে নির্মাণ মালামাল সাপ্লাই', executionModel: 'Verified Dealer Network', targetSegment: 'ক্লায়েন্ট ও কন্ট্রাক্টর', revenueType: 'Supply Commission / Margin' },
  { no: '০৭', title: 'Skilled Labor & Technician Supply', titleBn: 'ট্রেডভিত্তিক দক্ষ মিস্ত্রী ও লেবার সরবরাহ', executionModel: 'Contract Basis Roster', targetSegment: 'অন্যান্য প্রজেক্ট ও ক্লায়েন্ট', revenueType: 'Commission / Contract' },
  { no: '০৮', title: 'Annual Building Maintenance (AMC)', titleBn: 'বার্ষিক ভবন মেইনটেন্যান্স চুক্তি', executionModel: 'Scheduled Service Team', targetSegment: 'অফিস, ব্যাংক, শপিং সেন্টার', revenueType: 'Monthly Retainer' },
  { no: '০৯', title: 'Site Audit & Quality Inspection', titleBn: 'নিরপেক্ষ প্রজেক্ট ইন্সপেকশন ও বিল অডিট', executionModel: 'Engineering Inspection', targetSegment: 'বিদেশি প্রবাসী ও কর্পোরেট মালিক', revenueType: 'Per-Visit Fee' },
  { no: '১০', title: 'Project Costing & Estimation Service', titleBn: 'স্বতন্ত্র BOQ, ডাটা শিট ও বাজেট কন্সালটেন্সি', executionModel: 'Sakib Technical Desk', targetSegment: 'বাড়ি নির্মাতা ও কন্ট্রাক্টর', revenueType: 'Fee + Conversion Lead' },
  { no: '১১', title: 'Joint Venture / Sub-Contracting', titleBn: 'বড় প্রজেক্টে অংশীদারিত্ব ও সাব-কন্ট্রাক্ট কাজ', executionModel: 'MD Approval + Tech Team', targetSegment: 'বড় ডেভেলপার ও কোম্পানি', revenueType: 'Share / Contract Margin' },
  { no: '১২', title: 'Turnkey Home Design & Build Package', titleBn: 'এক প্যাকেজে ডিজাইন থেকে চাবি হস্তান্তর', executionModel: 'End-to-End Integration', targetSegment: 'জমি মালিক ও আবাসিক ক্লায়েন্ট', revenueType: 'Turnkey Package' },
];

export const ORG_DEPARTMENTS: OrgDepartment[] = [
  {
    id: 'dept-1',
    title: '01. Engineering, Design & Estimation',
    titleBn: 'ইঞ্জিনিয়ারিং, ডিজাইন ও এস্টিমেশন',
    lead: 'Md. Sakib Miah (Directly Managed)',
    scope: ['Architectural & 2D/3D Drawing Coordination', 'BOQ & Data Sheet', 'Cost Estimation & Quotation', 'Measurement Verification & Billing Audit'],
  },
  {
    id: 'dept-2',
    title: '02. Construction & Site Supervision',
    titleBn: 'কনস্ট্রাকশন ও সাইট সুপারভিশন',
    lead: 'Site Engineer / Supervisor → Reports to Sakib',
    scope: ['Civil Works & Curing', 'Quality Inspection Checklist', 'Daily Progress & Photo Log', 'Site Safety & Waste Control'],
  },
  {
    id: 'dept-3',
    title: '03. Interior, Finishing & Fabrication',
    titleBn: 'ইন্টেরিয়র, ফিনিশিং ও ফ্যাব্রিকেশন',
    lead: 'Trade Team Leads → Reports to Sakib',
    scope: ['Tiles, Floor Grinding, Plaster & Paint', 'Aluminium & Tempered Glass', 'Electrical, Lighting & Plumbing', 'SS/MS Grill & Staircase Railing'],
  },
  {
    id: 'dept-4',
    title: '04. Procurement, Material & Labor Supply',
    titleBn: 'প্রকিউরমেন্ট, সাপ্লাই ও মিস্ত্রী সমন্বয়',
    lead: 'Procurement Coordinator → MD Price Approval',
    scope: ['3-Vendor Quote Comparison', 'Challan & Delivery Verification', '11-Trade Labor Roster', 'Sub-Contractor Rate Cards'],
  },
  {
    id: 'dept-5',
    title: '05. Business Development & Marketing',
    titleBn: 'বিজনেস ডেভেলপমেন্ট ও মার্কেটিং',
    lead: 'Sales & Marketing Executive (Growth Phase)',
    scope: ['Lead Generation & Site Visit Booking', 'Corporate & Developer Follow-up', 'Digital Portfolio & Facebook/Google Presence', 'Customer Feedback'],
  },
  {
    id: 'dept-6',
    title: '06. Accounts, Admin & Digital Ops',
    titleBn: 'হিসাব, প্রশাসন ও ডিজিটাল অপারেশনস',
    lead: 'MD Oversight + Office Support',
    scope: ['Payment Ledger & Vouchers', 'Client Contracts & Staff Records', 'Regulatory File Tracking', 'Standardized Digital Reporting'],
  },
];

export const DECISION_LEVELS = [
  {
    level: 'Level 01 · Ownership & Guardian Concurrence',
    owner: 'Founder & CEO (জনাব বাবুল সাহেব) + Chairman (ম্যাডাম)',
    scope: 'কোম্পানির মালিকানা, চূড়ান্ত আর্থিক ও চুক্তিগত সিদ্ধান্ত Founder & CEO জনাব বাবুল সাহেবের হাতে; আর বড় জমি, বড় বিনিয়োগ, বড় পার্টনারশিপ ও মাসিক হিসাব-নিকাশের অভিভাবকত্ব Chairman (ম্যাডাম)-এর সম্মতিতে।',
  },
  {
    level: 'Level 02 · Advisory, Engineering & Operations',
    owner: 'MD Sakib Miah — Advisor to Founder & CEO & Engineering & Operations Lead',
    scope: 'Founder & CEO-এর অনুমোদিত DOA সীমার মধ্যে কাজের পরিকল্পনা, সাইট ভিজিট, BOQ ও এস্টিমেশন প্রস্তুত, মিস্ত্রী/সাপ্লাইয়ার সমন্বয় এবং দৈনন্দিন সাইট তদারকি।',
  },
  {
    level: 'Level 03 · Routine Execution & Admin',
    owner: 'Site Supervisors & 11-Trade Teams',
    scope: 'দৈনিক কাজের তদারকি, সাইট হাজিরা, চালান রিসিভ, মাপ নোট এবং ফলোআপ রিপোর্ট লিডের কাছে জমা দেওয়া।',
  },
];

export const APPROVAL_MATRIX: ApprovalMatrixRow[] = [
  { workArea: 'ক্লায়েন্ট প্রপোজাল ও কোটেশন', sakibRole: 'প্রস্তুত ও টেকনিক্যাল যাচাই (Advisor & Lead)', finalApproval: 'Founder & CEO (চূড়ান্ত অনুমোদন)' },
  { workArea: 'BOQ ও কস্টিং ডাটা শিট', sakibRole: 'নিখুঁত এস্টিমেশন ও রেট বিশ্লেষণ', finalApproval: 'Founder & CEO অনুমোদন' },
  { workArea: 'বড় জমি, বড় বিনিয়োগ ও মেগা পার্টনারশিপ', sakibRole: 'ফিজিবিলিটি স্টাডি ও প্রপোজাল তৈরি', finalApproval: 'Founder & CEO + Chairman (ম্যাডাম) সম্মতি' },
  { workArea: 'প্রজেক্ট কন্ট্রাক্ট / চুক্তিনামা', sakibRole: 'টেকনিক্যাল ও স্কোপ রিভিউ', finalApproval: 'Founder & CEO (চূড়ান্ত স্বাক্ষর)' },
  { workArea: 'ভেন্ডর / সাপ্লায়ার নির্বাচন', sakibRole: 'তিনটি কোটেশন যাচাই ও সুপারিশ', finalApproval: 'Founder & CEO অনুমোদন' },
  { workArea: 'মালামাল ক্রয় ও অর্থ ছাড়', sakibRole: 'সাইটের চাহিদাপত্র ও গুণগত যাচাই', finalApproval: 'Founder & CEO (টাকা ও অনুমোদন)' },
  { workArea: 'মিস্ত্রী ও লেবার নিয়োগ', sakibRole: 'স্ক্রিনিং, দক্ষতা যাচাই ও কাজের বণ্টন', finalApproval: 'নির্ধারিত রেট কাঠামোয় লিড + CEO অবগতি' },
  { workArea: 'বিল ও পেমেন্ট রিকোয়েস্ট', sakibRole: 'মেজারমেন্ট বুক (MB) ও কাজের মান যাচাই', finalApproval: 'Founder & CEO (অর্থ ছাড়)' },
  { workArea: 'ডিসকাউন্ট বা ক্রেডিট শর্ত', sakibRole: 'প্রভাব ও মার্জিন বিশ্লেষণ প্রস্তাব', finalApproval: 'Founder & CEO' },
  { workArea: 'সাইট খরচ ও কনভেয়্যান্স', sakibRole: 'রুটিন ভাউচার সীমার মধ্যে অনুমোদন', finalApproval: 'সাপ্তাহিক হিসাবে Founder & CEO রিভিউ' },
  { workArea: 'নতুন সার্ভিস বা প্যাকেজ চালু', sakibRole: 'SOP, রেট গাইড ও প্রপোজাল তৈরি', finalApproval: 'Founder & CEO অনুমোদন' },
  { workArea: 'মাসিক আর্থিক ও অগ্রগতি অডিট', sakibRole: '১-পাতার স্বচ্ছ রিপোর্ট প্রস্তুত', finalApproval: 'Founder & CEO + Chairman (ম্যাডাম) মাসিক রিভিউ' },
];

export const DOA_CLAUSES = [
  '১. রুটিন সাইট খরচের অনুমোদন সীমা (প্রতি ভাউচার / মাসিক সিলিং Founder & CEO কর্তৃক নির্ধারিত)',
  '২. সাইটের জরুরি মালামাল চাহিদা ও পরবর্তী বিল/চালান Founder & CEO-এর কাছে দাখিলের নিয়ম',
  '৩. অনুমোদিত রেট কার্ডের মধ্যে মিস্ত্রী/লেবার নিয়োগ ও কাজের বণ্টনের দায়িত্ব',
  '৪. নির্ধারিত মার্জিন গাইডলাইনের মধ্যে প্রাথমিক কোটেশন খসড়া তৈরির ক্ষমতা',
  '৫. কাজের মান ত্রুটিপূর্ণ হলে মিস্ত্রীর কাজ তাৎক্ষণিক স্থগিত (Work Stoppage) করার ক্ষমতা',
  '৬. প্রজেক্টের মূল রেট ও আর্থিক তথ্য কেবল Founder & CEO এবং Chairman-এর সাথে শেয়ার করার RBAC নীতি',
];

export const RBAC_TIERS: RbacTier[] = [
  {
    level: 'Tier 01 · Public',
    labelBn: 'সাধারণ ও ক্লায়েন্ট তথ্য',
    audience: 'Client, Market & Partners',
    items: ['কোম্পানি প্রোফাইল ও সার্ভিস ক্যাটালগ', 'অফিস ঠিকানা, হটলাইন ও পোর্টফোলিও', 'প্রস্তাবিত কোটেশন ও মাইলস্টোন শিডিউল'],
  },
  {
    level: 'Tier 02 · Internal',
    labelBn: 'অভ্যন্তরীণ অপারেশনাল তথ্য',
    audience: 'Supervisors, Engineers & Coordinators',
    items: ['প্রজেক্ট ড্রয়িং ও 2D/3D ওয়ার্কিং শিট', 'দৈনিক সাইট টার্গেট ও প্রগ্রেস চেকলিস্ট', 'মিস্ত্রী রোস্টার, কোয়ালিটি ও ডেলিভারি শিডিউল'],
  },
  {
    level: 'Tier 03 · Restricted',
    labelBn: 'সংরক্ষিত মালিকানা ও আর্থিক তথ্য',
    audience: 'Founder & CEO, Chairman (ম্যাডাম) & Advisor (Sakib)',
    items: ['প্রকৃত ক্রয়মূল্য ও প্রজেক্ট প্রফিট মার্জিন', 'ভেন্ডর ডিসকাউন্ট ও ক্রেডিট এগ্রিমেন্ট', 'মাসিক পূর্ণাঙ্গ হিসাব-নিকাশ ও বড় বিনিয়োগ সিদ্ধান্ত'],
  },
];

export const TWELVE_STEP_WORKFLOW: ClientWorkflowStep[] = [
  { step: '01', title: 'Lead Generation', titleBn: 'ক্লায়েন্ট লিড সংগ্রহ', owner: 'Marketing / Hotline', deliverable: 'Lead Intake Log' },
  { step: '02', title: 'Initial Qualification', titleBn: 'প্রাথমিক তথ্য ও বাজেট যাচাই', owner: 'Sakib / Desk', deliverable: 'Qualification Checklist' },
  { step: '03', title: 'Site Survey & Visit', titleBn: 'সরজমিনে সাইট পরিদর্শন ও মাপ', owner: 'Md. Sakib Miah', deliverable: 'Site Visit & Measurement Sheet' },
  { step: '04', title: 'Technical Assessment', titleBn: 'ডিজাইন, মালামাল ও লেবার বিশ্লেষণ', owner: 'Sakib + Panel Eng.', deliverable: 'Technical Feasibility Note' },
  { step: '05', title: 'BOQ & Quotation', titleBn: 'বিস্তারিত BOQ ও কোটেশন তৈরি', owner: 'Sakib → MD Approval', deliverable: 'Approved Client Quotation' },
  { step: '06', title: 'Negotiation & Contract', titleBn: 'আলোচনা ও লিখিত চুক্তি স্বাক্ষর', owner: 'MD + Sakib', deliverable: 'Signed Work Agreement' },
  { step: '07', title: 'Advance & Mobilization', titleBn: 'অ্যাডভান্স গ্রহণ ও টিম মোবিলাইজেশন', owner: 'MD (Finance) + Sakib', deliverable: '25% Receipt + Kickoff Order' },
  { step: '08', title: 'Procurement & Crew Setup', titleBn: 'মালামাল অর্ডার ও মিস্ত্রী নিয়োগ', owner: 'Procurement + Sakib', deliverable: 'Vendor PO & Labor Work Order' },
  { step: '09', title: 'Execution & Supervision', titleBn: 'সাইট কাজ পরিচালনা ও তদারকি', owner: 'Site Team + Sakib', deliverable: 'Daily Photo & Progress Report' },
  { step: '10', title: 'Quality & Milestone Check', titleBn: 'প্রতি ধাপে মান পরীক্ষা ও মাইলস্টোন বিল', owner: 'Sakib → MD Review', deliverable: 'QA Sign-off & Stage Invoice' },
  { step: '11', title: 'Handover & Snag Closure', titleBn: 'ত্রুটি সংশোধন ও চূড়ান্ত হস্তান্তর', owner: 'Sakib + MD', deliverable: 'Handover Certificate' },
  { step: '12', title: 'After-Sales & AMC Referral', titleBn: 'বিক্রয়োত্তর সেবা, মেইনটেন্যান্স ও রেফারেল', owner: 'Client Relations', deliverable: 'Warranty / AMC Proposal' },
];

export const STANDARD_DOCUMENTS_GROUPS: DocumentCategoryGroup[] = [
  { code: 'A', category: 'Client Management', categoryBn: 'ক্লায়েন্ট ম্যানেজমেন্ট', documents: ['Company Profile (PDF)', 'Service Catalog & Rate Card', 'Client Inquiry Form', 'Site Visit Report', 'Work Order / Agreement Template', 'Project Handover Certificate'] },
  { code: 'B', category: 'Engineering & Technical', categoryBn: 'ইঞ্জিনিয়ারিং ও টেকনিক্যাল', documents: ['Site Survey Checklist', 'Material Estimation Sheet', 'BOQ Format (Excel/Doc)', 'Daily Site Progress Report', 'Quality Inspection Checklist', 'Measurement Book (MB) Sheet'] },
  { code: 'C', category: 'Procurement & Vendor', categoryBn: 'প্রকিউরমেন্ট ও ভেন্ডর', documents: ['Vendor Registration Form', '3-Quote Price Comparison Sheet', 'Purchase Requisition Form', 'Purchase Order (PO)', 'Material Receiving / Challan Log', 'Stock & Consumption Register'] },
  { code: 'D', category: 'HR & Labor Team', categoryBn: 'টিম ও লেবার ম্যানেজমেন্ট', documents: ['Employee Profile & NID Record', 'Job Description & DOA Letter', 'Attendance & Site Log', 'Sub-Contractor Agreement', 'Safety & Site Rules Guideline'] },
  { code: 'E', category: 'Finance & Accounts', categoryBn: 'অর্থ ও হিসাব ব্যবস্থাপনা', documents: ['Project Budget Sheet', 'Advance & Milestone Invoice', 'Expense & Conveyance Voucher', 'Bill Approval & Payment Slip', 'Project Profit & Loss Summary'] },
  { code: 'F', category: 'Supply & Partnership', categoryBn: 'সাপ্লাই ও পার্টনারশিপ', documents: ['B2B Partner Introduction Letter', 'Sub-Contracting Agreement', 'Commission & Referral Policy', 'Supply Rate Sheet', 'Partner Performance Tracker'] },
];

export const INITIAL_SETUP_BUDGET: SetupBudgetItem[] = [
  { no: '০১', item: 'Company Profile, Brochure & Card Print', itemBn: 'কোম্পানি প্রোফাইল, ব্রোশিওর ও কার্ড', amountBdt: 8000, notes: 'ক্লায়েন্ট ও কর্পোরেট মিটিংয়ে উপস্থাপনের জন্য প্রিন্ট ও ডিজিটাল প্যাকেজ।' },
  { no: '০২', item: 'Basic Digital Presence (Domain, Website/FB)', itemBn: 'ডোমেইন, ওয়েবসাইট ও ফেসবুক পেজ সেটআপ', amountBdt: 15000, notes: 'পেশাদার অনলাইন উপস্থিতি ও ডিজিটাল লিড সংগ্রহের প্রাথমিক কাঠামো।' },
  { no: '০৩', item: 'Office Stationery, Forms & Stamp Seal', itemBn: 'স্টেশনারি, প্রিন্টেড প্যাড ও সিলমোহর', amountBdt: 5000, notes: 'চুক্তিনামা, ভাউচার, ইনভয়েস ও সিল তৈরির খরচ।' },
  { no: '০৪', item: 'Site Measurement & Survey Tools', itemBn: 'সাইট মাপার টুলস (Laser Meter, Tape, Safety)', amountBdt: 15000, notes: 'লেজার ডিস্ট্যান্স মিটার, মেজারিং টেপ ও সেফটি গিয়ার।' },
  { no: '০৫', item: 'Document Filing & Archive System', itemBn: 'অফিস ফাইলিং, বাইন্ডার ও ডকুমেন্ট সংরক্ষণ', amountBdt: 5000, notes: 'প্রজেক্ট-ভিত্তিক ফাইল, ড্রয়িং ও ভাউচার রাখার ব্যবস্থা।' },
  { no: '০৬', item: 'Sample Kits (Tiles, Paint, Profile Swatches)', itemBn: 'মেটেরিয়াল স্যাম্পল বুক (টাইলস, পেইন্ট, অ্যালুমিনিয়াম)', amountBdt: 12000, notes: 'ক্লায়েন্ট ভিজিটে প্রদর্শনের জন্য ম্যাটেরিয়াল স্যাম্পল কিট।' },
  { no: '০৭', item: 'Legal & Trade License Renewal Check', itemBn: 'ট্রেড লাইসেন্স, টিআইএন ও কাগজপত্র আপডেট', amountBdt: 20000, notes: 'প্রাতিষ্ঠানিক ডকুমেন্টস আপডেট ও নবায়ন খরচ।' },
  { no: '০৮', item: 'Initial Marketing Campaign (Uttara/Gazipur)', itemBn: 'প্রাথমিক মার্কেটিং ও লিড ক্যাম্পেইন', amountBdt: 20000, notes: 'প্রথম ৬০ দিনের টার্গেটেড স্থানীয় প্রচারণা।' },
  { no: '০৯', item: 'Emergency & Mobilization Reserve', itemBn: 'জরুরি অপারেশনাল রিজার্ভ ফান্ড', amountBdt: 30000, notes: 'সাইট ভিজিট বা তাৎক্ষণিক প্রয়োজন মেটানোর জন্য। ' },
];

export const STARTUP_MONTHLY_BUDGET: BudgetLine[] = [
  {
    category: 'Lead Engineer Salary (Md. Sakib Miah)',
    categoryBn: 'প্রধান এস্টিমেশন ও সাইট ইঞ্জিনিয়ার বেতন (সাকিব)',
    monthlyBdt: 15000,
    notes: 'প্রারম্ভিক লিন স্টার্টআপ বেতন — প্রজেক্ট ও আয়ের ভিত্তিতে রিভিউ সাপেক্ষ।',
  },
  {
    category: 'Marketing & Lead Generation',
    categoryBn: 'মার্কেটিং ও লিড জেনারেশন',
    monthlyBdt: 8000,
    notes: 'উত্তরা, গাজীপুর, মিরপুর ও বসুন্ধরা কেন্দ্রিক ডিজিটাল ও সরাসরি প্রচারণা।',
  },
  {
    category: 'Digital Workspace & Communication Tools',
    categoryBn: 'ডিজিটাল টুলস, ডাটা ও কমিউনিকেশন',
    monthlyBdt: 5000,
    notes: 'ইন্টারনেট, ফোন, ওয়ার্কস্পেস ডকুমেন্টেশন ও সফটওয়্যার সাপোর্ট।',
  },
  {
    category: 'Site Visit, Conveyance & Printing',
    categoryBn: 'সাইট ভিজিট, যাতায়াত ও প্রিন্টিং',
    monthlyBdt: 8000,
    notes: 'ভাউচার-ভিত্তিক সাইট পরিদর্শন ও ড্রয়িং প্রিন্টিং খরচ।',
  },
  {
    category: 'Office Misc & Contingency',
    categoryBn: 'অফিস আপ্যায়ন ও আনুষঙ্গিক খরচ',
    monthlyBdt: 5000,
    notes: 'অফিসের নিয়মিত ব্যয় (অফিস ভাড়া বিদ্যমান থাকলে পৃথক প্রজেক্ট বাজেটে)।',
  },
];

export const TEN_REVENUE_STREAMS = [
  '০১. আর্কিটেকচারাল ডিজাইন ও রাজউক প্ল্যান ফি',
  '০২. ল্যান্ড সার্ভে ও সয়েল টেস্ট সার্ভিস চার্জ',
  '০৩. ফুল কনস্ট্রাকশন / স্ট্রাকচার প্রজেক্ট মার্জিন',
  '০৪. ইন্টেরিয়র, টাইলস, ফ্লোর গ্রাইন্ডিং ও পেইন্ট প্রফিট',
  '০৫. অ্যালুমিনিয়াম, গ্লাস ও এসএস/এমএস রেলিং ফ্যাব্রিকেশন মার্জিন',
  '০৬. ইলেকট্রিক্যাল ও প্লাম্বিং সার্ভিস মার্জিন',
  '০৭. নির্মাণ মালামাল সাপ্লাই কমিশন / হোলসেল মার্জিন',
  '০৮. লেবার ও মিস্ত্রী সাব-কন্ট্রাক্ট ম্যানেজমেন্ট ফি',
  '০৯. বার্ষিক ভবন মেইনটেন্যান্স চুক্তি (AMC Retainer)',
  '১০. সাব-কন্ট্রাক্টিং ও কর্পোরেট পার্টনারশিপ রেভিনিউ',
];

export const SAKIB_SALARY_STAGES: SalaryStage[] = [
  {
    stage: 'Initial Stage (Day 1–30)',
    period: '৳15,000 / Month',
    focus: 'অফিস সিস্টেম, SOP, সার্ভিস ক্যাটালগ, সাইট ভিজিট ও প্রাথমিক BOQ শুরু।',
    reviewBasis: 'কোম্পানির প্রাথমিক সাশ্রয়ী বাজেটের সাথে সামঞ্জস্যপূর্ণ।',
    noteBn: 'প্রথম ৩০ দিনে ভিত্তি গঠন ও প্রাথমিক লিড কনভার্শন।',
  },
  {
    stage: 'Review Point 01 (Day 30)',
    period: 'Performance Check',
    focus: 'কোম্পানি প্রোফাইল, ভেন্ডর ডাটাবেস ও প্রাথমিক কোটেশন ডেলিভারি মূল্যায়ন।',
    reviewBasis: 'সাইট ভিজিট সংখ্যা ও প্রপোজাল কোয়ালিটি যাচাই।',
    noteBn: 'অবস্থানের আনুষ্ঠানিক মূল্যায়ন ও পরবর্তী টার্গেট নির্ধারণ।',
  },
  {
    stage: 'Review Point 02 (Day 60)',
    period: 'Project Bonus Activation',
    focus: 'প্রথম প্রজেক্ট ক্লোজিং বা ফিনিশিং অর্ডার ডেলিভারির পর কমিশন/বোনাস বিবেচনা।',
    reviewBasis: 'প্রজেক্ট গ্রস মার্জিনের নির্ধারিত শতাংশ অনুযায়ী বোনাস।',
    noteBn: 'কাজের ফলাফলের সাথে সরাসরি আয়ের সংযোগ।',
  },
  {
    stage: 'Review Point 03 (Day 90)',
    period: 'Salary Increment Review',
    focus: 'টার্গেট অর্জিত হলে বেস স্যালারি রিভিউ ও ম্যানেজমেন্ট লিড দায়িত্ব আনুষ্ঠানিকীকরণ।',
    reviewBasis: '৯০ দিনের রেভিনিউ, ক্লায়েন্ট স্যাটিসফ্যাকশন ও ডিসিপ্লিন।',
    noteBn: 'টিম গঠনের সাথে সাথে অপারেশনস লিড রোল নিশ্চিতকরণ।',
  },
  {
    stage: 'Growth Stage (Month 6–12)',
    period: 'Competitive Base + Profit Share',
    focus: 'একাধিক সক্রিয় প্রজেক্ট ও বার্ষিক রেভিনিউ প্রবৃদ্ধির ভিত্তিতে পার্টনারশিপ বোনাস।',
    reviewBasis: 'স্বচ্ছ অডিটেড নেট প্রফিটের ওপর নির্ধারিত শেয়ার।',
    noteBn: 'দীর্ঘমেয়াদি প্রাতিষ্ঠানিক নেতৃত্ব ও ক্যারিয়ার স্থায়িত্ব।',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 01 · Day 1–30',
    timeframe: 'Month 1',
    title: 'Foundation, SOPs & First Leads',
    titleBn: 'ভিত্তি স্থাপন, ডকুমেন্টেশন ও প্রাথমিক লিড',
    objectives: [
      'কোম্পানি প্রোফাইল, সার্ভিস ক্যাটালগ ও স্ট্যান্ডার্ড BOQ/কোটেশন টেমপ্লেট চূড়ান্ত করা',
      'উত্তরা, গাজীপুর ও মিরপুরে প্রিন্টেড ও ডিজিটাল মার্কেটিং শুরু করা',
      'প্রতিটি ট্রেডের ৩টি করে ভেন্ডর ও মিস্ত্রী সিন্ডিকেট ডাটাবেস তালিকাভুক্ত করা',
    ],
    deliverables: ['10+ Client Outreach / Week', 'Vendor & Mistri Master Sheet', 'Written DOA Policy'],
    revenueTarget: 'Initial Pipeline + Small Finishing Inquiries',
  },
  {
    phase: 'Phase 02 · Day 31–60',
    timeframe: 'Month 2',
    title: 'Activation & Fast-Cash Delivery',
    titleBn: 'সাইট অ্যাক্টিভেশন ও দ্রুত-টার্নওভার প্রজেক্ট',
    objectives: [
      'ফ্লোর গ্রাইন্ডিং, টাইলস, পেইন্ট, অ্যালুমিনিয়াম ও এসএস রেলিং প্রজেক্ট ক্লোজ ও ডেলিভারি',
      'মাপজোক ও মেজারমেন্ট বুক (MB) অনুযায়ী নির্ভুল বিলিং এবং ২৫/৩০/২৫/২০% ক্যাশফ্লো নিশ্চিত করা',
      'আর্কিটেকচার, নির্মাণ ও মালামাল সাপ্লাইয়ের সমন্বিত কোটেশন বৃদ্ধি করা',
    ],
    deliverables: ['2+ Closed Projects', '40+ Total Leads Tracked', 'Weekly MD Review Briefs'],
    revenueTarget: '৳3,00,000+ Monthly Revenue Target (Break-even Surplus)',
  },
  {
    phase: 'Phase 03 · Day 61–90',
    timeframe: 'Month 3',
    title: 'Optimization, Team & B2B Partnerships',
    titleBn: 'টিম সম্প্রসারণ ও কর্পোরেট পার্টনারশিপ',
    objectives: [
      'কাজের চাপ অনুযায়ী জুনিয়র সাইট সুপারভাইজার ও প্রকিউরমেন্ট সাপোর্ট যুক্ত করা',
      'ডেভেলপার, অফিস ও ফ্যাক্টরির সাথে বার্ষিক মেইনটেন্যান্স (AMC) ও সাব-কন্ট্রাক্ট চুক্তি',
      '৯০ দিনের পারফরম্যান্স অডিট সম্পন্ন করে ৪–১২ মাসের স্কেলিং পরিকল্পনা চালু করা',
    ],
    deliverables: ['B2B Partner Agreements', '90-Day Audit Report', 'Q2 Project Pipeline'],
    revenueTarget: '৳5,00,000+ Monthly Run-Rate · Growth Track',
  },
];

export const TWELVE_WEEK_GANTT: GanttTrack[] = [
  { activity: 'Company Profile, Rate Card & BOQ Formats', activityBn: 'কোম্পানি প্রোফাইল ও BOQ ফরম্যাট', phase: 'Phase 01', startWeek: 1, endWeek: 2, owner: 'Sakib + MD' },
  { activity: 'Legal File Audit (Trade License, TIN/BIN, RAJUK)', activityBn: 'কাগজপত্র ও লাইসেন্স যাচাই', phase: 'Phase 01', startWeek: 1, endWeek: 3, owner: 'MD + Admin' },
  { activity: 'Digital Page Setup & Local Lead Campaign', activityBn: 'ডিজিটাল পেজ ও মার্কেটিং শুরু', phase: 'Phase 01', startWeek: 2, endWeek: 12, owner: 'Sakib + Growth' },
  { activity: 'Vendor & 11-Trade Mistri Database Enrollment', activityBn: 'ভেন্ডর ও ১১ ট্রেড মিস্ত্রী তালিকা', phase: 'Phase 01', startWeek: 2, endWeek: 4, owner: 'Sakib' },
  { activity: 'Site Surveys, Quotations & Client Meetings', activityBn: 'সাইট ভিজিট ও কোটেশন ডেলিভারি', phase: 'Phase 02', startWeek: 3, endWeek: 12, owner: 'Sakib + MD' },
  { activity: 'Fast-Cash Projects (Tiles, Grind, Paint, SS/Glass)', activityBn: 'দ্রুত ফিনিশিং ও রেলিং প্রজেক্ট', phase: 'Phase 02', startWeek: 5, endWeek: 10, owner: 'Site Crews' },
  { activity: 'Supply Chain Margin & Material Challan System', activityBn: 'সাপ্লাই চেইন ও চালান অডিট', phase: 'Phase 02', startWeek: 5, endWeek: 12, owner: 'Procurement' },
  { activity: 'B2B Developer & Corporate AMC Outreach', activityBn: 'কর্পোরেট ও ডেভেলপার পার্টনারশিপ', phase: 'Phase 03', startWeek: 8, endWeek: 12, owner: 'MD + Sakib' },
  { activity: '90-Day Audit, Staffing & Compensation Review', activityBn: '৯০ দিনের অডিট ও বেতন রিভিউ', phase: 'Phase 03', startWeek: 11, endWeek: 12, owner: 'MD & Sakib' },
];

export const RISK_REGISTER: RiskRegisterItem[] = [
  { id: 'r1', risk: 'Low Initial Lead Flow', riskBn: 'শুরুতে পর্যাপ্ত ক্লায়েন্ট লিড না আসা', category: 'Commercial', probability: 4, impact: 4, mitigation: 'উত্তরা-গাজীপুরে ডিজিটাল ক্যাম্পেইন + সরাসরি ভিজিট + ফ্রি সাইট অ্যাসেসমেন্ট অফার।', owner: 'Growth & Sakib' },
  { id: 'r2', risk: 'Unrealistic Quotation / Underpricing', riskBn: 'ভুল এস্টিমেশনের কারণে প্রজেক্টে লোকসান', category: 'Financial', probability: 3, impact: 5, mitigation: '৩ ভেন্ডরের বর্তমান বাজারদর যাচাই ছাড়া কোনো BOQ চূড়ান্ত না করা ও কন্টিনজেন্সি যোগ।', owner: 'Md. Sakib Miah' },
  { id: 'r3', risk: 'Delayed Client Payment', riskBn: 'কাজের মাঝপথে ক্লায়েন্টের পেমেন্ট আটকে যাওয়া', category: 'Financial', probability: 3, impact: 5, mitigation: '২৫/৩০/২৫/২০% মাইলস্টোন পেমেন্ট চুক্তি ও অগ্রিম ছাড়া পরবর্তী ধাপ শুরু না করা।', owner: 'MD & Sakib' },
  { id: 'r4', risk: 'Material Price Fluctuation', riskBn: 'রড, সিমেন্ট বা টাইলসের দাম হঠাৎ বেড়ে যাওয়া', category: 'Financial', probability: 4, impact: 4, mitigation: 'কোটেশনে ১৫ দিনের মেয়াদ ও মার্কেট রেট ভ্যারিয়েশন শর্ত সংযুক্ত রাখা।', owner: 'Sakib' },
  { id: 'r5', risk: 'Low Quality Work / Rework Cost', riskBn: 'মিস্ত্রীর কাজের মান খারাপ হয়ে পুনরায় খরচের ঝুঁকি', category: 'Technical', probability: 3, impact: 4, mitigation: 'প্রতিটি ধাপে চেকলিস্ট, সাইট ছবি এবং মিস্ত্রীর ১০% রিটেনশন মানি প্রথা।', owner: 'Site Eng. & Sakib' },
  { id: 'r6', risk: 'Delay in Project Handover', riskBn: 'নির্ধারিত সময়ের মধ্যে প্রজেক্ট শেষ করতে না পারা', category: 'Operational', probability: 3, impact: 4, mitigation: 'সাপ্তাহিক গ্যান্ট চার্ট ট্র্যাকিং ও ব্যাকআপ মিস্ত্রী টিম প্রস্তুত রাখা।', owner: 'Md. Sakib Miah' },
  { id: 'r7', risk: 'Labor / Mistri Shortage', riskBn: 'জরুরি সময়ে দক্ষ মিস্ত্রী না পাওয়া', category: 'Operational', probability: 3, impact: 3, mitigation: 'প্রতিটি ট্রেডের জন্য কমপক্ষে ২টি বিকল্প সাব-কন্ট্রাক্টর টিম তালিকাভুক্ত রাখা।', owner: 'Procurement Desk' },
  { id: 'r8', risk: 'Vendor Delivery Delay', riskBn: 'সাপ্লায়ার সময়মতো মালামাল না পাঠানো', category: 'Operational', probability: 3, impact: 3, mitigation: 'অগ্রিম অর্ডার শিডিউলিং ও বিকল্প হোলসেল ডিলারের সাথে চুক্তি।', owner: 'Procurement Desk' },
  { id: 'r9', risk: 'Scope Creep (Extra Unpaid Work)', riskBn: 'চুক্তির বাইরে ক্লায়েন্টের বাড়তি কাজ দাবি', category: 'Commercial', probability: 4, impact: 3, mitigation: 'যেকোনো অতিরিক্ত কাজের আগে লিখিত Variation Order ও রেট অনুমোদন।', owner: 'Sakib → MD' },
  { id: 'r10', risk: 'Confidential Data / Rate Leakage', riskBn: 'ক্রয়মূল্য ও বাণিজ্যিক তথ্য বাইরে প্রকাশ পাওয়া', category: 'Compliance', probability: 2, impact: 5, mitigation: '৩-স্তরের RBAC সিস্টেম ও স্টাফ চুক্তিতে নন-ডিসক্লোজার শর্ত।', owner: 'MD & Sakib' },
  { id: 'r11', risk: 'Site Safety / Accident Incident', riskBn: 'সাইটে নিরাপত্তা ঘাটতি বা দুর্ঘটনার ঝুঁকি', category: 'Technical', probability: 2, impact: 5, mitigation: 'হেলমেট-জুতা-সেফটি বেল্ট বাধ্যতামূলক ও প্রাথমিক ফার্স্ট-এইড বক্স রাখা।', owner: 'Site Supervisor' },
  { id: 'r12', risk: 'Over-dependence on Single Lead', riskBn: 'একজন ব্যক্তির অনুপস্থিতিতে কাজ থেমে যাওয়া', category: 'Operational', probability: 3, impact: 4, mitigation: 'প্রতিটি প্রজেক্টের ফাইল, BOQ, ড্রয়িং ও ভেন্ডর লগ ডিজিটাল ফোল্ডারে সংরক্ষণ।', owner: 'MD & Sakib' },
];

export const SUPPLIER_CATEGORIES: SupplierCategory[] = [
  { code: '০১', category: 'Core Civil Materials', categoryBn: 'মূল নির্মাণ সামগ্রী', items: 'ইট, সিলেটি ও লোকাল বালু, পাথর, পিসিসি/ওপিসি সিমেন্ট, ৬০-গ্রেড রড', procurementNote: 'সরাসরি ডিলার/মিল রেট + ওজন স্কেল যাচাই' },
  { code: '০২', category: 'Finishing Materials', categoryBn: 'ফিনিশিং সামগ্রী', items: 'ফ্লোর/ওয়াল টাইলস, মার্বেল, গ্রানাইট, পেইন্ট, পুটি, থিনার, স্যানিটারি', procurementNote: 'ক্লায়েন্ট চয়েস + ব্র্যান্ড ওয়ারেন্টি চালান' },
  { code: '০৩', category: 'Fabrication & Glass', categoryBn: 'ফ্যাব্রিকেশন ও গ্লাস', items: 'থাই/অ্যালুমিনিয়াম প্রোফাইল, টেম্পার্ড গ্লাস, এসএস ৩০৪ পাইপ, এমএস অ্যাঙ্গেল', procurementNote: 'গেজ ও থিকনেস টেস্ট অনুযায়ী পেমেন্ট' },
  { code: '০৪', category: 'Electrical & Plumbing', categoryBn: 'ইলেকট্রিক্যাল ও প্লাম্বিং', items: 'বিআরবি/বিবিএস কেবল, ডিবি বোর্ড, সুইচ-সকেট, পিপিআর পাইপ, পাম্প', procurementNote: 'অরিজিনাল ব্র্যান্ড সিল ও ইনভয়েস মিলানো' },
  { code: '০৫', category: 'Equipment & Tools', categoryBn: 'যন্ত্রপাতি ও ভাড়া', items: 'ভাইব্রেটর, মিক্সার মেশিন, ফ্লোর গ্রাইন্ডিং মেশিন, স্ক্যাফোল্ডিং, লেজার লেভেল', procurementNote: 'নিজস্ব ও রেন্টাল ব্যাকআপ তালিকা' },
];

export const ELEVEN_LABOR_TRADES = [
  '১. রাজমিস্ত্রী (Mason)',
  '২. রড বাইন্ডার (Rebar Worker)',
  '৩. সেন্টারিং / শাটারিং মিস্ত্রী',
  '৪. টাইলস ও মার্বেল মিস্ত্রী',
  '৫. গ্রাইন্ডিং ও ফ্লোর পলিশ মিস্ত্রী',
  '৬. প্লাস্টার ও পেইন্টার',
  '৭. অ্যালুমিনিয়াম ও গ্লাস টেকনিশিয়ান',
  '৮. এসএস / এমএস ওয়েল্ডার ও ফিটার',
  '৯. ইলেকট্রিশিয়ান',
  '১০. প্লাম্বার ও স্যানিটারি ফিটার',
  '১১. হেল্পার / জেনারেল লেবার',
];

export const PARTNERSHIP_MODELS: PartnershipModel[] = [
  { code: 'A', title: 'Referral Partnership', titleBn: 'রেফারেল পার্টনারশিপ', description: 'আর্কিটেক্ট, রিয়েল এস্টেট এজেন্ট ও ইন্টেরিয়র ফার্মের কাছ থেকে প্রজেক্ট রেফারেল।', benefit: 'পূর্বনির্ধারিত কমিশন ভিত্তিতে নিয়মিত লিড প্রবাহ।' },
  { code: 'B', title: 'Sub-Contracting Model', titleBn: 'সাব-কন্ট্রাক্টিং মডেল', description: 'বড় ডেভেলপার কোম্পানির নির্ধারিত অংশ (যেমন: টাইলস, গ্রিল, অ্যালুমিনিয়াম, পেইন্ট বা প্লাস্টার) গ্রহণ।', benefit: 'কম ঝুঁকিতে দ্রুত নগদ প্রবাহ ও কর্পোরেট পোর্টফোলিও।' },
  { code: 'C', title: 'Strategic & JV Alliance', titleBn: 'কৌশলগত ও জয়েন্ট ভেঞ্চার', description: 'বড় টার্নকি প্রজেক্ট বা ইন্ডাস্ট্রিয়াল শেড নির্মাণে দুটি প্রতিষ্ঠানের যৌথ অংশগ্রহণ।', benefit: 'বড় প্রজেক্ট সক্ষমতা বৃদ্ধি (MD-এর সরাসরি অনুমোদনে)।' },
];

export const TEAM_ROLES_DIRECTORY: TeamRole[] = [
  {
    id: 'role-founder-ceo',
    title: 'Founder & CEO (Owner)',
    titleBn: 'ফাউন্ডার ও সিইও — জনাব বাবুল সাহেব (মালিক ও চূড়ান্ত অনুমোদনদাতা)',
    holder: 'জনাব বাবুল সাহেব · Founder & Proprietor (Since 2007)',
    department: 'Executive Board',
    reportsTo: 'Proprietorship / Ownership',
    monthlyBudgetBdt: 0,
    status: 'Active',
    responsibilities: [
      'কোম্পানির পূর্ণ মালিকানা ও চূড়ান্ত সিদ্ধান্ত গ্রহণ',
      'টাকা, বড় চুক্তি, বড় প্রজেক্ট ও নতুন পার্টনারশিপের চূড়ান্ত অনুমোদন',
      'কর্পোরেট সম্পর্ক ও ব্যবসার সামগ্রিক দিকনির্দেশনা',
    ],
    approvalAuthority: '100% Ownership & Final Financial / Contract Authority',
  },
  {
    id: 'role-chairman',
    title: 'Chairman (Guardian & Board Oversight)',
    titleBn: 'চেয়ারম্যান — ম্যাডাম (কোম্পানির অভিভাবক ও মাসিক পর্যবেক্ষক)',
    holder: 'Chairman (Madam)',
    department: 'Board & Family Governance',
    reportsTo: 'Board / Family Stewardship',
    monthlyBudgetBdt: 0,
    status: 'Active',
    responsibilities: [
      'রোজকার সাইটের কাজ নয়—মাসে একবার কোম্পানির সার্বিক পথচলা ও টাকার হিসাব দেখা',
      'বড় জমি, বড় বিনিয়োগ ও বড় পার্টনারশিপে পারিবারিক দিক থেকে সম্মতি ও আস্থা প্রদান',
      'প্রতিষ্ঠানের নৈতিকতা, দীর্ঘমেয়াদি নিরাপত্তা ও অভিভাবকত্ব নিশ্চিত করা',
    ],
    approvalAuthority: 'Monthly Report Oversight & Major Land / Investment / Partnership Concurrence',
  },
  {
    id: 'role-sakib',
    title: 'Advisor to Founder & CEO | Engineering & Operations Lead',
    titleBn: 'MD Sakib Miah — Advisor to Founder & CEO & Engineering & Operations Lead',
    holder: 'MD Sakib Miah (Diploma Engineer - Civil)',
    department: 'Advisory, Engineering & Operations',
    reportsTo: 'Directly to Founder & CEO (Monthly Summary to Chairman)',
    monthlyBudgetBdt: 15000,
    status: 'Active',
    responsibilities: [
      'ফাউন্ডার ও সিইওর পরামর্শক হিসেবে ব্যবসায়িক পরিকল্পনা, BOQ, এস্টিমেশন ও কোটেশন তৈরি',
      'সাইট পরিদর্শন, সুপারভিশন, টিম পরিচালনা ও কোয়ালিটি কন্ট্রোল',
      'মাসে একবার চেয়ারম্যান (ম্যাডাম) ও সিইওর জন্য পূর্ণাঙ্গ প্রজেক্ট ও আর্থিক রিপোর্ট প্রস্তুত',
    ],
    approvalAuthority: 'Technical Sign-off, MB Verification & DOA Ops Lead',
  },
  {
    id: 'role-architect',
    title: 'Registered Architect / RAJUK Consultant',
    titleBn: 'রেজিস্টার্ড আর্কিটেক্ট ও রাজউক কনসালট্যান্ট',
    holder: 'Empaneled Partner Consultant',
    department: '01. Architecture & Engineering',
    reportsTo: 'Founder & CEO / Operations Lead',
    monthlyBudgetBdt: 10000,
    status: 'On-Call Syndicate',
    responsibilities: ['রাজউক / পৌরসভা অনুমোদনের ড্রয়িং ও IAB সিল-স্বাক্ষর', 'কমপ্লেক্স 3D ও স্ট্রাকচারাল ভেটিং সাপোর্ট'],
    approvalAuthority: 'Statutory Plan Vetting (Per-Project Fee)',
  },
  {
    id: 'role-site-sup',
    title: 'Junior Site Supervisor / Foreman',
    titleBn: 'সাইট সুপারভাইজার ও ফোরম্যান',
    holder: 'Hiring when Active Sites >= 2',
    department: '02. Construction & Supervision',
    reportsTo: 'MD Sakib Miah',
    monthlyBudgetBdt: 14000,
    status: 'Hiring Priority',
    responsibilities: ['দৈনিক মিস্ত্রী হাজিরা ও কিউরিং তদারকি', 'সাইটের ছবি-সহ দৈনিক রিপোর্ট প্রেরণ ও চালান গ্রহণ'],
    approvalAuthority: 'Daily Site Log Only (No Financial Sign-off)',
  },
  {
    id: 'role-procurement',
    title: 'Procurement & Labor Coordinator',
    titleBn: 'প্রকিউরমেন্ট ও লেবার সমন্বয়কারী',
    holder: 'Growth Phase Allocation',
    department: '05. Procurement & Partnerships',
    reportsTo: 'MD Sakib Miah',
    monthlyBudgetBdt: 12000,
    status: 'Hiring Priority',
    responsibilities: ['তিনটি ভেন্ডর থেকে দর সংগ্রহ ও সাইটে মালামাল পৌঁছানো', '১১টি ট্রেডের মিস্ত্রী রোস্টার সমন্বয়'],
    approvalAuthority: 'Price Comparison & Challan Tracking',
  },
  {
    id: 'role-bdm',
    title: 'Business Development & Client Coordinator',
    titleBn: 'বিজনেস ডেভেলপমেন্ট ও ক্লায়েন্ট সমন্বয়কারী',
    holder: 'Phase 02–03 Growth Role',
    department: '05. Business Development',
    reportsTo: 'Founder & CEO / Operations Lead',
    monthlyBudgetBdt: 10000,
    status: 'Hiring Priority',
    responsibilities: ['ডিজিটাল মার্কেটিং লিড ফলোআপ ও সাইট ভিজিট সিডিউল', 'কর্পোরেট ও এএমসি প্রপোজাল বিতরণ'],
    approvalAuthority: 'Lead Intake & Appointment Scheduling',
  },
];

export const ALL_17_ROLES_CATALOG: string[] = [
  '১. Founder & CEO (জনাব বাবুল সাহেব — চূড়ান্ত অনুমোদন)',
  '২. Chairman (ম্যাডাম — অভিভাবক ও মাসিক পর্যবেক্ষণ)',
  '৩. MD Sakib Miah (Advisor to Founder & CEO | Eng. & Ops Lead)',
  '৪. Architect / CAD Designer',
  '৫. Structural Engineer (Consultant)',
  '৬. Estimation & BOQ Engineer',
  '৭. Senior / Junior Site Engineer',
  '৮. Site Supervisor / Foreman',
  '৯. Quality Control & Safety Officer',
  '১০. Interior Designer / 3D Visualizer',
  '১১. Procurement & Vendor Coordinator',
  '১২. Material & Inventory Keeper',
  '১৩. Labor / Sub-Contractor Coordinator',
  '১৪. Business Development & Sales Executive',
  '১৫. Accounts & Billing Officer',
  '১৬. Admin & HR Coordinator',
  '১৭. After-Sales & AMC Officer',
];

export const REPORTING_CADENCES: ReportingCadence[] = [
  {
    cadence: 'Daily Site & Operations Report',
    titleBn: 'দৈনিক রিপোর্টিং (সাইট ও অপারেশনস)',
    owner: 'Site Supervisor / MD Sakib Miah → Founder & CEO',
    items: ['আজকের সম্পন্ন কাজ ও মিস্ত্রী হাজিরা সংখ্যা', 'সাইটে আসা মালামালের চালান ও ব্যয়ের হিসাব', 'সাইটের ছবি, অগ্রগতি (%) এবং কোনো সমস্যা থাকলে তাৎক্ষণিক সমাধান'],
  },
  {
    cadence: 'Weekly Management Review (30–60 min)',
    titleBn: 'সাপ্তাহিক ম্যানেজমেন্ট মিটিং (প্রতি সপ্তাহে)',
    owner: 'Founder & CEO + MD Sakib Miah',
    items: ['নতুন লিড ও চলমান কোটেশন স্ট্যাটাস', 'সক্রিয় প্রজেক্টগুলোর বাজেট বনাম প্রকৃত খরচ', 'ভেন্ডর, মিস্ত্রী ও ক্লায়েন্ট ফলোআপ এবং আগামী সপ্তাহের অগ্রাধিকার'],
  },
  {
    cadence: 'Monthly Executive Review',
    titleBn: 'মাসিক এক্সিকিউটিভ ও চেয়ারম্যান রিভিউ (মাসে একবার)',
    owner: 'Chairman (ম্যাডাম) + Founder & CEO + MD Sakib Miah',
    items: ['চেয়ারম্যান (ম্যাডাম)-এর সামনে কোম্পানির মাসিক পথচলা ও টাকার স্বচ্ছ হিসাব উপস্থাপন', 'মাসিক মোট আয়, গ্রস প্রফিট, অপারেটিং ব্যয় ও ক্যাশ-ব্যালেন্স অডিট', 'বড় কোনো জমি, বড় বিনিয়োগ বা বড় পার্টনারশিপ প্রস্তাবনায় ম্যাডাম ও সিইওর যৌথ সম্মতি'],
  },
];

export const COMPLIANCE_CHECKLIST: ComplianceItem[] = [
  { code: '০১', title: 'Trade License Validity', titleBn: 'ট্রেড লাইসেন্স হালনাগাদ', requirement: 'ইঞ্জিনিয়ারিং, কনস্ট্রাকশন ও সাপ্লাই ক্যাটাগরিসহ সিটি কর্পোরেশন/পৌরসভার বৈধ লাইসেন্স।', verificationNote: 'মেয়াদ ও ব্যবসার ধরন প্রচলিত সরকারি নিয়ম অনুযায়ী যাচাইযোগ্য।' },
  { code: '০২', title: 'TIN & BIN / VAT Registration', titleBn: 'TIN ও VAT/BIN নিবন্ধন', requirement: 'কর্পোরেট ও প্রাতিষ্ঠানিক প্রজেক্ট বিলের জন্য হালনাগাদ e-TIN ও প্রযোজ্য ক্ষেত্রে BIN নিবন্ধন।', verificationNote: 'বার্ষিক টার্নওভার সীমা ও এনবিআর (NBR) নীতিমালা অনুযায়ী যাচাই করতে হবে।' },
  { code: '০৩', title: 'RAJUK ECPS & Building Code', titleBn: 'রাজউক (ECPS) ও BNBC কোড', requirement: 'নতুন ভবন নির্মাণে রাজউকের ইলেকট্রনিক কনস্ট্রাকশন পারমিটিং সিস্টেম (ECPS) ও BNBC অনুসরণ।', verificationNote: 'প্ল্যান অনুমোদন, ভূমি ছাড়পত্র ও নিবন্ধিত প্রকৌশলীর সিল বাধ্যতামূলক।' },
  { code: '০৪', title: 'Site Safety & Written Contracts', titleBn: 'লিখিত চুক্তি ও সাইট সেফটি', requirement: 'প্রতিটি ক্লায়েন্ট ও সাব-কন্ট্রাক্টরের সাথে সুস্পষ্ট কাজের পরিধি, সময়সীমা ও পেমেন্ট শর্তের লিখিত চুক্তি।', verificationNote: 'দুর্ঘটনা রোধে পিপিই (হেলমেট, গ্লাভস, সেফটি বেল্ট) নিশ্চিতকরণ।' },
];

export const FIRST_30_DAYS_PLAN: First30DayWeek[] = [
  {
    week: 'Week 01',
    title: 'Governance, Profiles & Audit',
    titleBn: 'অনুমোদন, প্রোফাইল ও প্রাথমিক অডিট',
    tasks: ['এমডির সাথে প্রস্তাবনা পর্যালোচনা ও লিখিত DOA নীতি চূড়ান্তকরণ', '৮টি মূল ও ১২টি নতুন সার্ভিসের রেট কার্ড ও কোম্পানি প্রোফাইল প্রস্তুত', 'ট্রেড লাইসেন্স, অফিস সেটআপ ও বিদ্যমান টিম তালিকা হালনাগাদ'],
  },
  {
    week: 'Week 02',
    title: 'Database, Tools & Templates',
    titleBn: 'ভেন্ডর ডাটাবেস ও স্ট্যান্ডার্ড ফরম্যাট',
    tasks: ['৩টি করে প্রধান মালামাল সাপ্লায়ার ও ১১ ট্রেডের মিস্ত্রী তালিকা তৈরি', 'স্ট্যান্ডার্ড BOQ, ডাটা শিট, কোটেশন ও ইনভয়েস টেমপ্লেট চালু', 'সাইট পরিদর্শনের সরঞ্জাম ও স্যাম্পল বুক গুছিয়ে নেওয়া'],
  },
  {
    week: 'Week 03',
    title: 'Marketing Launch & Site Visits',
    titleBn: 'মার্কেটিং শুরু ও সাইট ভিজিট',
    tasks: ['উত্তরা, গাজীপুর ও মিরপুরে ডিজিটাল পেজ ও প্রোপার্টি মালিকদের সাথে যোগাযোগ শুরু', 'প্রথম ১০টি সম্ভাব্য ক্লায়েন্টের তালিকা ও সাইট পরিদর্শন সম্পন্ন', 'কমপক্ষে ৩টি কোটেশন ও BOQ ক্লায়েন্টের কাছে উপস্থাপন'],
  },
  {
    week: 'Week 04',
    title: 'First Deal Closure & 30-Day Review',
    titleBn: 'প্রথম কাজ চূড়ান্ত ও ৩০-দিনের অডিট',
    tasks: ['প্রথম ফিনিশিং/রিপেয়ার বা ইন্টেরিয়র প্রজেক্টের চুক্তি ও অ্যাডভান্স সংগ্রহ', '১ম মাসের লিড, খরচ ও কাজের রিপোর্ট এমডির সামনে উপস্থাপন', 'দ্বিতীয় মাসের প্রজেক্ট পাইপলাইন ও বোনাস লক্ষ্যমাত্রা নির্ধারণ'],
  },
];

export const TEN_POINT_RESOLUTION = [
  '০১. "আমরা কথায় নয়, কাজে বিশ্বাসী"—এই মূলমন্ত্রে ইতিবাচক ও সৎ কর্মপন্থায় বাবুল ইঞ্জিনিয়ারিং পরিচালিত হবে।',
  '০২. ফাউন্ডার ও সিইও জনাব বাবুল সাহেব কোম্পানির একমাত্র মালিক এবং টাকা, চুক্তি, বড় কাজ ও নতুন পার্টনারশিপের চূড়ান্ত সিদ্ধান্তদাতা থাকবেন।',
  '০৩. চেয়ারম্যান (ম্যাডাম) প্রতিষ্ঠানের অভিভাবক হিসেবে মাসে একবার রিপোর্ট ও হিসাব দেখবেন এবং বড় জমি, বিনিয়োগ ও পার্টনারশিপে সম্মতি দেবেন।',
  '০৪. MD Sakib Miah ফাউন্ডার ও সিইও জনাব বাবুল সাহেবের সরাসরি অধীনে Advisor to Founder & CEO এবং Engineering & Operations Lead হিসেবে কাজ পরিচালনা করবেন।',
  '০৫. সবার কাজের পরিধি ও স্বচ্ছতা রক্ষায় লিখিত Delegation of Authority (DOA) কার্যকর করা হবে।',
  '০৬. ৮টি মূল সার্ভিসের পাশাপাশি দ্রুত আয়ের ১২টি সম্প্রসারিত সার্ভিস ধাপে ধাপে চালু করা হবে।',
  '০৭. প্রাথমিক ১,৩০,০০০ টাকার এককালীন ও ৪১,০০০ টাকার মাসিক লিন বাজেট থেকে ব্যয় নিয়ন্ত্রণ করা হবে।',
  '০৮. "Revenue ≠ Gross Profit ≠ Net Profit" নীতিতে প্রতিটি প্রজেক্টের আলাদা লাভ-ক্ষতি হিসাব ও স্বচ্ছ ভাউচার রাখা হবে।',
  '০৯. ২৫/৩০/২৫/২০% মাইলস্টোন পেমেন্ট ছাড়া কোনো বড় সাইটে ঋণাত্মক ক্যাশফ্লোতে যাওয়া হবে না।',
  '১০. উৎসাহ, অনুপ্রেরণা ও প্রতি মাসে চেয়ারম্যান ও সিইওর সামনে স্বচ্ছ হিসাব উপস্থাপনের মাধ্যমে ক্লায়েন্ট ও টিমের আস্থা ধরে রাখা হবে।',
];

export const DECISION_TRACKER_DEFAULTS: DecisionTrackerItem[] = [
  { id: 'dec-1', title: 'Approve 3-Pillar Leadership (Founder & CEO Babul Saheb, Chairman Madam & Advisor/Ops Lead) & Core Motto', titleBn: '৩-স্তরের নেতৃত্ব কাঠামো (জনাব বাবুল সাহেব, ম্যাডাম ও MD Sakib Miah) এবং কর্মদর্শন অনুমোদন', defaultStatus: 'Pending Review' },
  { id: 'dec-2', title: 'Approve MD Sakib Miah Role (Advisor to Founder & CEO | Eng. & Ops Lead) + Written DOA', titleBn: 'MD Sakib Miah-এর পদবি ও লিখিত DOA নীতি অনুমোদন', defaultStatus: 'Pending Review' },
  { id: 'dec-3', title: 'Approve 5-Division Service Architecture & Fast-Cash Finishing Priority', titleBn: '৫টি ডিভিশন ও দ্রুত আয়ের সার্ভিস ক্যাটালগ অনুমোদন', defaultStatus: 'Pending Review' },
  { id: 'dec-4', title: 'Approve Lean Setup Budget (৳1,30,000 Phased Allocation)', titleBn: 'প্রাথমিক সেটআপ বাজেট (ধাপে ধাপে ৳১,৩০,০০০) অনুমোদন', defaultStatus: 'Pending Review' },
  { id: 'dec-5', title: 'Approve Monthly Chairman Financial Oversight & 30/60/90-Day Review Plan', titleBn: 'মাসিক চেয়ারম্যান হিসাব-রিভিউ ও ৩০/৬০/৯০ দিনের পারফরম্যান্স পরিকল্পনা অনুমোদন', defaultStatus: 'Pending Review' },
];

export const STRATEGIC_RECOMMENDATIONS = [
  { no: '০১', title: 'প্রথমে দ্রুত-আয়ের কাজে মনোযোগ দিন', detail: 'বড় ভবন নির্মাণের পাশাপাশি ফ্লোর গ্রাইন্ডিং, টাইলস, পেইন্ট, অ্যালুমিনিয়াম ও এসএস রেলিংয়ের ১৫–৩০ দিনের কাজ দিয়ে দ্রুত ক্যাশফ্লো তৈরি করুন।' },
  { no: '০২', title: 'কম খরচে প্রমাণিত ফলাফল দিয়ে এগোন', detail: 'একবারে বড় অফিস বা অতিরিক্ত স্থায়ী স্টাফ না নিয়ে সাপ্তাহিক ফলাফল ও প্রজেক্ট আয়ের সাথে মিলিয়ে টিম বাড়ান।' },
  { no: '০৩', title: 'প্রতিটি ধাপে লিখিত চুক্তি ও ডকুমেন্টেশন', detail: 'মৌখিক কথার পরিবর্তে প্রতিটি কোটেশন, ভ্যারিয়েশন ও মিস্ত্রী বিল লিখিত ফরম্যাটে অনুমোদন করুন।' },
  { no: '০৪', title: 'আর্থিক অনুমান থেকে আলাদা প্রফিট ট্র্যাকিং', detail: 'মোট বিলকে (Revenue) লাভ ভাববেন না; প্রতিটি প্রজেক্টের সরাসরি খরচ ও অফিস ব্যয় বাদ দিয়ে নিট লাভ হিসাব রাখুন।' },
  { no: '০৫', title: 'ডেলিভারি কোয়ালিটি দিয়ে ব্র্যান্ড তৈরি', detail: 'সময়মতো কাজ হস্তান্তর ও ফিনিশিংয়ের মান বজায় রাখলে প্রতিটি ক্লায়েন্ট নতুন রেফারেল নিয়ে আসবে।' },
  { no: '০৬', title: '৬–১২ মাসে টেকসই প্রবৃদ্ধি', detail: 'প্রথম ৯০ দিন ভিত্তি শক্ত করার পর কর্পোরেট অ্যানুয়াল মেইনটেন্যান্স (AMC) ও ডেভেলপার সাব-কন্ট্রাক্ট চুক্তি বাড়ান।' },
];

export const SEARCH_CORPUS = [
  ...BUSINESS_DIVISIONS.map((d) => ({
    id: `div-${d.code}`,
    category: `Division ${d.code}`,
    title: `${d.name} (${d.nameBn})`,
    summary: `${d.scopeSummary}. Delivery Model: ${d.deliveryModel}`,
  })),
  ...SERVICES_CATALOG.map((s) => ({
    id: `svc-${s.code}`,
    category: `Service ${s.code} · ${s.divisionLabel}`,
    title: `${s.title} (${s.titleBn})`,
    summary: `${s.summary} Deliverables: ${s.deliverables.join(', ')}. Rate: ${s.rateGuide}. Lead Role: ${s.sakibRole}`,
  })),
  ...NEW_SERVICES_EXPANSION.map((n) => ({
    id: `new-svc-${n.no}`,
    category: 'Expanded Service',
    title: `${n.no}. ${n.title} (${n.titleBn})`,
    summary: `Execution: ${n.executionModel}. Target: ${n.targetSegment}. Revenue: ${n.revenueType}`,
  })),
  ...TWELVE_STEP_WORKFLOW.map((w) => ({
    id: `wf-${w.step}`,
    category: '12-Step Client Workflow',
    title: `Step ${w.step}: ${w.title} (${w.titleBn})`,
    summary: `Owner: ${w.owner}. Deliverable: ${w.deliverable}`,
  })),
  ...RISK_REGISTER.map((rk) => ({
    id: rk.id,
    category: `Risk Register · ${rk.category}`,
    title: `${rk.risk} (${rk.riskBn})`,
    summary: `Probability ${rk.probability}/5, Impact ${rk.impact}/5. Mitigation: ${rk.mitigation} Owner: ${rk.owner}`,
  })),
  ...COMPLIANCE_CHECKLIST.map((c) => ({
    id: `comp-${c.code}`,
    category: 'Legal & Compliance',
    title: `${c.title} (${c.titleBn})`,
    summary: `${c.requirement} Verification: ${c.verificationNote}`,
  })),
];
