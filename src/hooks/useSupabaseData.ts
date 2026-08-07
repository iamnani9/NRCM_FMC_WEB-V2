import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import {
  fetchScreeningsFromSupabase,
  upsertScreeningToSupabase,
  deleteScreeningFromSupabase,
  fetchFilmsFromSupabase,
  upsertFilmToSupabase,
  deleteFilmFromSupabase,
  fetchEventsFromSupabase,
  upsertEventToSupabase,
  deleteEventFromSupabase,
  fetchGalleryFromSupabase,
  upsertGalleryItemToSupabase,
  deleteGalleryItemFromSupabase,
  fetchNewsFromSupabase,
  upsertNewsArticleToSupabase,
  deleteNewsArticleFromSupabase,
  fetchMembersFromSupabase,
  upsertMemberToSupabase,
  deleteMemberFromSupabase,
  fetchAboutDataFromSupabase,
  upsertAboutDataToSupabase,
  fetchAdminStatsFromSupabase,
  upsertAdminStatsToSupabase
} from '../services/supabaseService';

import {
  getStoredScreenings,
  saveStoredScreenings,
  getStoredOriginals,
  saveStoredOriginals,
  getStoredEvents,
  saveStoredEvents,
  getStoredGallery,
  saveStoredGallery,
  getStoredNews,
  saveStoredNews,
  getStoredTeam,
  saveStoredTeam,
  getStoredAdminStats,
  saveStoredAdminStats,
  getStoredAboutDocumentary,
  saveStoredAboutDocumentary
} from '../utils/storage';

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

export function useSupabaseData() {
  const [screenings, setScreenings] = useState<Screening[]>(getStoredScreenings());
  const [originals, setOriginals] = useState<FilmOriginal[]>(getStoredOriginals());
  const [events, setEvents] = useState<FMCEvent[]>(getStoredEvents());
  const [gallery, setGallery] = useState<GalleryItem[]>(getStoredGallery());
  const [news, setNews] = useState<NewsArticle[]>(getStoredNews());
  const [team, setTeam] = useState<TeamMember[]>(getStoredTeam());
  const [aboutDocData, setAboutDocData] = useState<AboutDocumentaryData>(getStoredAboutDocumentary());
  const [adminStats, setAdminStats] = useState<AdminStats>(getStoredAdminStats());

  const [loading, setLoading] = useState<boolean>(true);
  const [isLiveSupabase, setIsLiveSupabase] = useState<boolean>(false);

  // Sync to local storage as safety backup
  useEffect(() => { saveStoredScreenings(screenings); }, [screenings]);
  useEffect(() => { saveStoredOriginals(originals); }, [originals]);
  useEffect(() => { saveStoredEvents(events); }, [events]);
  useEffect(() => { saveStoredGallery(gallery); }, [gallery]);
  useEffect(() => { saveStoredNews(news); }, [news]);
  useEffect(() => { saveStoredTeam(team); }, [team]);
  useEffect(() => { saveStoredAboutDocumentary(aboutDocData); }, [aboutDocData]);
  useEffect(() => { saveStoredAdminStats(adminStats); }, [adminStats]);

  // Load Initial Data from Supabase
  const refreshAllData = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      setIsLiveSupabase(false);
      return;
    }

    try {
      setIsLiveSupabase(true);
      const [
        sbScreenings,
        sbFilms,
        sbEvents,
        sbGallery,
        sbNews,
        sbMembers,
        sbAbout,
        sbStats
      ] = await Promise.all([
        fetchScreeningsFromSupabase(),
        fetchFilmsFromSupabase(),
        fetchEventsFromSupabase(),
        fetchGalleryFromSupabase(),
        fetchNewsFromSupabase(),
        fetchMembersFromSupabase(),
        fetchAboutDataFromSupabase(),
        fetchAdminStatsFromSupabase()
      ]);

      if (sbScreenings) setScreenings(sbScreenings);
      if (sbFilms) setOriginals(sbFilms);
      if (sbEvents) setEvents(sbEvents);
      if (sbGallery) setGallery(sbGallery);
      if (sbNews) setNews(sbNews);
      if (sbMembers) setTeam(sbMembers);
      if (sbAbout) setAboutDocData(sbAbout);
      if (sbStats) setAdminStats(sbStats);
    } catch (err) {
      console.warn('Error loading Supabase backend data, fallback to local cache:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAllData();
  }, [refreshAllData]);

  // Setup Real-time Listener across all tables
  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    const channel = supabase
      .channel('public-realtime-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public' },
        (_payload) => {
          // Instantly refresh dataset on any database mutation
          refreshAllData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [refreshAllData]);

  // =================================================================
  // ACTION HANDLERS WITH OPTIMISTIC UPDATES & SUPABASE SYNC
  // =================================================================

  // Screenings
  const handleSaveScreening = async (screening: Screening) => {
    setScreenings((prev) => {
      const idx = prev.findIndex((s) => s.id === screening.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = screening;
        return next;
      }
      return [screening, ...prev];
    });
    await upsertScreeningToSupabase(screening);
  };

  const handleDeleteScreening = async (id: string) => {
    setScreenings((prev) => prev.filter((s) => s.id !== id));
    await deleteScreeningFromSupabase(id);
  };

  // Films / Originals
  const handleSaveOriginal = async (film: FilmOriginal) => {
    setOriginals((prev) => {
      const idx = prev.findIndex((f) => f.id === film.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = film;
        return next;
      }
      return [film, ...prev];
    });
    await upsertFilmToSupabase(film);
  };

  const handleDeleteOriginal = async (id: string) => {
    setOriginals((prev) => prev.filter((f) => f.id !== id));
    await deleteFilmFromSupabase(id);
  };

  // Events
  const handleSaveEvent = async (event: FMCEvent) => {
    setEvents((prev) => {
      const idx = prev.findIndex((e) => e.id === event.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = event;
        return next;
      }
      return [event, ...prev];
    });
    await upsertEventToSupabase(event);
  };

  const handleDeleteEvent = async (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    await deleteEventFromSupabase(id);
  };

  // Gallery
  const handleSaveGalleryItem = async (item: GalleryItem) => {
    setGallery((prev) => {
      const idx = prev.findIndex((g) => g.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = item;
        return next;
      }
      return [item, ...prev];
    });
    await upsertGalleryItemToSupabase(item);
  };

  const handleDeleteGalleryItem = async (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    await deleteGalleryItemFromSupabase(id);
  };

  // News
  const handleSaveNewsArticle = async (article: NewsArticle) => {
    setNews((prev) => {
      const idx = prev.findIndex((n) => n.id === article.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = article;
        return next;
      }
      return [article, ...prev];
    });
    await upsertNewsArticleToSupabase(article);
  };

  const handleDeleteNewsArticle = async (id: string) => {
    setNews((prev) => prev.filter((n) => n.id !== id));
    await deleteNewsArticleFromSupabase(id);
  };

  // Team / Members
  const handleSaveTeamMember = async (member: TeamMember) => {
    setTeam((prev) => {
      const idx = prev.findIndex((m) => m.id === member.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = member;
        return next;
      }
      return [...prev, member];
    });
    await upsertMemberToSupabase(member);
  };

  const handleDeleteTeamMember = async (id: string) => {
    setTeam((prev) => prev.filter((m) => m.id !== id));
    await deleteMemberFromSupabase(id);
  };

  // About Documentary Data
  const handleSaveAboutDocData = async (docData: AboutDocumentaryData) => {
    setAboutDocData(docData);
    await upsertAboutDataToSupabase(docData);
  };

  // Admin Stats / Settings
  const handleSaveAdminStats = async (stats: AdminStats) => {
    setAdminStats(stats);
    await upsertAdminStatsToSupabase(stats);
  };

  return {
    screenings,
    setScreenings,
    originals,
    setOriginals,
    events,
    setEvents,
    gallery,
    setGallery,
    news,
    setNews,
    team,
    setTeam,
    aboutDocData,
    setAboutDocData,
    adminStats,
    setAdminStats,
    loading,
    isLiveSupabase,
    refreshAllData,
    // Operations
    handleSaveScreening,
    handleDeleteScreening,
    handleSaveOriginal,
    handleDeleteOriginal,
    handleSaveEvent,
    handleDeleteEvent,
    handleSaveGalleryItem,
    handleDeleteGalleryItem,
    handleSaveNewsArticle,
    handleDeleteNewsArticle,
    handleSaveTeamMember,
    handleDeleteTeamMember,
    handleSaveAboutDocData,
    handleSaveAdminStats
  };
}
