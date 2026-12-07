import { JobOpportunity, DestinationRoute, ServiceItem, LeadershipMember, FAQItem, VisaSuccessItem } from '../types';

export const COMPANY_DETAILS = {
  name: 'FutureVision Gateway',
  tagline: 'Your Gateway to Global Opportunities',
  email: 'futurevisiongateway@gmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=61591962673389',
  office: {
    title: 'Malaysia Regional Office',
    building: 'Pacific Place @ Ara Damansara',
    street: 'Jalan PJU 1A/4A, Ara Damansara',
    city: '47301 Petaling Jaya, Selangor',
    country: 'Malaysia',
    mapsUrl: 'https://maps.google.com/?q=Pacific+Place+Ara+Damansara+Petaling+Jaya+Malaysia',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.896683516584!2d101.58739707584144!3d3.1221773968532454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4cf5efaa566d%3A0xe5da1df2775fba18!2sPacific%20Place%20%40%20Ara%20Damansara!5e0!3m2!1sen!2smy!4v1714000000000!5m2!1sen!2smy'
  },
  disclaimer:
    'FutureVision Gateway provides consultancy and application-support services. Visa issuance, work permits, admission, employment, and scholarship decisions are made by the relevant employers, institutions, and government authorities. No visa, employment, admission, or scholarship outcome is guaranteed. Service fees, additional expenses, and applicable refund conditions must be confirmed in writing before proceeding.',
};

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: 'Md Ruhul Amin Sourav',
    role: 'Co-Founder & Managing Director (MD)',
    location: 'Currently living in Czech Republic',
    locationCountry: 'Czech Republic',
    locationFlag: '🇨🇿',
    whatsappNumber: '+420 795 504 958',
    whatsappLink: 'https://wa.me/420795504958',
    imageSrc: '/assets/founder-sourav.jpeg',
    bio: 'Based in the Czech Republic, managing European institutional connections, process coordination, employer legalisation, and cross-border guidance for applicants navigating European migration corridors.',
  },
  {
    name: 'Md Shadhin Islam',
    role: 'Co-Founder & Director',
    location: 'Currently living in Malaysia',
    locationCountry: 'Malaysia',
    locationFlag: '🇲🇾',
    whatsappNumber: '+60 17-512 5974',
    whatsappLink: 'https://wa.me/60175125974',
    imageSrc: '/assets/cofounder-shadhin.png',
    bio: 'Based in Malaysia, directing Southeast Asian admissions, student visa operations (Offer Letter ➔ eVAL ➔ e-Visa), and European relocation pathways for candidates currently residing in Malaysia.',
  },
];

export const DEFAULT_VISA_SUCCESS_ITEMS: VisaSuccessItem[] = [
  {
    id: 'success-my-1',
    title: 'University Offer Letter (Admission Acceptance)',
    stage: 'offer_letter',
    stageLabel: 'Step 1: Official Offer Letter',
    destination: 'Malaysia',
    destinationFlag: '🇲🇾',
    category: 'Student Visa',
    candidateName: 'Tanvir A**** (Student Intake)',
    institutionOrEmployer: 'Accredited University, Kuala Lumpur',
    issueDate: 'October 2026',
    imageSrc: '/assets/visa-success.png',
    blurSensitiveInfo: true,
    notes: 'Official University Admission Letter granting formal enrollment eligibility for Bachelor of Business Administration.',
    featured: true,
  },
  {
    id: 'success-my-2',
    title: 'eVAL — Electronic Visa Approval Letter',
    stage: 'eval',
    stageLabel: 'Step 2: EMGS eVAL Approval',
    destination: 'Malaysia',
    destinationFlag: '🇲🇾',
    category: 'Student Visa',
    candidateName: 'Rakib H**** (Student Intake)',
    institutionOrEmployer: 'EMGS / Immigration Department of Malaysia',
    issueDate: 'October 2026',
    imageSrc: '/assets/visa-success.png',
    blurSensitiveInfo: true,
    notes: 'Verified Electronic Visa Approval Letter (eVAL) cleared by Education Malaysia Global Services (EMGS). Sensitive passport numbers blurred for privacy.',
    featured: true,
  },
  {
    id: 'success-my-3',
    title: 'e-Visa (Single Entry Visa — SEV)',
    stage: 'evisa',
    stageLabel: 'Step 3: Official e-Visa (SEV)',
    destination: 'Malaysia',
    destinationFlag: '🇲🇾',
    category: 'Student Visa',
    candidateName: 'Md. Faysal K****',
    institutionOrEmployer: 'High Commission of Malaysia',
    issueDate: 'November 2026',
    imageSrc: '/assets/visa-success.png',
    blurSensitiveInfo: true,
    notes: 'Single Entry Visa (SEV) stamped digitally upon eVAL approval, granting legal flight entry authorization into Malaysia.',
    featured: true,
  },
  {
    id: 'success-my-4',
    title: 'Malaysia Student Visa Sticker & Pass Endorsement',
    stage: 'visa_sticker',
    stageLabel: 'Step 4: Final Visa Success & Arrival',
    destination: 'Malaysia',
    destinationFlag: '🇲🇾',
    category: 'Student Visa',
    candidateName: 'Sabbir M****',
    institutionOrEmployer: 'Immigration Department of Malaysia',
    issueDate: 'November 2026',
    imageSrc: '/assets/visa-success.png',
    blurSensitiveInfo: true,
    notes: 'Completed in-country medical screening and formal multi-entry Student Pass passport sticker successfully endorsed.',
    featured: true,
  },
  {
    id: 'success-pl-1',
    title: 'Poland Official Work Permit (Zezwolenie na Pracę)',
    stage: 'work_permit',
    stageLabel: 'European Work Permit',
    destination: 'Poland',
    destinationFlag: '🇵🇱',
    category: 'Work Visa',
    candidateName: 'Jahangir A**** (Warehouse)',
    institutionOrEmployer: 'Logistics Center Poland (Wojewoda)',
    issueDate: 'October 2026',
    imageSrc: '/assets/visa-success.png',
    blurSensitiveInfo: true,
    notes: 'Type-A Poland Work Permit officially sanctioned by the Voivodeship Office for warehouse logistics operations.',
    featured: true,
  },
  {
    id: 'success-sk-1',
    title: 'Slovakia Work Authorization Approval',
    stage: 'work_permit',
    stageLabel: 'Slovak Work Permit',
    destination: 'Slovakia',
    destinationFlag: '🇸🇰',
    category: 'Work Visa',
    candidateName: 'Shahadat H****',
    institutionOrEmployer: 'Central European Distribution Hub',
    issueDate: 'September 2026',
    imageSrc: '/assets/visa-success.png',
    blurSensitiveInfo: true,
    notes: 'Government work permit authorization granted for 2-year European residency and employment pathway.',
    featured: true,
  },
];

export const FEATURED_JOBS: JobOpportunity[] = [
  {
    id: 'poland-warehouse-worker',
    country: 'Poland',
    countryCode: 'PL',
    flag: '🇵🇱',
    recruitmentRoute: 'Bangladesh to Poland',
    position: 'Warehouse Worker',
    salaryBDT: 'Approximately BDT 170,000 / month',
    salaryLocal: 'PLN 5,000 / month (approx.)',
    workingHours: '8 hours per day',
    workingDays: '5 days per week',
    packageIncludes: [
      'Official Poland Work Permit processing',
      'Employment contract coordination',
      'Poland Air Ticket included in package',
      'Documentation & embassy filing guidance',
    ],
    warehouseSectorExamples: ['Amazon', 'Lazada', 'Alibaba'],
    totalPackageCost: 'BDT 15,00,000 (15 Lakh)',
    paymentSchedule: [
      {
        stage: 'Stage 1: File Submission',
        amount: 'BDT 1,50,000',
        description: 'Payable at the time of initial file preparation and submission.',
      },
      {
        stage: 'Stage 2: Work Permit Approval',
        amount: 'BDT 1,50,000',
        description: 'Payable after the official Poland work permit is granted and verified.',
      },
      {
        stage: 'Stage 3: Visa Sticker Issued',
        amount: 'Remaining Balance',
        description: 'Payable strictly after the official visa sticker has been stamped in your passport.',
      },
    ],
    additionalExpenses: {
      title: 'Separate Expenses (Not Included in 15 Lakh Package)',
      items: [
        'Indian visa fee',
        'Travel and medical insurance',
        'Poland Embassy and visa-related fees',
        'Personal travel, accommodation & lodging expenses in India during the embassy interview process',
      ],
      importantNote:
        'Applicants from Bangladesh are required to travel to India for the Poland embassy interview and visa appointment. All India-related expenses are handled separately by the applicant.',
    },
    refundCondition: {
      highlight: 'BDT 1,00,000 Non-Refundable on Embassy Rejection',
      terms:
        'In the event of an official visa rejection by the Poland Embassy, an amount of BDT 1,00,000 will be retained as non-refundable administrative and handling fees, while the eligible remaining balance is subject to written refund terms.',
    },
    requiresIndiaTravel: true,
    status: 'Actively Recruiting',
  },
  {
    id: 'slovakia-warehouse-worker',
    country: 'Slovakia',
    countryCode: 'SK',
    flag: '🇸🇰',
    recruitmentRoute: 'Bangladesh to Slovakia',
    position: 'Warehouse Worker',
    salaryBDT: '€800 / month (equivalent in local currency)',
    salaryLocal: '€800 / month',
    workingHours: 'Standard European full-time shifts',
    workingDays: 'Standard working schedule',
    processingTime: 'Approximately 6 months',
    packageIncludes: [
      'Slovakia Work Permit application processing',
      'Employer documentation coordination',
      'Air Ticket included in package',
      'Pre-departure orientation & integration guidance',
    ],
    totalPackageCost: 'BDT 15,00,000 (15 Lakh)',
    paymentSchedule: [
      {
        stage: 'Stage 1: File Opening Fee',
        amount: 'BDT 1,50,000',
        description: 'Payable upon initiating your file and legal dossier compilation.',
      },
      {
        stage: 'Stage 2: Work Permit Approval',
        amount: 'BDT 1,50,000',
        description: 'Payable upon receipt of the verified Slovakian work authorization.',
      },
      {
        stage: 'Stage 3: Completion & Visa Stamping',
        amount: 'Remaining Balance',
        description: 'Payable according to the agreed formal milestone schedule before departure.',
      },
    ],
    additionalExpenses: {
      title: 'Separate Expenses (Not Included in Package)',
      estimatedCost: 'Approximately BDT 50,000',
      items: [
        'Indian visa application fee',
        'International travel & medical insurance',
        'Embassy visa submission fees',
      ],
      importantNote:
        'Applicants must travel to India for their Slovakian embassy appointment and biometric submission.',
    },
    refundCondition: {
      highlight: 'BDT 1,00,000 Non-Refundable on Embassy Rejection',
      terms:
        'In the event of an official visa rejection by the Slovakia Embassy, an amount of BDT 1,00,000 will be non-refundable to cover administrative and operational costs.',
    },
    requiresIndiaTravel: true,
    status: 'Actively Recruiting',
  },
];

export const DESTINATION_ROUTES: DestinationRoute[] = [
  {
    id: 'bd-my',
    routeTitle: 'Bangladesh → Malaysia',
    from: 'Bangladesh',
    fromFlag: '🇧🇩',
    to: 'Malaysia',
    toFlag: '🇲🇾',
    tagline: 'Education & Career Pathways in Southeast Asia',
    highlights: [
      'Structured Student Journey: Offer Letter ➔ eVAL ➔ e-Visa',
      'Student visa assistance for renowned universities',
      'Overseas employment opportunity information',
      'In-country support via our Malaysia Director office',
    ],
    currentStatus: 'Open for Consultation & Applications',
  },
  {
    id: 'bd-cz',
    routeTitle: 'Bangladesh → Czech Republic',
    from: 'Bangladesh',
    fromFlag: '🇧🇩',
    to: 'Czech Republic',
    toFlag: '🇨🇿',
    tagline: 'Schengen European Gateway for Work & Study',
    highlights: [
      'Work visa guidance and employer legalisation',
      'Student visa assistance for bachelor & master programs',
      'Scholarship opportunity guidance & eligibility screening',
      'On-ground presence through Managing Director in Prague',
    ],
    currentStatus: 'Open for Consultation',
  },
  {
    id: 'bd-sk',
    routeTitle: 'Bangladesh → Slovakia',
    from: 'Bangladesh',
    fromFlag: '🇧🇩',
    to: 'Slovakia',
    toFlag: '🇸🇰',
    tagline: 'Direct Central European Industrial & Higher Ed Routes',
    highlights: [
      'Active Warehouse Worker recruitment opportunity',
      'Student visa assistance and university admissions',
      'Scholarship guidance for accredited Slovak institutions',
      'Transparent 15 Lakh package with clear milestone payments',
    ],
    currentStatus: 'Featured Work Opportunity Available',
    isFeaturedWork: true,
  },
  {
    id: 'my-cz',
    routeTitle: 'Malaysia → Czech Republic',
    from: 'Malaysia',
    fromFlag: '🇲🇾',
    to: 'Czech Republic',
    toFlag: '🇨🇿',
    tagline: 'Cross-Border Transition for Residents in Malaysia',
    highlights: [
      'Work opportunity guidance for applicants currently in Malaysia',
      'Application dossier, police clearance & legalisation support',
      'Smooth coordination between Malaysia and Czech Republic offices',
      'European employment pathway advisory',
    ],
    currentStatus: 'Consultation Available',
  },
  {
    id: 'my-sk',
    routeTitle: 'Malaysia → Slovakia',
    from: 'Malaysia',
    fromFlag: '🇲🇾',
    to: 'Slovakia',
    toFlag: '🇸🇰',
    tagline: 'Schengen Work & Career Relocation from Southeast Asia',
    highlights: [
      'Work opportunity guidance for foreign workers/students in Malaysia',
      'Cross-border documentation and attestation assistance',
      'European industrial & logistics opportunity screening',
      'Direct WhatsApp advisory with both founders',
    ],
    currentStatus: 'Consultation Available',
  },
  {
    id: 'bd-pl',
    routeTitle: 'Bangladesh → Poland',
    from: 'Bangladesh',
    fromFlag: '🇧🇩',
    to: 'Poland',
    toFlag: '🇵🇱',
    tagline: 'High-Demand European Warehouse Logistics',
    highlights: [
      'Featured Warehouse Worker opportunity (~BDT 170k / month)',
      'Air ticket included in the 15 Lakh package',
      'Clear, staged milestone payments (1.5L file, 1.5L permit, balance on visa)',
      'Transparent refund policy (BDT 1L non-refundable on rejection)',
    ],
    currentStatus: 'Featured Work Opportunity Available',
    isFeaturedWork: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'work-visa',
    title: 'International Work Visa Guidance',
    description:
      'Step-by-step guidance navigating legal employment routes, work permits, document attestations, and embassy protocols for selected European and Asian destinations.',
    iconName: 'Briefcase',
    benefits: [
      'Route suitability evaluation',
      'Legal work permit tracking',
      'Embassy appointment advisory',
    ],
  },
  {
    id: 'student-visa',
    title: 'Student Visa Assistance',
    description:
      'Complete milestone-based admission & student visa pathway (Offer Letter ➔ eVAL approval ➔ e-Visa ➔ Onboarding) for institutions in Malaysia, Czech Republic, and Slovakia.',
    iconName: 'GraduationCap',
    benefits: [
      'Course & university selection',
      'EMGS eVAL process management',
      'Student visa dossier compilation',
    ],
  },
  {
    id: 'scholarships',
    title: 'Scholarship Opportunity Guidance',
    description:
      'Identification of realistic government, university, and merit-based scholarship schemes matching your academic profile with honest eligibility assessments.',
    iconName: 'Award',
    benefits: [
      'Eligibility criteria review',
      'Application timeline planning',
      'Transparent funding reality check',
    ],
  },
  {
    id: 'overseas-jobs',
    title: 'Overseas Job Opportunities',
    description:
      'Accurate information regarding verified recruitment pipelines for warehouse, logistics, and skilled roles with full financial transparency on packages and fees.',
    iconName: 'Globe2',
    benefits: [
      'Verified position specifications',
      'Clear salary and working hours breakdown',
      'Transparent contract review',
    ],
  },
  {
    id: 'documentation',
    title: 'Application & Documentation Support',
    description:
      'Thorough scrutiny of certificates, police clearances, financial guarantees, apostille requirements, and translations to minimize processing delays.',
    iconName: 'FileCheck',
    benefits: [
      'Apostille and attestation guidance',
      'Certified translation checks',
      'Embassy checklist validation',
    ],
  },
  {
    id: 'interview-prep',
    title: 'Interview Preparation Guidance',
    description:
      'Targeted coaching for embassy interviews and employer screenings, including simulated Q&A sessions and compliance awareness.',
    iconName: 'Users',
    benefits: [
      'Embassy question patterns',
      'Confidence and clarity coaching',
      'Documentation handling during interview',
    ],
  },
  {
    id: 'pre-departure',
    title: 'Travel & Pre-Departure Guidance',
    description:
      'Essential orientation before departing your home country, covering flight itineraries, transit requirements (including India travel where required), and initial settlement.',
    iconName: 'PlaneTakeoff',
    benefits: [
      'Transit & transit visa advice',
      'Packing & airport procedures',
      'Accommodation & onboarding tips',
    ],
  },
  {
    id: 'career-consultation',
    title: 'International Career Consultation',
    description:
      'Strategic one-on-one sessions evaluating whether working in Europe or studying in Southeast Asia aligns with your long-term residency and financial objectives.',
    iconName: 'Compass',
    benefits: [
      'Personalized roadmap discussion',
      'Realistic timeline assessment',
      'Direct access to leadership in CZ & MY',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Your Inquiry',
    description:
      'Complete our structured application form or reach out via WhatsApp with your personal background, preferred destination, and pathway of interest.',
  },
  {
    step: '02',
    title: 'Initial Consultation',
    description:
      'Connect directly with Managing Director Sourav (Czech Republic) or Director Shadhin (Malaysia) for an honest discussion on requirements and eligibility.',
  },
  {
    step: '03',
    title: 'Eligibility & Opportunity Discussion',
    description:
      'Review currently available packages (such as Poland or Slovakia warehouse roles) or student intakes, along with all associated costs and timelines.',
  },
  {
    step: '04',
    title: 'Documentation & File Preparation',
    description:
      'Compile required legal paperwork, police clearances, medical certificates, and educational credentials under our systematic verification checklist.',
  },
  {
    step: '05',
    title: 'Application / Employer Process',
    description:
      'Submission for official work permit clearance or university Offer Letter & EMGS eVAL approval, tracking progress through responsible channels.',
  },
  {
    step: '06',
    title: 'Visa Decision & Next Steps',
    description:
      'e-Visa issuance or Embassy appointment filing (including India transit where applicable). Milestone payments are honored strictly per our written terms.',
  },
  {
    step: '07',
    title: 'Pre-Departure Guidance',
    description:
      'Flight ticket coordination, pre-travel briefings, and connection with our network in Europe and Malaysia to ensure a smooth transition.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Direct International Presence',
    description:
      'Our founders are physically on the ground in the Czech Republic and Malaysia, providing real-time local insight and direct overseas coordination.',
    icon: 'Building2',
  },
  {
    title: 'Multiple Destination Guidance',
    description:
      'Specialized expertise connecting applicants from Bangladesh and Malaysia to key destinations including Czech Republic, Slovakia, and Poland.',
    icon: 'Navigation',
  },
  {
    title: 'Direct Founder Communication',
    description:
      'No call-center intermediaries. You speak directly with MD Md Ruhul Amin Sourav (+420 795 504 958) or Director Md Shadhin Islam (+60 17-512 5974).',
    icon: 'MessageSquare',
  },
  {
    title: 'Uncompromised Transparency',
    description:
      'Full disclosure of package fees, milestone payment stages, separate India travel costs, and non-refundable terms before you commit a single penny.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Tailored Personalized Support',
    description:
      'Whether you are seeking European logistics employment or higher education with scholarship opportunities, we tailor guidance to your profile.',
    icon: 'UserCheck',
  },
  {
    title: 'Strict Ethical Standards',
    description:
      'We do not promise fake guarantees or 100% success rates. We offer professional, compliant, and transparent migration and education support.',
    icon: 'Scale',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'Which countries does FutureVision Gateway currently serve?',
    answer:
      'We focus on strategic international pathways connecting Bangladesh and Malaysia to key destinations including Poland, Slovakia, and the Czech Republic, as well as student and work pathways within Malaysia.',
    category: 'general',
  },
  {
    question: 'Do you provide both work and student visa guidance?',
    answer:
      'Yes. For student visas (especially Malaysia), we guide candidates through the full journey: University Offer Letter ➔ EMGS eVAL approval ➔ Single Entry e-Visa (SEV) ➔ Campus Arrival and Student Pass endorsement. For work visas, we provide verified opportunities such as warehouse worker positions in Poland and Slovakia.',
    category: 'general',
  },
  {
    question: 'Can applicants from Bangladesh apply for opportunities in Malaysia, Czech Republic, and Slovakia?',
    answer:
      'Yes. Applicants from Bangladesh can consult with us for student and work visa pathways to Malaysia, Czech Republic, and Slovakia. Please note that specific requirements, language proficiencies, and embassy appointment procedures differ by destination.',
    category: 'work',
  },
  {
    question: 'Can applicants living in Malaysia explore opportunities in Czech Republic and Slovakia?',
    answer:
      'Yes. We support candidates currently resident in Malaysia (both students and workers) who wish to explore legal European work pathways to the Czech Republic or Slovakia. Our Director Md Shadhin Islam is based in Petaling Jaya, Malaysia to assist with document preparation and attestation.',
    category: 'work',
  },
  {
    question: 'What documents are required to start an application?',
    answer:
      'Typically, you will need a valid passport (minimum 2 years validity recommended), updated CV/resume, police clearance certificate, educational certificates, recent passport-sized photographs, and applicable national identity documents. Specific additional requirements will be outlined during your initial evaluation.',
    category: 'general',
  },
  {
    question: 'How does the payment schedule work?',
    answer:
      'Our payments are strictly structured in transparent milestones. For example, for the Poland Warehouse Worker package: Stage 1 (BDT 1,50,000) is paid with file submission; Stage 2 (BDT 1,50,000) is paid only after your official work permit is approved; and the remaining balance is paid after the visa sticker is issued in your passport. Similar milestone structures apply to our Slovakia opportunity.',
    category: 'financial',
  },
  {
    question: 'Are air tickets included in every package?',
    answer:
      'For our featured Warehouse Worker packages in Poland and Slovakia, the air ticket to the destination country is included in the total BDT 15 Lakh package cost. However, internal travel or transit flights (e.g. traveling from Bangladesh to India for embassy appointments) are not included and must be arranged separately.',
    category: 'financial',
  },
  {
    question: 'What happens if the embassy rejects a visa application?',
    answer:
      'Transparency is our core principle. For both the Poland and Slovakia work visa opportunities, if an applicant is rejected by the respective embassy, an amount of BDT 1,00,000 is non-refundable to cover administrative, processing, and legal documentation expenditures. The remainder is treated according to the signed written agreement.',
    category: 'financial',
  },
  {
    question: 'Are India visa and embassy-related expenses included in the 15 Lakh package?',
    answer:
      'No. Because applicants from Bangladesh are required to travel to India for the Poland and Slovakia embassy interviews, expenses such as the Indian visa fee, travel and medical insurance, embassy submission fees, and personal travel/lodging in India are separate costs (estimated at around BDT 50,000 for Slovakia) and must be paid by the applicant.',
    category: 'financial',
  },
  {
    question: 'How can I contact the team directly?',
    answer:
      'You can contact our Managing Director Md Ruhul Amin Sourav in Czech Republic at +420 795 504 958 (WhatsApp) or our Director Md Shadhin Islam in Malaysia at +60 17-512 5974 (WhatsApp). You can also email us at futurevisiongateway@gmail.com or visit our office at Pacific Place @ Ara Damansara, Petaling Jaya, Malaysia.',
    category: 'general',
  },
];
