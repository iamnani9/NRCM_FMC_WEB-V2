import type { 
  Screening, 
  FilmOriginal, 
  FMCEvent, 
  GalleryItem, 
  NewsArticle, 
  TeamMember, 
  DigitalPassData,
  StudentProfile,
  AdminStats,
  AboutDocumentaryData
} from '../types';

import { 
  INITIAL_SCREENINGS, 
  INITIAL_ORIGINALS, 
  INITIAL_EVENTS, 
  INITIAL_GALLERY, 
  INITIAL_NEWS, 
  INITIAL_TEAM, 
  INITIAL_BOOKINGS,
  INITIAL_ADMIN_STATS,
  INITIAL_ABOUT_DOCUMENTARY
} from '../data/mockData';

const STORAGE_KEYS = {
  SCREENINGS: 'nrcm_fmc_screenings',
  ORIGINALS: 'nrcm_fmc_originals',
  EVENTS: 'nrcm_fmc_events',
  GALLERY: 'nrcm_fmc_gallery',
  NEWS: 'nrcm_fmc_news',
  TEAM: 'nrcm_fmc_team',
  BOOKINGS: 'nrcm_fmc_bookings',
  STUDENT_PROFILE: 'nrcm_fmc_student_profile',
  ADMIN_STATS: 'nrcm_fmc_admin_stats',
  ABOUT_DOCUMENTARY: 'nrcm_fmc_about_documentary'
};


export const getStoredScreenings = (): Screening[] => {
  const data = localStorage.getItem(STORAGE_KEYS.SCREENINGS);
  if (!data) return INITIAL_SCREENINGS;
  try {
    const parsed: Screening[] = JSON.parse(data);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_SCREENINGS;
    return parsed.map(s => {
      if (s.id === 'businessman-4k') {
        return { ...s, posterUrl: '/hero_cover.jpg', bannerUrl: '/hero_cover.jpg' };
      }
      return s;
    });

  } catch (e) {
    return INITIAL_SCREENINGS;
  }
};

export const saveStoredScreenings = (screenings: Screening[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SCREENINGS, JSON.stringify(screenings));
  } catch (e) {
    console.warn('LocalStorage save failed for screenings:', e);
  }
};

export const getStoredOriginals = (): FilmOriginal[] => {
  const data = localStorage.getItem(STORAGE_KEYS.ORIGINALS);
  if (!data) return INITIAL_ORIGINALS;
  try {
    const parsed: FilmOriginal[] = JSON.parse(data);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_ORIGINALS;
    return parsed.map(f => ({
      ...f,
      title: f.title || 'Untitled FMC Original',
      director: f.director || 'NRCM Student Creator',
      duration: f.duration || '20 mins',
      genre: f.genre || 'Short Film',
      releaseYear: f.releaseYear || 2026,
      posterUrl: f.posterUrl || f.bannerUrl || '/my_poster.jpg',
      bannerUrl: f.bannerUrl || f.posterUrl || '/my_poster.jpg',
      trailerUrl: f.trailerUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      synopsis: f.synopsis || '',
      productionNotes: f.productionNotes || '',
      cast: Array.isArray(f.cast) ? f.cast : [{ name: 'NRCM Lead Actor', role: 'Main Role' }],
      crew: Array.isArray(f.crew) ? f.crew : [{ name: f.director || 'Director', job: 'Director' }],
      awards: Array.isArray(f.awards) ? f.awards : [],
      behindTheScenes: Array.isArray(f.behindTheScenes) ? f.behindTheScenes : []
    }));
  } catch (e) {
    return INITIAL_ORIGINALS;
  }
};


export const saveStoredOriginals = (originals: FilmOriginal[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.ORIGINALS, JSON.stringify(originals));
  } catch (e) {
    console.warn('LocalStorage save failed for originals:', e);
  }
};

export const getStoredEvents = (): FMCEvent[] => {
  const data = localStorage.getItem(STORAGE_KEYS.EVENTS);
  if (!data) return INITIAL_EVENTS;
  try {
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_EVENTS;
  }
};

export const saveStoredEvents = (events: FMCEvent[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  } catch (e) {
    console.warn('LocalStorage save failed for events:', e);
  }
};

export const getStoredGallery = (): GalleryItem[] => {
  const data = localStorage.getItem(STORAGE_KEYS.GALLERY);
  if (!data) return INITIAL_GALLERY;
  try {
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_GALLERY;
  }
};

export const saveStoredGallery = (gallery: GalleryItem[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery));
  } catch (e) {
    console.warn('LocalStorage save failed for gallery:', e);
  }
};

export const getStoredNews = (): NewsArticle[] => {
  const data = localStorage.getItem(STORAGE_KEYS.NEWS);
  if (!data) return INITIAL_NEWS;
  try {
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_NEWS;
  }
};

export const saveStoredNews = (news: NewsArticle[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(news));
  } catch (e) {
    console.warn('LocalStorage save failed for news:', e);
  }
};

export const getStoredTeam = (): TeamMember[] => {
  const data = localStorage.getItem(STORAGE_KEYS.TEAM);
  if (!data) return INITIAL_TEAM;
  try {
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_TEAM;
  }
};

export const saveStoredTeam = (team: TeamMember[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(team));
  } catch (e) {
    console.warn('LocalStorage save failed for team:', e);
  }
};

export const getStoredBookings = (): DigitalPassData[] => {
  const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  if (!data) return INITIAL_BOOKINGS;
  try {
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_BOOKINGS;
  }
};

export const saveStoredBookings = (bookings: DigitalPassData[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  } catch (e) {
    console.warn('LocalStorage save failed for bookings:', e);
  }
};



export const getStoredStudentProfile = (): StudentProfile | null => {
  const data = localStorage.getItem(STORAGE_KEYS.STUDENT_PROFILE);
  if (data) return JSON.parse(data);
  // Default mock student for instant portal testing
  return {
    id: 'std_01',
    name: 'Vikram Singh',
    rollNumber: '22C91A05H2',
    branch: 'CSE',
    year: '3rd Year',
    email: 'vikram.22cse@nrcm.ac.in',
    mobile: '+91 98765 43210',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    passes: [INITIAL_BOOKINGS[0]],
    registeredEvents: ['cinema-masterclass']
  };
};

export const saveStoredStudentProfile = (profile: StudentProfile | null) => {
  if (!profile) {
    localStorage.removeItem(STORAGE_KEYS.STUDENT_PROFILE);
  } else {
    localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify(profile));
  }
};

export const getStoredAdminStats = (): AdminStats => {
  const data = localStorage.getItem(STORAGE_KEYS.ADMIN_STATS);
  return data ? JSON.parse(data) : INITIAL_ADMIN_STATS;
};

export const saveStoredAdminStats = (stats: AdminStats) => {
  localStorage.setItem(STORAGE_KEYS.ADMIN_STATS, JSON.stringify(stats));
};

export const getStoredAboutDocumentary = (): AboutDocumentaryData => {
  const data = localStorage.getItem(STORAGE_KEYS.ABOUT_DOCUMENTARY);
  if (!data) return INITIAL_ABOUT_DOCUMENTARY;
  try {
    const parsed = JSON.parse(data);
    const merged = { ...INITIAL_ABOUT_DOCUMENTARY, ...parsed };
    if (Array.isArray(merged.founders)) {
      merged.founders = merged.founders.map((f: any, idx: number) => {
        const defaultPortrait = idx === 0 
          ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80'
          : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80';
        if (!f.portraitUrl || f.portraitUrl === '/my_poster.jpg') {
          return { ...f, portraitUrl: defaultPortrait };
        }

        return f;
      });

    }
    return merged;
  } catch (e) {
    return INITIAL_ABOUT_DOCUMENTARY;
  }
};


export const saveStoredAboutDocumentary = (docData: AboutDocumentaryData) => {
  try {
    localStorage.setItem(STORAGE_KEYS.ABOUT_DOCUMENTARY, JSON.stringify(docData));
  } catch (e) {
    console.warn('LocalStorage save failed for about documentary:', e);
  }
};

