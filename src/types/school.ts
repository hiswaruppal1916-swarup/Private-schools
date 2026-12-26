export type GalleryCategory =
  | 'All'
  | 'Campus'
  | 'Classrooms'
  | 'Hostel'
  | 'Food & Dining'
  | 'Sports'
  | 'Cultural Events'
  | 'School Functions'
  | 'Student Activities';

export interface SiteContent {
  schoolName: string;
  bengaliName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroDescription: string;
  aboutHeadline: string;
  aboutIntro: string;
  philosophy: string;
  vision: string;
  mission: string;
  values: string[];
  academicNote: string;
  boardAffiliationNote: string;
  residentialHeadline: string;
  residentialIntro: string;
  diningHeadline: string;
  diningIntro: string;
  diningDisclaimer: string;
  routineDisclaimer: string;
  officialAddress: string;
  addressConfirmed: boolean;
  phone: string;
  whatsapp: string;
  email: string;
  officeHours: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  googlePlaceId: string;
  googleReviewsUrl: string;
  googleReviewsApiEndpoint: string;
  privacyContactEmail: string;
}

export interface AcademicLevel {
  id: string;
  title: string;
  classRange: string;
  summary: string;
  details: string[];
  imageUrl: string;
  isRepresentative: boolean;
  curriculumNote: string;
}

export interface HostelSection {
  id: string;
  key: 'accommodation' | 'care' | 'environment';
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  imageUrl: string;
  isRepresentative: boolean;
}

export interface DailyRoutineItem {
  id: string;
  period: string;
  timeLabel: string;
  activity: string;
  description: string;
  confirmed: boolean;
}

export interface WeeklyMenuDay {
  day: string;
  breakfast: string;
  lunch: string;
  eveningSnack: string;
  dinner: string;
  isTemplate: boolean;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  isRepresentative: boolean;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  imageUrl: string;
  isAuthentic: boolean;
  createdAt: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  dateLabel: string;
  active: boolean;
}

export interface VerifiedReview {
  id: string;
  reviewerName: string;
  rating: number;
  text: string;
  dateLabel: string;
  source: 'google_verified' | 'school_verified';
  profileImageUrl?: string;
}

export interface AdmissionEnquiry {
  id: string;
  parentName: string;
  studentName: string;
  applyingClass: string;
  contactNumber: string;
  whatsappNumber?: string;
  email?: string;
  hostelRequirement: 'Residential (Hostel)' | 'Day Scholar Enquiry' | 'Need Guidance';
  message: string;
  status: 'new' | 'contacted' | 'scheduled' | 'archived';
  createdAt: string;
}

export interface PhotoRemovalRequest {
  id: string;
  requesterName: string;
  relationship: string;
  contactNumber: string;
  email?: string;
  photoDescription: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
}

export interface SchoolDatabaseState {
  siteContent: SiteContent;
  academicLevels: AcademicLevel[];
  hostelSections: HostelSection[];
  dailyRoutine: DailyRoutineItem[];
  weeklyMenu: WeeklyMenuDay[];
  facilities: FacilityItem[];
  gallery: GalleryItem[];
  announcements: AnnouncementItem[];
  reviews: VerifiedReview[];
  enquiries: AdmissionEnquiry[];
  removalRequests: PhotoRemovalRequest[];
}
