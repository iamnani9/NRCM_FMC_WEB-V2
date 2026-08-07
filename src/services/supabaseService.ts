import { supabase, isSupabaseConfigured } from './supabaseClient';
import type { 
  Screening, 
  FilmOriginal, 
  FMCEvent, 
  GalleryItem, 
  NewsArticle, 
  TeamMember, 
  AboutDocumentaryData, 
  AdminStats 
} from '../types';

// =================================================================
// 1. SCREENINGS SERVICE
// =================================================================
export async function fetchScreeningsFromSupabase(): Promise<Screening[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('screenings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) return null;

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      tagline: item.tagline || '',
      synopsis: item.synopsis || item.description || '',
      bannerUrl: item.banner || item.banner_url || '/hero_cover.jpg',
      posterUrl: item.poster || item.poster_url || '/hero_cover.jpg',
      trailerUrl: item.trailer_url || '',
      date: item.date,
      time: item.time,
      venue: item.venue,
      organizer: item.organizer || 'NRCM Filmmaking Club (NRCM-FMC)',
      status: item.status || 'upcoming',
      format: item.format || '4K IMAX Remaster',
      totalPasses: item.seats || item.total_passes || 450,
      passesBooked: item.booked || item.passes_booked || 0,
      faqs: item.faqs || [],
      announcements: item.announcements || [],
      gallery: item.gallery || []
    }));
  } catch (err) {
    console.error('Fetch screenings error:', err);
    return null;
  }
}

export async function upsertScreeningToSupabase(screening: Screening): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: screening.id,
      title: screening.title,
      tagline: screening.tagline,
      synopsis: screening.synopsis,
      poster: screening.posterUrl,
      banner: screening.bannerUrl,
      trailer_url: screening.trailerUrl,
      venue: screening.venue,
      date: screening.date,
      time: screening.time,
      seats: screening.totalPasses,
      booked: screening.passesBooked,
      status: screening.status,
      format: screening.format,
      organizer: screening.organizer,
      faqs: screening.faqs,
      announcements: screening.announcements,
      gallery: screening.gallery
    };

    const { data, error } = await supabase
      .from('screenings')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'screenings');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert screening error:', err);
    return false;
  }
}

export async function deleteScreeningFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const { error } = await supabase.from('screenings').delete().eq('id', id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Delete screening error:', err);
    return false;
  }
}

// =================================================================
// 2. FILMS / FMC ORIGINALS SERVICE
// =================================================================
export async function fetchFilmsFromSupabase(): Promise<FilmOriginal[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('films')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) return null;

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      genre: item.genre,
      duration: item.duration,
      releaseYear: item.release_year || 2026,
      director: item.director,
      synopsis: item.synopsis || '',
      posterUrl: item.poster || item.poster_url || '/my_poster.jpg',
      bannerUrl: item.banner || item.banner_url || '/my_poster.jpg',
      trailerUrl: item.trailer || item.trailer_url || '',
      productionStatus: item.status || 'Released',
      cast: item.cast || item.cast_members || [],
      crew: item.crew || [],
      awards: item.awards || [],
      behindTheScenes: item.behind_the_scenes || item.gallery || [],
      productionNotes: item.production_notes || ''
    }));
  } catch (err) {
    console.error('Fetch films error:', err);
    return null;
  }
}

export async function upsertFilmToSupabase(film: FilmOriginal): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: film.id,
      title: film.title,
      genre: film.genre,
      duration: film.duration,
      release_year: film.releaseYear,
      director: film.director,
      synopsis: film.synopsis,
      poster: film.posterUrl,
      banner: film.bannerUrl,
      trailer: film.trailerUrl,
      status: film.productionStatus || 'Released',
      cast: film.cast,
      crew: film.crew,
      awards: film.awards,
      behind_the_scenes: film.behindTheScenes,
      production_notes: film.productionNotes,
      gallery: film.behindTheScenes
    };

    const { data, error } = await supabase
      .from('films')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'films');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert film error:', err);
    return false;
  }
}

export async function deleteFilmFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const { error } = await supabase.from('films').delete().eq('id', id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Delete film error:', err);
    return false;
  }
}

// =================================================================
// 3. EVENTS SERVICE
// =================================================================
export async function fetchEventsFromSupabase(): Promise<FMCEvent[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) return null;

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      date: item.date,
      time: item.time,
      venue: item.venue,
      description: item.description || '',
      heroBanner: item.hero_banner || '',
      registrationOpen: item.registration_open ?? true,
      maxSlots: item.max_slots || 100,
      registeredCount: item.registered_count || 0,
      schedule: item.schedule || [],
      highlights: item.highlights || [],
      gallery: item.gallery || [],
      price: item.price || 'Free'
    }));
  } catch (err) {
    console.error('Fetch events error:', err);
    return null;
  }
}

export async function upsertEventToSupabase(event: FMCEvent): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: event.id,
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      venue: event.venue,
      description: event.description,
      hero_banner: event.heroBanner,
      registration_open: event.registrationOpen,
      max_slots: event.maxSlots,
      registered_count: event.registeredCount,
      schedule: event.schedule,
      highlights: event.highlights,
      gallery: event.gallery,
      price: event.price
    };

    const { data, error } = await supabase
      .from('events')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'events');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert event error:', err);
    return false;
  }
}

export async function deleteEventFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const { error } = await supabase.from('events').delete().eq('id', id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Delete event error:', err);
    return false;
  }
}

// =================================================================
// 4. GALLERY SERVICE
// =================================================================
export async function fetchGalleryFromSupabase(): Promise<GalleryItem[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) return null;

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      imageUrl: item.image_url,
      caption: item.caption || '',
      photographer: item.photographer || 'NRCM-FMC Lens Team',
      date: item.date || ''
    }));
  } catch (err) {
    console.error('Fetch gallery error:', err);
    return null;
  }
}

export async function upsertGalleryItemToSupabase(item: GalleryItem): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: item.id,
      title: item.title,
      category: item.category,
      image_url: item.imageUrl,
      caption: item.caption,
      photographer: item.photographer,
      date: item.date
    };

    const { data, error } = await supabase
      .from('gallery')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'gallery');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert gallery error:', err);
    return false;
  }
}

export async function deleteGalleryItemFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Delete gallery error:', err);
    return false;
  }
}

// =================================================================
// 5. NEWS SERVICE
// =================================================================
export async function fetchNewsFromSupabase(): Promise<NewsArticle[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) return null;

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      publishDate: item.published_date || item.publish_date,
      author: item.author,
      summary: item.summary,
      content: item.content,
      imageUrl: item.cover || item.image_url || '/hero_cover.jpg',
      readTime: item.read_time || '3 min read'
    }));
  } catch (err) {
    console.error('Fetch news error:', err);
    return null;
  }
}

export async function upsertNewsArticleToSupabase(article: NewsArticle): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: article.id,
      title: article.title,
      category: article.category,
      published_date: article.publishDate,
      author: article.author,
      summary: article.summary,
      content: article.content,
      cover: article.imageUrl,
      read_time: article.readTime
    };

    const { data, error } = await supabase
      .from('news')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'news');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert news error:', err);
    return false;
  }
}

export async function deleteNewsArticleFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const { error } = await supabase.from('news').delete().eq('id', id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Delete news error:', err);
    return false;
  }
}

// =================================================================
// 6. MEMBERS / TEAM SERVICE
// =================================================================
export async function fetchMembersFromSupabase(): Promise<TeamMember[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;
    if (!data || data.length === 0) return null;

    return data.map((item: any) => ({
      id: item.id,
      name: item.name,
      role: item.role,
      department: item.department,
      portraitUrl: item.profile_image || item.portrait_url || '/no profile.jpg',
      bio: item.bio || '',
      projects: item.projects || [],
      achievements: item.achievements || [],
      socials: item.social_links || item.socials || {},
      memberSince: item.member_since || '2024'
    }));
  } catch (err) {
    console.error('Fetch members error:', err);
    return null;
  }
}

export async function upsertMemberToSupabase(member: TeamMember): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: member.id,
      name: member.name,
      role: member.role,
      department: member.department,
      profile_image: member.portraitUrl,
      bio: member.bio,
      projects: member.projects,
      achievements: member.achievements,
      social_links: member.socials,
      member_since: member.memberSince,
      active: true
    };

    const { data, error } = await supabase
      .from('members')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'members');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert member error:', err);
    return false;
  }
}

export async function deleteMemberFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const { error } = await supabase.from('members').delete().eq('id', id);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Delete member error:', err);
    return false;
  }
}

// =================================================================
// 7. FOUNDERS STORY / ABOUT DOCUMENTARY SERVICE
// =================================================================
export async function fetchAboutDataFromSupabase(): Promise<AboutDocumentaryData | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('founders_story')
      .select('*')
      .eq('id', 'default')
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    if (!data || !data.data) return null;

    return data.data as AboutDocumentaryData;
  } catch (err) {
    console.error('Fetch about data error:', err);
    return null;
  }
}

export async function upsertAboutDataToSupabase(docData: AboutDocumentaryData): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: 'default',
      history: docData.heroHeading,
      milestones: docData.chapters,
      journey: docData.journeyParagraphs,
      data: docData,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('founders_story')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'founders_story');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert about data error:', err);
    return false;
  }
}

// =================================================================
// 8. SETTINGS & ADMIN STATS SERVICE
// =================================================================
export async function fetchAdminStatsFromSupabase(): Promise<AdminStats | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('id', 'default')
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    if (!data || !data.statistics) return null;

    return data.statistics as AdminStats;
  } catch (err) {
    console.error('Fetch admin stats error:', err);
    return null;
  }
}

export async function upsertAdminStatsToSupabase(stats: AdminStats): Promise<boolean> {
  if (!isSupabaseConfigured()) {
    console.warn('========== SUPABASE DEBUG: Supabase is NOT configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env ==========');
    return false;
  }
  try {
    const payload = {
      id: 'default',
      statistics: stats,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('settings')
      .upsert(payload, { onConflict: 'id' })
      .select();

    console.log('========== SUPABASE DEBUG ==========');
    console.log('Table:', 'settings');
    console.log('Payload:', payload);
    console.log('Response:', data);
    console.log('Error:', error);
    console.log('====================================');

    if (error) {
      console.error('Supabase write failed:', error);
      throw error;
    }
    return true;
  } catch (err) {
    console.error('Upsert admin stats error:', err);
    return false;
  }
}
