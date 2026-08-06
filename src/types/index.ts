export type ViewMode = 
  | 'home'
  | 'screenings'
  | 'screening-detail'
  | 'originals'
  | 'events'
  | 'gallery'
  | 'news'
  | 'team'
  | 'about'
  | 'contact'
  | 'student-portal'
  | 'admin'
  | '403';


export type ScreeningStatus = 'featured' | 'upcoming' | 'past';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Screening {
  id: string;
  title: string;
  tagline: string;
  synopsis: string;
  bannerUrl: string;
  posterUrl: string;
  trailerUrl: string;
  date: string;
  time: string;
  venue: string;
  organizer: string;
  status: ScreeningStatus;
  format: '4K IMAX Remaster' | 'Directing Cut' | 'Exclusive Premiere' | 'Student Showcase';
  totalPasses: number;
  passesBooked: number;
  faqs: FAQItem[];
  announcements: string[];
  gallery: string[];
}

export interface CastMember {
  name: string;
  role: string;
  imageUrl?: string;
}

export interface CrewMember {
  name: string;
  job: string;
}

export type ProductionStatus = 
  | 'concept'
  | 'script'
  | 'pre_production'
  | 'filming'
  | 'post_production'
  | 'sound_score'
  | 'festival'
  | 'released'
  | 'archived';

export interface FilmOriginal {
  id: string;
  title: string;
  genre: string;
  duration: string;
  releaseYear: number;
  director: string;
  synopsis: string;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl: string;
  productionStatus?: ProductionStatus;
  cast: CastMember[];
  crew: CrewMember[];
  awards: string[];
  behindTheScenes: string[];
  productionNotes: string;
}




export type EventCategory = 'Workshops' | 'Competitions' | 'Film Festivals' | 'Orientation' | 'Guest Sessions';

export interface ScheduleItem {
  time: string;
  title: string;
  speaker?: string;
  description: string;
}

export interface FMCEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  description: string;
  heroBanner: string;
  registrationOpen: boolean;
  maxSlots: number;
  registeredCount: number;
  schedule: ScheduleItem[];
  highlights: string[];
  gallery: string[];
  price?: string; // "Free" or "₹199"
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Screenings' | 'Behind The Scenes' | 'Workshops' | 'On Set' | 'Awards';
  imageUrl: string;
  caption: string;
  photographer?: string;
  date: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Announcement' | 'Screening Update' | 'Workshop News' | 'Competition Result' | 'Production Diary' | 'Achievement';
  publishDate: string;
  author: string;
  summary: string;
  content: string;
  imageUrl: string;
  readTime: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'Direction' | 'Cinematography' | 'Post Production' | 'Screenwriting' | 'Event Management' | 'Executive Board';
  portraitUrl: string;
  bio: string;
  projects: string[];
  achievements: string[];
  socials: {
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    email?: string;
  };
  memberSince: string;
}

export interface DigitalPassData {
  bookingId: string;
  screeningId: string;
  movieTitle: string;
  posterUrl: string;
  studentName: string;
  rollNumber: string;
  branch: string;
  year: string;
  mobileNumber: string;
  email: string;
  passesCount: number;
  venue: string;
  date: string;
  time: string;
  bookingTimestamp: string;
  checkedIn: boolean;
  checkedInTimestamp?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNumber: string;
  branch: string;
  year: string;
  email: string;
  mobile: string;
  avatarUrl?: string;
  passes: DigitalPassData[];
  registeredEvents: string[]; // event IDs
}

export interface AdminStats {
  totalBookings: number;
  passesIssued: number;
  activeScreenings: number;
  totalEvents: number;
  checkedInPasses: number;
  registeredStudentsCount: number;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  portraitUrl: string;
  areasOfInterest: string;
  bioParagraphs: string[];
  layoutOrientation: 'left' | 'right';
}

export interface DocumentaryChapter {
  chapterNumber: string;
  heading: string;
  subtitle?: string;
  paragraphs: string[];
}

export interface AboutDocumentaryData {
  heroTagline: string;
  heroHeading: string;
  heroSubtitle: string;
  
  // Documentary Chapters 01 to 06
  chapters: DocumentaryChapter[];

  // Founders Section
  foundersSectionLabel: string;
  foundersHeading: string;
  founders: FounderProfile[];

  // Epilogue Section
  journeyHeading: string;
  journeyQuote: string;
  journeyParagraphs: string[];
  ctaButtonText: string;
}


