export interface JobOpportunity {
  id: string;
  country: string;
  countryCode: string;
  flag: string;
  recruitmentRoute: string;
  position: string;
  salaryBDT: string;
  salaryLocal: string;
  workingHours: string;
  workingDays: string;
  processingTime?: string;
  packageIncludes: string[];
  totalPackageCost: string;
  paymentSchedule: {
    stage: string;
    amount: string;
    description: string;
  }[];
  additionalExpenses: {
    title: string;
    estimatedCost?: string;
    items: string[];
    importantNote?: string;
  };
  refundCondition: {
    highlight: string;
    terms: string;
  };
  warehouseSectorExamples?: string[];
  requiresIndiaTravel: boolean;
  status: 'Actively Recruiting' | 'Open for Consultation';
}

export interface DestinationRoute {
  id: string;
  routeTitle: string;
  from: string;
  fromFlag: string;
  to: string;
  toFlag: string;
  tagline: string;
  highlights: string[];
  currentStatus: string;
  isFeaturedWork?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  benefits: string[];
}

export interface LeadershipMember {
  name: string;
  role: string;
  location: string;
  locationCountry: string;
  locationFlag: string;
  whatsappNumber: string;
  whatsappLink: string;
  imageSrc: string;
  bio: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'work' | 'student' | 'financial';
}

export interface InquiryFormData {
  fullName: string;
  whatsappNumber: string;
  email: string;
  currentCountry: string;
  preferredDestination: string;
  applicationType: 'Work Visa' | 'Student Visa' | 'Scholarship Guidance' | 'General Consultation';
  interestedPositionOrStudyLevel: string;
  scholarshipInterest?: string;
  message: string;
  recipientAdvisor: 'sourav' | 'shadhin';
}

export type VisaStage = 'offer_letter' | 'eval' | 'evisa' | 'visa_sticker' | 'work_permit';

export interface VisaSuccessItem {
  id: string;
  title: string;
  stage: VisaStage;
  stageLabel: string;
  destination: 'Malaysia' | 'Poland' | 'Slovakia' | 'Czech Republic';
  destinationFlag: string;
  category: 'Student Visa' | 'Work Visa';
  candidateName: string;
  institutionOrEmployer: string;
  issueDate: string;
  imageSrc: string;
  blurSensitiveInfo: boolean;
  notes: string;
  featured?: boolean;
}
