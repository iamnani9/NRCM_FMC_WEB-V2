import React, { useState } from 'react';
import type { 
  Screening, 
  FMCEvent, 
  FilmOriginal, 
  NewsArticle, 
  GalleryItem,
  TeamMember,
  DigitalPassData, 
  AdminStats,
  ProductionStatus,
  CastMember,
  CrewMember,
  AboutDocumentaryData
} from '../types';
import type { AdminUser } from '../types/auth';


import { 
  ShieldCheck, 
  BarChart3, 
  QrCode, 
  Users, 
  Plus, 
  Download, 
  Ticket,
  Trash2,
  Edit,
  Sparkles,
  Clapperboard,
  Calendar,
  Image as ImageIcon,
  UserCheck,
  Video,
  Upload,
  Award
} from 'lucide-react';



import { compressImageFile } from '../utils/imageCompressor';
import { uploadFileToStorage } from '../services/storageService';
import { PRODUCTION_STATUS_CONFIGS, getProductionStatusConfig } from '../utils/productionStatus';


interface AdminDashboardProps {
  screenings: Screening[];
  events: FMCEvent[];
  originals: FilmOriginal[];
  news: NewsArticle[];
  gallery: GalleryItem[];
  team: TeamMember[];
  bookings: DigitalPassData[];
  adminStats: AdminStats;
  onAddScreening: (screening: Screening) => void;
  onUpdateScreening: (screening: Screening) => void;
  onSetAllScreenings: (screenings: Screening[]) => void;
  onDeleteScreening: (screeningId: string) => void;
  onSaveOriginal: (film: FilmOriginal) => void;
  onDeleteOriginal: (id: string) => void;
  onSaveEvent: (event: FMCEvent) => void;
  onDeleteEvent: (id: string) => void;
  onSaveGalleryItem: (item: GalleryItem) => void;
  onDeleteGalleryItem: (id: string) => void;
  onSaveTeamMember: (member: TeamMember) => void;
  onDeleteTeamMember: (id: string) => void;
  onSaveNewsArticle?: (article: NewsArticle) => void;
  onDeleteNewsArticle?: (id: string) => void;
  onCheckInPass: (bookingId: string) => boolean;
  onExportCSV: () => void;
  aboutDocData?: AboutDocumentaryData;
  onSaveAboutDocData?: (docData: AboutDocumentaryData) => void;
  currentUser?: AdminUser | null;
  onLogout?: () => void;
}




export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  screenings,
  events,
  originals,
  news,
  gallery,
  team,
  bookings,
  adminStats,
  onAddScreening,
  onUpdateScreening,
  onSetAllScreenings,
  onDeleteScreening,
  onSaveOriginal,
  onDeleteOriginal,
  onSaveEvent,
  onDeleteEvent,
  onSaveGalleryItem,
  onDeleteGalleryItem,
  onSaveTeamMember,
  onDeleteTeamMember,
  onSaveNewsArticle,
  onDeleteNewsArticle,
  onCheckInPass,
  onExportCSV,
  aboutDocData,
  onSaveAboutDocData,
  currentUser,
  onLogout
}) => {



  const [activeTab, setActiveTab] = useState<'overview' | 'screenings' | 'originals' | 'events' | 'gallery' | 'news' | 'team' | 'scanner' | 'roster' | 'about'>('overview');

  // Admin PIN Passcode State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {

    return sessionStorage.getItem('fmc_admin_auth') === 'true';
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim() === '2026' || passcodeInput.trim().toLowerCase() === 'fmc2026' || passcodeInput.trim().toLowerCase() === 'nrcmfmc') {
      sessionStorage.setItem('fmc_admin_auth', 'true');
      setIsAuthenticated(true);
      setPasscodeError('');
    } else {
      setPasscodeError('Incorrect Security PIN! (Default Admin PIN: 2026)');
    }
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('fmc_admin_auth');
    setIsAuthenticated(false);
  };

  
  // Scanner state
  const [scanInput, setScanInput] = useState('');
  const [scanResult, setScanResult] = useState<{ success: boolean; message: string; pass?: DigitalPassData } | null>(null);

  // Screening Modal State
  const [showScreeningModal, setShowScreeningModal] = useState(false);
  const [editingScreening, setEditingScreening] = useState<Screening | null>(null);
  const [screeningForm, setScreeningForm] = useState({
    title: '',
    tagline: '',
    synopsis: '',
    bannerUrl: '/my_poster.jpg',
    posterUrl: '/my_poster.jpg',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    date: 'Friday, August 15, 2026',
    time: '04:30 PM IST',
    venue: 'NRCM Central Seminar Hall (Block A, 3rd Floor)',
    organizer: 'NRCM Filmmaking Club (NRCM-FMC)',
    status: 'upcoming' as Screening['status'],
    format: '4K IMAX Remaster' as Screening['format'],
    totalPasses: 450
  });

  // FMC Original Modal State
  const [showOriginalModal, setShowOriginalModal] = useState(false);
  const [editingOriginal, setEditingOriginal] = useState<FilmOriginal | null>(null);
  const [originalForm, setOriginalForm] = useState({
    title: '',
    genre: 'Psychological Thriller',
    duration: '24 mins',
    releaseYear: 2026,
    director: 'Aarav Sharma (NRCM CSE Class of 26)',
    synopsis: '',
    posterUrl: '',
    bannerUrl: '',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    productionStatus: 'released' as ProductionStatus,
    productionNotes: 'Shot on anamorphic lenses over night schedule.',
    awards: [] as string[],
    cast: [] as CastMember[],
    crew: [] as CrewMember[],
    behindTheScenes: [] as string[]
  });



  // Event Modal State
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<FMCEvent | null>(null);
  const [eventForm, setEventForm] = useState({
    title: '',
    category: 'Workshops' as FMCEvent['category'],
    date: 'Saturday, October 10, 2026',
    time: '10:00 AM - 04:00 PM',
    venue: 'NRCM Film & Media Studio',
    description: '',
    heroBanner: '/my_poster.jpg',
    maxSlots: 60,
    price: 'Free'
  });

  // Gallery Item Modal State
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'On Set' as GalleryItem['category'],
    imageUrl: '/my_poster.jpg',
    caption: '',
    photographer: 'NRCM Media Team',
    date: 'Aug 2026'
  });

  // News Modal State
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsArticle | null>(null);
  const [newsForm, setNewsForm] = useState({
    title: '',
    category: 'Announcement' as NewsArticle['category'],
    publishDate: 'August 10, 2026',
    author: 'FMC Editorial Board',
    summary: '',
    content: '',
    imageUrl: '/my_poster.jpg',
    readTime: '3 min read'
  });

  // Team Member Modal State
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [editingTeam, setEditingTeam] = useState<TeamMember | null>(null);
  const [teamForm, setTeamForm] = useState({
    name: '',
    role: 'Creative Lead',
    department: 'Direction' as TeamMember['department'],
    portraitUrl: '',
    bio: '',
    memberSince: '2026',
    projects: [] as string[],
    achievements: [] as string[],
    socials: {
      instagram: '',
      linkedin: '',
      youtube: '',
      email: ''
    }
  });


  // Founder Upload Loading State
  const [uploadingFounderId, setUploadingFounderId] = useState<string | null>(null);



  // --- Screening Handlers ---
  const openCreateScreening = () => {
    setEditingScreening(null);
    setScreeningForm({
      title: '',
      tagline: '',
      synopsis: '',
      bannerUrl: '/my_poster.jpg',
      posterUrl: '/my_poster.jpg',
      trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      date: 'Friday, August 15, 2026',
      time: '04:30 PM IST',
      venue: 'NRCM Central Seminar Hall',
      organizer: 'NRCM Filmmaking Club',
      status: 'upcoming',
      format: '4K IMAX Remaster',
      totalPasses: 450
    });
    setShowScreeningModal(true);
  };

  const openEditScreening = (s: Screening) => {
    setEditingScreening(s);
    setScreeningForm({
      title: s.title,
      tagline: s.tagline,
      synopsis: s.synopsis,
      bannerUrl: s.bannerUrl,
      posterUrl: s.posterUrl,
      trailerUrl: s.trailerUrl,
      date: s.date,
      time: s.time,
      venue: s.venue,
      organizer: s.organizer,
      status: s.status,
      format: s.format,
      totalPasses: s.totalPasses
    });
    setShowScreeningModal(true);
  };

  const handleSaveScreening = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingScreening) {
      onUpdateScreening({ ...editingScreening, ...screeningForm });
    } else {
      onAddScreening({
        id: `scr_${Date.now()}`,
        ...screeningForm,
        passesBooked: 0,
        faqs: [
          { question: 'Are seats assigned?', answer: 'Open seating in Seminar Hall.' },
          { question: 'How do I enter venue?', answer: 'Present your Apple Wallet QR pass at the entrance.' }
        ],
        announcements: ['Published via Admin CMS'],
        gallery: []
      });
    }
    setShowScreeningModal(false);
  };

  // --- FMC Original Handlers ---
  const openCreateOriginal = () => {
    setEditingOriginal(null);
    setOriginalForm({
      title: '',
      genre: 'Psychological Thriller',
      duration: '24 mins',
      releaseYear: 2026,
      director: 'NRCM Student Creator',
      synopsis: '',
      posterUrl: '',
      bannerUrl: '',
      trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      productionStatus: 'released',
      productionNotes: 'Shot on anamorphic lenses over night schedule.',
      awards: ['🏆 Best Student Short Film - Telangana Cine Fest'],
      cast: [{ name: 'NRCM Lead Actor', role: 'Main Protagonist' }],
      crew: [{ name: 'NRCM Student Director', job: 'Director' }],
      behindTheScenes: []
    });
    setShowOriginalModal(true);
  };

  const openEditOriginal = (film: FilmOriginal) => {
    setEditingOriginal(film);
    setOriginalForm({
      title: film.title,
      genre: film.genre,
      duration: film.duration,
      releaseYear: film.releaseYear,
      director: film.director,
      synopsis: film.synopsis,
      posterUrl: film.posterUrl,
      bannerUrl: film.bannerUrl,
      trailerUrl: film.trailerUrl,
      productionStatus: film.productionStatus || 'released',
      productionNotes: film.productionNotes || '',
      awards: film.awards ? [...film.awards] : [],
      cast: film.cast ? [...film.cast] : [],
      crew: film.crew ? [...film.crew] : [],
      behindTheScenes: film.behindTheScenes ? [...film.behindTheScenes] : []
    });
    setShowOriginalModal(true);
  };

  const handleSaveOriginal = (e: React.FormEvent) => {
    e.preventDefault();
    const poster = originalForm.posterUrl || originalForm.bannerUrl || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop';
    onSaveOriginal({
      id: editingOriginal ? editingOriginal.id : `film_${Date.now()}`,
      ...originalForm,
      posterUrl: poster,
      bannerUrl: poster,
      productionStatus: originalForm.productionStatus,
      productionNotes: originalForm.productionNotes || '',
      cast: originalForm.cast,
      crew: originalForm.crew,
      awards: originalForm.awards,
      behindTheScenes: originalForm.behindTheScenes
    });
    setShowOriginalModal(false);
  };


  // --- Event Handlers ---
  const openCreateEvent = () => {
    setEditingEvent(null);
    setEventForm({
      title: '',
      category: 'Workshops',
      date: 'Saturday, October 10, 2026',
      time: '10:00 AM - 04:00 PM',
      venue: 'NRCM Film & Media Studio Lab',
      description: '',
      heroBanner: '/my_poster.jpg',
      maxSlots: 60,
      price: 'Free'
    });
    setShowEventModal(true);
  };

  const openEditEvent = (evt: FMCEvent) => {
    setEditingEvent(evt);
    setEventForm({
      title: evt.title,
      category: evt.category,
      date: evt.date,
      time: evt.time,
      venue: evt.venue,
      description: evt.description,
      heroBanner: evt.heroBanner,
      maxSlots: evt.maxSlots,
      price: evt.price || 'Free'
    });
    setShowEventModal(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveEvent({
      id: editingEvent ? editingEvent.id : `evt_${Date.now()}`,
      ...eventForm,
      registrationOpen: true,
      registeredCount: editingEvent ? editingEvent.registeredCount : 0,
      schedule: editingEvent ? editingEvent.schedule : [
        { time: eventForm.time.split('-')[0] || '10:00 AM', title: 'Introductory Keynote', description: 'Opening remarks by FMC Director.' }
      ],
      highlights: ['Certificate of participation', 'Hands-on cinema gear access'],
      gallery: []
    });
    setShowEventModal(false);
  };

  // --- Gallery Handlers ---
  const openCreateGallery = () => {
    setEditingGallery(null);
    setGalleryForm({
      title: '',
      category: 'On Set',
      imageUrl: '/my_poster.jpg',
      caption: '',
      photographer: 'NRCM Media Team',
      date: 'Aug 2026'
    });
    setShowGalleryModal(true);
  };

  const openEditGallery = (item: GalleryItem) => {
    setEditingGallery(item);
    setGalleryForm({
      title: item.title,
      category: item.category,
      imageUrl: item.imageUrl,
      caption: item.caption || '',
      photographer: item.photographer || 'NRCM Media Team',
      date: item.date
    });
    setShowGalleryModal(true);
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveGalleryItem({
      id: editingGallery ? editingGallery.id : `g_${Date.now()}`,
      ...galleryForm
    });
    setShowGalleryModal(false);
  };

  // --- News Handlers ---
  const openCreateNews = () => {
    setEditingNews(null);
    setNewsForm({
      title: '',
      category: 'Announcement',
      publishDate: 'August 10, 2026',
      author: 'FMC Editorial Board',
      summary: '',
      content: '',
      imageUrl: '/my_poster.jpg',
      readTime: '3 min read'
    });
    setShowNewsModal(true);
  };

  const openEditNews = (art: NewsArticle) => {
    setEditingNews(art);
    setNewsForm({
      title: art.title,
      category: art.category,
      publishDate: art.publishDate,
      author: art.author,
      summary: art.summary,
      content: art.content,
      imageUrl: art.imageUrl,
      readTime: art.readTime
    });
    setShowNewsModal(true);
  };

  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSaveNewsArticle) {
      onSaveNewsArticle({
        id: editingNews ? editingNews.id : `n_${Date.now()}`,
        ...newsForm
      });
    }
    setShowNewsModal(false);
  };


  // --- Team Handlers ---
  const openCreateTeam = () => {
    setEditingTeam(null);
    setTeamForm({
      name: '',
      role: 'Creative Lead',
      department: 'Direction',
      portraitUrl: '',
      bio: '',
      memberSince: '2026',
      projects: ['NRCM 4K Short Film'],
      achievements: ['FMC Active Core Team'],
      socials: { instagram: '', linkedin: '', youtube: '', email: '' }
    });
    setShowTeamModal(true);
  };

  const openEditTeam = (m: TeamMember) => {
    setEditingTeam(m);
    setTeamForm({
      name: m.name,
      role: m.role,
      department: m.department,
      portraitUrl: m.portraitUrl,
      bio: m.bio || '',
      memberSince: m.memberSince || '2026',
      projects: m.projects ? [...m.projects] : [],
      achievements: m.achievements ? [...m.achievements] : [],
      socials: {
        instagram: m.socials?.instagram || '',
        linkedin: m.socials?.linkedin || '',
        youtube: m.socials?.youtube || '',
        email: m.socials?.email || ''
      }
    });
    setShowTeamModal(true);
  };

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    const portrait = teamForm.portraitUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop';
    onSaveTeamMember({
      id: editingTeam ? editingTeam.id : `tm_${Date.now()}`,
      ...teamForm,
      portraitUrl: portrait
    });
    setShowTeamModal(false);
  };


  // --- Scanner Handler ---
  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanInput.trim()) return;

    let cleanId = scanInput.trim();
    try {
      if (cleanId.startsWith('{')) {
        const parsed = JSON.parse(cleanId);
        cleanId = parsed.bookingId || cleanId;
      }
    } catch (e) {}

    const success = onCheckInPass(cleanId);
    const matchedPass = bookings.find(b => b.bookingId.toLowerCase() === cleanId.toLowerCase());

    if (success) {
      setScanResult({
        success: true,
        message: `PASS VERIFIED & CHECKED IN! Student: ${matchedPass ? matchedPass.studentName : 'Verified Student'}`,
        pass: matchedPass
      });
    } else {
      if (matchedPass && matchedPass.checkedIn) {
        setScanResult({
          success: false,
          message: `ALREADY CHECKED IN AT DOOR! (Checked in on ${matchedPass.checkedInTimestamp || 'Today'})`,
          pass: matchedPass
        });
      } else {
        setScanResult({
          success: false,
          message: `INVALID BOOKING ID OR PASS NOT FOUND! (#${cleanId})`
        });
      }
    }
    setScanInput('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-28 text-white font-mono">
        <div className="max-w-md w-full glass-card rounded-3xl p-8 border border-white/15 text-center space-y-6 crimson-glow">
          <div className="w-16 h-16 rounded-full bg-[#C1121F]/20 border border-[#C1121F]/40 flex items-center justify-center mx-auto text-[#C1121F]">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-wide text-white">Admin CMS Security Gate</h2>
            <p className="text-xs text-[#B7B7B7] mt-1">Enter executive security PIN to access master website controls.</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Enter Admin PIN (Default: 2026)"
                className="w-full bg-[#181818] border border-white/20 rounded-2xl px-6 py-4 text-center text-lg text-white focus:border-[#C1121F] outline-none font-bold tracking-widest"
                autoFocus
              />
              {passcodeError && (
                <div className="text-xs text-red-400 mt-2 font-bold">{passcodeError}</div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19] shadow-[0_0_20px_rgba(193,18,31,0.5)] transition-all"
            >
              Authorize & Access CMS
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-[11px] text-[#B7B7B7]">
            🔒 Default Admin Passcode: <span className="text-white font-bold">2026</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
        <div className="flex items-center space-x-4">
          {currentUser?.avatarUrl ? (
            <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-12 h-12 rounded-xl object-cover border border-white/20 shadow-[0_0_15px_rgba(193,18,31,0.4)]" />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-[#C1121F]/20 border border-[#C1121F]/40 flex items-center justify-center text-[#C1121F] font-bold text-lg">
              {currentUser?.name?.charAt(0) || 'A'}
            </div>
          )}
          <div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h1 className="text-2xl sm:text-3xl font-black uppercase font-mono tracking-tight text-white">
                FMC Master <span className="text-gradient-crimson italic">CMS Studio</span>
              </h1>
            </div>
            {currentUser ? (
              <p className="text-xs text-[#B7B7B7] font-mono mt-0.5">
                Welcome back, <strong className="text-white font-bold">{currentUser.name}</strong> • <span className="text-[#C1121F] font-bold">{currentUser.role}</span> ({currentUser.email})
              </p>
            ) : (
              <p className="text-xs text-[#B7B7B7] font-mono mt-0.5">
                Total visual website control: Edit films, status, trailer links, event specs, gallery, news, & team roster.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              if (onLogout) onLogout();
              else handleAdminLogout();
            }}
            className="px-4 py-2.5 rounded-xl bg-red-600/20 border border-red-500/30 hover:bg-red-600/30 text-red-400 font-mono text-xs font-bold uppercase transition-all flex items-center space-x-1.5"
            title="Sign Out of Admin CMS"
          >
            <span>🔒 Sign Out</span>
          </button>


          <button
            onClick={() => {
              if (confirm('Reset CMS cache to initial factory defaults?')) {
                localStorage.clear();
                window.location.reload();
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 text-xs font-mono font-bold transition-all"
          >
            Reset CMS Cache
          </button>

          <button
            onClick={onExportCSV}
            className="px-5 py-2.5 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_20px_rgba(193,18,31,0.4)] hover:bg-[#a00e19] transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Guest Manifest (CSV)</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-8 border-b border-white/10">
        {[
          { id: 'overview', label: '📊 Overview', icon: BarChart3 },
          { id: 'screenings', label: '🎫 Screenings CMS', icon: Ticket },
          { id: 'originals', label: '🎬 FMC Originals CMS', icon: Clapperboard },
          { id: 'events', label: '📅 Events CMS', icon: Calendar },
          { id: 'gallery', label: '🖼️ Gallery CMS', icon: ImageIcon },
          { id: 'about', label: '📖 About Documentary CMS', icon: Sparkles },
          { id: 'team', label: '👥 Team Roster CMS', icon: UserCheck },
          { id: 'scanner', label: '📱 Door QR Check-in', icon: QrCode },
          { id: 'roster', label: '📋 Guest Manifest', icon: Users }

        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center space-x-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#C1121F] text-white shadow-[0_0_20px_rgba(193,18,31,0.4)]'
                  : 'bg-[#181818] text-[#B7B7B7] hover:text-white border border-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <div className="text-xs font-mono text-[#B7B7B7] uppercase font-semibold">Total Passes Issued</div>
              <div className="text-4xl font-black font-mono text-white mt-2">{adminStats.passesIssued}</div>
              <div className="text-[10px] font-mono text-emerald-400 mt-2">Live Door Capacity Sync</div>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <div className="text-xs font-mono text-[#B7B7B7] uppercase font-semibold">Door Checked In</div>
              <div className="text-4xl font-black font-mono text-emerald-400 mt-2">{adminStats.checkedInPasses}</div>
              <div className="text-[10px] font-mono text-[#B7B7B7] mt-2">Verified via QR Scanner</div>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <div className="text-xs font-mono text-[#B7B7B7] uppercase font-semibold">FMC Originals</div>
              <div className="text-4xl font-black font-mono text-white mt-2">{originals.length}</div>
              <div className="text-[10px] font-mono text-[#C1121F] mt-2">Student Productions</div>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <div className="text-xs font-mono text-[#B7B7B7] uppercase font-semibold">Active Screenings</div>
              <div className="text-4xl font-black font-mono text-white mt-2">{screenings.length}</div>
              <div className="text-[10px] font-mono text-emerald-400 mt-2">Seminar Hall Lineup</div>
            </div>
          </div>
        </div>
      )}

      {/* SCREENINGS CMS TAB */}
      {activeTab === 'screenings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white">Screenings CMS</h2>
              <p className="text-xs text-[#B7B7B7] font-mono">Manage film screenings, date, time, venue, & capacity quota.</p>
            </div>
            <button
              onClick={openCreateScreening}
              className="px-5 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Screening</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {screenings.map((s) => (
              <div key={s.id} className="glass-card rounded-2xl p-5 border border-white/10 flex space-x-4">
                <img src={s.posterUrl || s.bannerUrl} alt={s.title} className="w-24 h-32 object-cover rounded-xl border border-white/10 flex-shrink-0" />
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <select
                        value={s.status}
                        onChange={(e) => {
                          const newStatus = e.target.value as Screening['status'];
                          if (newStatus === 'featured') {
                            const updatedList = screenings.map(scr => ({
                              ...scr,
                              status: (scr.id === s.id ? 'featured' : (scr.status === 'featured' ? 'upcoming' : scr.status)) as Screening['status']
                            }));
                            onSetAllScreenings(updatedList);
                          } else {
                            onUpdateScreening({ ...s, status: newStatus });
                          }
                        }}
                        className="bg-black/60 border border-white/20 rounded-lg px-2 py-1 text-[10px] font-mono font-bold uppercase text-white outline-none focus:border-[#C1121F]"
                      >
                        <option value="featured">🔥 Featured Hero Premiere</option>
                        <option value="upcoming">⏳ Coming Soon (Upcoming)</option>
                        <option value="past">📁 Past / Archive</option>
                      </select>

                      <span className="text-[11px] font-mono text-emerald-400 font-bold">{s.passesBooked} / {s.totalPasses} Passes</span>
                    </div>

                    <h3 className="text-base font-bold font-mono uppercase text-white mt-2">{s.title}</h3>
                    <div className="text-xs text-[#B7B7B7] font-mono mt-0.5">{s.date}</div>
                    
                    <div className="text-[10px] font-mono text-[#C1121F] truncate mt-1 flex items-center space-x-1">
                      <Video className="w-3 h-3 flex-shrink-0 text-[#C1121F]" />
                      <span className="truncate">Trailer: {s.trailerUrl}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                    <button
                      onClick={() => {
                        const updatedList = screenings.map(scr => ({
                          ...scr,
                          status: (scr.id === s.id ? 'featured' : (scr.status === 'featured' ? 'upcoming' : scr.status)) as Screening['status']
                        }));
                        onSetAllScreenings(updatedList);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center space-x-1 ${s.status === 'featured' ? 'bg-[#C1121F] text-white' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'}`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{s.status === 'featured' ? 'Featured Premiere' : 'Set Featured'}</span>
                    </button>
                    
                    <button onClick={() => openEditScreening(s)} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold flex items-center space-x-1">
                      <Edit className="w-3.5 h-3.5 text-[#C1121F]" />
                      <span>Edit</span>
                    </button>

                    <button onClick={() => onDeleteScreening(s.id)} className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-mono font-bold flex items-center space-x-1">
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FMC ORIGINALS CMS TAB */}
      {activeTab === 'originals' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white">FMC Originals CMS</h2>
              <p className="text-xs text-[#B7B7B7] font-mono">Manage student film catalog, upload posters, edit directors & trailer links.</p>
            </div>
            <button
              onClick={openCreateOriginal}
              className="px-5 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add FMC Original Film</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {originals.map((film) => {
              const statusCfg = getProductionStatusConfig(film.productionStatus);
              return (
                <div key={film.id} className="glass-card rounded-2xl p-5 border border-white/10 flex space-x-4">
                  <img src={film.posterUrl || film.bannerUrl} alt={film.title} className="w-24 h-36 object-cover rounded-xl border border-white/10 flex-shrink-0" />
                  <div className="space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <select
                          value={film.productionStatus || 'released'}
                          onChange={(e) => {
                            const newStatus = e.target.value as ProductionStatus;
                            onSaveOriginal({ ...film, productionStatus: newStatus });
                          }}
                          className="bg-black/80 border border-white/20 rounded-lg px-2.5 py-1 text-[10px] font-mono font-bold uppercase text-white outline-none focus:border-[#C1121F]"
                        >
                          {Object.values(PRODUCTION_STATUS_CONFIGS).map((cfg) => (
                            <option key={cfg.id} value={cfg.id}>
                              {cfg.badge}
                            </option>
                          ))}
                        </select>

                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${statusCfg.badgeBg} ${statusCfg.badgeText} border ${statusCfg.borderClass}`}>
                          {statusCfg.icon} {statusCfg.label}
                        </span>
                      </div>

                      <span className="text-[9px] font-mono text-[#C1121F] uppercase font-bold">{film.genre} • {film.duration} • {film.releaseYear}</span>
                      <h3 className="text-base font-bold font-mono uppercase text-white leading-tight">{film.title}</h3>
                      <div className="text-xs text-[#B7B7B7] font-mono mt-0.5">Dir. {film.director}</div>

                      {film.awards && film.awards.length > 0 && (
                        <div className="text-[10px] font-mono text-amber-400 mt-1 flex items-center space-x-1">
                          <Award className="w-3 h-3 text-amber-400" />
                          <span>{film.awards.length} Award(s) Attached</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                      <button
                        onClick={() => openEditOriginal(film)}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold flex items-center space-x-1"
                      >
                        <Edit className="w-3.5 h-3.5 text-[#C1121F]" />
                        <span>Edit Specs & Awards</span>
                      </button>
                      <button onClick={() => onDeleteOriginal(film.id)} className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-mono font-bold flex items-center space-x-1">
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* EVENTS CMS TAB */}
      {activeTab === 'events' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white">Events CMS</h2>
              <p className="text-xs text-[#B7B7B7] font-mono">Manage workshops, film festivals, and guest sessions.</p>
            </div>
            <button onClick={openCreateEvent} className="px-5 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Create Event</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((evt) => (
              <div key={evt.id} className="glass-card rounded-2xl p-5 border border-white/10 flex space-x-4">
                <img src={evt.heroBanner} alt={evt.title} className="w-24 h-32 object-cover rounded-xl border border-white/10 flex-shrink-0" />
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-[#C1121F] uppercase font-bold">{evt.category} • {evt.date}</span>
                    <h3 className="text-base font-bold font-mono uppercase text-white">{evt.title}</h3>
                    <div className="text-xs text-[#B7B7B7] font-mono">{evt.venue}</div>
                  </div>
                  <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                    <button onClick={() => openEditEvent(evt)} className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-mono font-bold flex items-center space-x-1">
                      <Edit className="w-3.5 h-3.5 text-[#C1121F]" />
                      <span>Edit</span>
                    </button>
                    <button onClick={() => onDeleteEvent(evt.id)} className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-mono font-bold flex items-center space-x-1">
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* GALLERY CMS TAB */}
      {activeTab === 'gallery' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white">Gallery CMS</h2>
              <p className="text-xs text-[#B7B7B7] font-mono">Manage BTS photo gallery & set photos.</p>
            </div>
            <button onClick={openCreateGallery} className="px-5 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Photo</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.map((item) => (
              <div key={item.id} className="glass-card rounded-2xl p-4 border border-white/10 space-y-3">
                <img src={item.imageUrl} alt={item.title} className="w-full h-36 object-cover rounded-xl border border-white/10" />
                <h3 className="text-sm font-bold font-mono text-white">{item.title}</h3>
                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                  <button onClick={() => openEditGallery(item)} className="px-3 py-1 rounded bg-white/10 text-xs font-mono">Edit</button>
                  <button onClick={() => onDeleteGalleryItem(item.id)} className="px-3 py-1 rounded bg-red-500/10 text-red-400 text-xs font-mono">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NEWS CMS TAB */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white">News CMS</h2>
              <p className="text-xs text-[#B7B7B7] font-mono">Publish announcements & press releases.</p>
            </div>
            <button onClick={openCreateNews} className="px-5 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Article</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.map((art) => (
              <div key={art.id} className="glass-card rounded-2xl p-5 border border-white/10 space-y-3">
                <span className="text-[10px] font-mono text-[#C1121F] uppercase font-bold">{art.category} • {art.publishDate}</span>
                <h3 className="text-base font-bold font-mono text-white">{art.title}</h3>
                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                  <button onClick={() => openEditNews(art)} className="px-3 py-1 rounded bg-white/10 text-xs font-mono">Edit</button>
                  <button onClick={() => onDeleteNewsArticle && onDeleteNewsArticle(art.id)} className="px-3 py-1 rounded bg-red-500/10 text-red-400 text-xs font-mono">Delete</button>

                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TEAM CMS TAB */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white">Team Roster CMS</h2>
              <p className="text-xs text-[#B7B7B7] font-mono">Manage student directors, DPs, colorists, executive board, & studio profiles.</p>
            </div>
            <button onClick={openCreateTeam} className="px-5 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase flex items-center space-x-2 self-start sm:self-auto">
              <Plus className="w-4 h-4" />
              <span>Add Team Member</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((m) => (
              <div key={m.id} className="glass-card rounded-2xl p-5 border border-white/10 flex space-x-4">
                <img src={m.portraitUrl} alt={m.name} className="w-20 h-24 object-cover rounded-xl border border-white/10 flex-shrink-0" />
                <div className="space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-[#C1121F]/10 border border-[#C1121F]/30 text-[9px] font-mono text-[#C1121F] uppercase font-bold">
                      {m.department}
                    </span>
                    <h3 className="text-base font-bold font-mono text-white mt-1 uppercase leading-tight">{m.name}</h3>
                    <div className="text-xs text-[#C1121F] font-mono font-semibold">{m.role}</div>
                    <div className="text-[10px] text-[#B7B7B7] font-mono mt-0.5">Member Since {m.memberSince || '2026'}</div>
                  </div>

                  <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                    <button onClick={() => openEditTeam(m)} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold flex items-center space-x-1">
                      <Edit className="w-3.5 h-3.5 text-[#C1121F]" />
                      <span>Edit Specs & Bio</span>
                    </button>
                    <button onClick={() => onDeleteTeamMember(m.id)} className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs font-mono font-bold flex items-center space-x-1">
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* GUEST ROSTER TAB */}
      {activeTab === 'roster' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white">Guest Manifest</h2>
              <p className="text-xs text-[#B7B7B7] font-mono">Total Passes Issued: {bookings.length}</p>
            </div>
            <button onClick={onExportCSV} className="px-5 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto glass-card rounded-2xl border border-white/10 p-4">
            <table className="w-full text-left text-xs font-mono">
              <thead className="text-[#B7B7B7] border-b border-white/10 uppercase text-[10px]">
                <tr>
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Roll No</th>
                  <th className="p-3">Movie</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.map((b) => (
                  <tr key={b.bookingId}>
                    <td className="p-3 font-bold text-white">{b.bookingId}</td>
                    <td className="p-3 text-white/90">{b.studentName}</td>
                    <td className="p-3 text-[#B7B7B7]">{b.rollNumber}</td>
                    <td className="p-3 text-[#C1121F]">{b.movieTitle}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${b.checkedIn ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {b.checkedIn ? 'Checked In' : 'Booked'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SCANNER TAB */}
      {activeTab === 'scanner' && (

        <div className="max-w-xl mx-auto space-y-6">
          <div className="glass-card rounded-3xl p-8 border border-white/10 text-center space-y-4">
            <QrCode className="w-12 h-12 text-[#C1121F] mx-auto animate-pulse" />
            <h2 className="text-2xl font-bold uppercase font-mono text-white">Door Check-In Scanner</h2>
            <p className="text-xs text-[#B7B7B7] font-mono">Scan barcode / QR pass or enter booking reference ID (e.g. FMC-2026-9812).</p>

            <form onSubmit={handleScanSubmit} className="space-y-4 pt-4">
              <input
                type="text"
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                placeholder="Enter Booking ID or Scan QR..."
                className="w-full bg-[#181818] border border-white/20 rounded-2xl px-6 py-4 text-center font-mono text-lg text-white focus:border-[#C1121F] outline-none"
              />
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-sm uppercase tracking-widest hover:bg-[#a00e19]"
              >
                Verify & Grant Entry
              </button>
            </form>

            {scanResult && (
              <div className={`p-4 rounded-2xl border text-sm font-mono mt-6 ${scanResult.success ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                {scanResult.message}
              </div>
            )}
          </div>
        </div>
      )}


      {/* ABOUT DOCUMENTARY CMS TAB */}

      {/* ABOUT DOCUMENTARY CMS TAB */}
      {activeTab === 'about' && aboutDocData && onSaveAboutDocData && (
        <div className="space-y-6">
          {/* Header & Control Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-black/60 border border-white/10">
            <div>
              <h2 className="text-xl font-mono font-bold uppercase text-white flex items-center space-x-2">
                <span>📖 About Studio Documentary CMS</span>
              </h2>
              <p className="text-xs text-[#B7B7B7] font-mono mt-0.5">Edit documentary origin chapters, hero headers, real founders (Nani & Mojesh), and epilogue text.</p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => {
                  if (confirm('Discard changes and return to Overview dashboard?')) {
                    setActiveTab('overview');
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono font-bold text-xs uppercase transition-all"
              >
                ✕ Cancel / Exit
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveAboutDocData({ ...aboutDocData });
                  alert('✓ About Documentary & Founder Specs saved successfully!');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#C1121F] hover:bg-[#a00e19] text-white font-mono font-bold text-xs uppercase shadow-[0_0_20px_rgba(193,18,31,0.5)] transition-all flex items-center space-x-1.5"
              >
                <span>💾 Save About Specs</span>
              </button>
            </div>
          </div>

          <div className="space-y-6 text-xs font-mono">
            {/* HERO SECTION */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-[#C1121F] uppercase tracking-widest border-b border-white/10 pb-2">1. About Hero Section</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Hero Badge Tagline</label>
                  <input
                    type="text"
                    value={aboutDocData.heroTagline}
                    onChange={(e) => onSaveAboutDocData({ ...aboutDocData, heroTagline: e.target.value })}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Hero Subtitle</label>
                  <input
                    type="text"
                    value={aboutDocData.heroSubtitle}
                    onChange={(e) => onSaveAboutDocData({ ...aboutDocData, heroSubtitle: e.target.value })}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-[#B7B7B7] block mb-1">Hero Heading</label>
                <input
                  type="text"
                  value={aboutDocData.heroHeading}
                  onChange={(e) => onSaveAboutDocData({ ...aboutDocData, heroHeading: e.target.value })}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white"
                />
              </div>
            </div>

            {/* DOCUMENTARY CHAPTERS 01 TO 06 */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-6">
              <h3 className="text-sm font-bold text-[#C1121F] uppercase tracking-widest border-b border-white/10 pb-2">2. Documentary Chapters (01 to 06)</h3>
              {aboutDocData.chapters && aboutDocData.chapters.map((chap, cIdx) => (
                <div key={cIdx} className="p-4 bg-black/50 border border-white/10 rounded-xl space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="px-2 py-0.5 rounded bg-[#C1121F]/20 text-[#C1121F] text-[10px] font-mono font-bold">
                      {chap.chapterNumber}
                    </span>
                    <input
                      type="text"
                      value={chap.heading}
                      onChange={(e) => {
                        const updated = [...aboutDocData.chapters];
                        updated[cIdx] = { ...updated[cIdx], heading: e.target.value };
                        onSaveAboutDocData({ ...aboutDocData, chapters: updated });
                      }}
                      className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-3 py-1.5 text-white font-bold"
                    />
                  </div>
                  {chap.subtitle !== undefined && (
                    <input
                      type="text"
                      placeholder="Subtitle..."
                      value={chap.subtitle}
                      onChange={(e) => {
                        const updated = [...aboutDocData.chapters];
                        updated[cIdx] = { ...updated[cIdx], subtitle: e.target.value };
                        onSaveAboutDocData({ ...aboutDocData, chapters: updated });
                      }}
                      className="w-full bg-[#181818] border border-white/10 rounded-lg px-3 py-1.5 text-white/80 text-xs italic"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* FOUNDERS SECTION */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-[#C1121F] uppercase tracking-widest border-b border-white/10 pb-2">3. Founders (Nani & Mojesh)</h3>
              {aboutDocData.founders && aboutDocData.founders.map((f, fIdx) => {
                const founderKey = f.id || `f_${fIdx}`;
                const isUploading = uploadingFounderId === founderKey;
                return (
                  <div key={founderKey} className="p-5 bg-black/50 border border-white/10 rounded-2xl space-y-4">
                    {/* Photo Uploader & Live Preview */}
                    <div>
                      <label className="text-[#B7B7B7] block mb-1.5 font-bold">Founder Portrait Photo (Upload File or Custom URL)</label>
                      <div className="flex items-center space-x-3">
                        <label className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer border border-white/15 text-white font-mono text-xs transition-all">
                          <Upload className="w-4 h-4 text-[#C1121F]" />
                          <span>{isUploading ? 'Uploading & Compressing Photo...' : `Upload ${f.name}'s Photo File...`}</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              setUploadingFounderId(founderKey);
                              try {
                                const uploadRes = await uploadFileToStorage(file, 'team');
                                const imageUrl = uploadRes.url || await compressImageFile(file);
                                const updatedFounders = aboutDocData.founders.map((founder, i) =>
                                  i === fIdx ? { ...founder, portraitUrl: imageUrl } : founder
                                );
                                onSaveAboutDocData({ ...aboutDocData, founders: updatedFounders });
                              } catch (err) {
                                console.error('Error uploading founder portrait:', err);
                              } finally {
                                setUploadingFounderId(null);
                              }
                            }} 
                          />
                        </label>
                        {f.portraitUrl ? (
                          <img src={f.portraitUrl} alt={f.name} className="w-14 h-16 object-cover rounded-xl border border-white/20 flex-shrink-0" />
                        ) : (
                          <div className="w-14 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[10px] text-white/40">No Img</div>
                        )}
                      </div>
                      <input 
                        type="text" 
                        placeholder="Or paste custom portrait image URL..." 
                        value={f.portraitUrl} 
                        onChange={(e) => {
                          const updatedFounders = aboutDocData.founders.map((founder, i) =>
                            i === fIdx ? { ...founder, portraitUrl: e.target.value } : founder
                          );
                          onSaveAboutDocData({ ...aboutDocData, founders: updatedFounders });
                        }} 
                        className="w-full bg-[#181818]/60 border border-white/10 rounded-xl px-4 py-2 text-[11px] font-mono text-[#B7B7B7] mt-2" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[#B7B7B7] block mb-1">Founder Name</label>
                        <input
                          type="text"
                          value={f.name}
                          onChange={(e) => {
                            const updatedFounders = aboutDocData.founders.map((founder, i) =>
                              i === fIdx ? { ...founder, name: e.target.value } : founder
                            );
                            onSaveAboutDocData({ ...aboutDocData, founders: updatedFounders });
                          }}
                          className="w-full bg-[#181818] border border-white/10 rounded-lg px-3 py-2 text-white font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-[#B7B7B7] block mb-1">Role / Title</label>
                        <input
                          type="text"
                          value={f.role}
                          onChange={(e) => {
                            const updatedFounders = aboutDocData.founders.map((founder, i) =>
                              i === fIdx ? { ...founder, role: e.target.value } : founder
                            );
                            onSaveAboutDocData({ ...aboutDocData, founders: updatedFounders });
                          }}
                          className="w-full bg-[#181818] border border-white/10 rounded-lg px-3 py-2 text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[#B7B7B7] block mb-1">Areas of Interest / Expertise</label>
                      <input
                        type="text"
                        value={f.areasOfInterest}
                        onChange={(e) => {
                          const updatedFounders = aboutDocData.founders.map((founder, i) =>
                            i === fIdx ? { ...founder, areasOfInterest: e.target.value } : founder
                          );
                          onSaveAboutDocData({ ...aboutDocData, founders: updatedFounders });
                        }}
                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-3 py-2 text-white"
                      />
                    </div>

                    {/* Multi-paragraph Biography Editor */}
                    <div>
                      <label className="text-[#B7B7B7] block mb-1">Founder Biography (One paragraph per line)</label>
                      <textarea
                        rows={4}
                        value={f.bioParagraphs ? f.bioParagraphs.join('\n\n') : ''}
                        onChange={(e) => {
                          const paras = e.target.value.split('\n\n').map(p => p.trim()).filter(Boolean);
                          const updatedFounders = aboutDocData.founders.map((founder, i) =>
                            i === fIdx ? { ...founder, bioParagraphs: paras } : founder
                          );
                          onSaveAboutDocData({ ...aboutDocData, founders: updatedFounders });
                        }}
                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-3 py-2 text-white leading-relaxed"
                        placeholder="Write multi-paragraph documentary biography..."
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* THE JOURNEY CONTINUES */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-[#C1121F] uppercase tracking-widest border-b border-white/10 pb-2">4. The Journey Continues (Epilogue)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Journey Heading</label>
                  <input
                    type="text"
                    value={aboutDocData.journeyHeading}
                    onChange={(e) => onSaveAboutDocData({ ...aboutDocData, journeyHeading: e.target.value })}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-[#B7B7B7] block mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    value={aboutDocData.ctaButtonText}
                    onChange={(e) => onSaveAboutDocData({ ...aboutDocData, ctaButtonText: e.target.value })}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-[#B7B7B7] block mb-1">Closing Quote</label>
                <input
                  type="text"
                  value={aboutDocData.journeyQuote}
                  onChange={(e) => onSaveAboutDocData({ ...aboutDocData, journeyQuote: e.target.value })}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white"
                />
              </div>
            </div>

            {/* Bottom Save & Cancel Action Bar */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  if (confirm('Discard changes and exit to main dashboard?')) {
                    setActiveTab('overview');
                  }
                }}
                className="px-6 py-3.5 rounded-xl bg-white/10 text-white font-mono font-bold text-xs uppercase hover:bg-white/20 transition-all"
              >
                ✕ Cancel / Exit
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveAboutDocData({ ...aboutDocData });
                  alert('✓ About Documentary & Founder Profiles successfully saved!');
                }}
                className="px-8 py-3.5 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19] shadow-[0_0_25px_rgba(193,18,31,0.5)] transition-all flex items-center space-x-2"
              >
                <span>Save About Documentary Changes</span>
              </button>
            </div>

          </div>
        </div>
      )}


      {/* SCREENING MODAL */}
      {showScreeningModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setShowScreeningModal(false)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowScreeningModal(false)} className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-white/10 text-[#B7B7B7] text-xs font-mono">
              ✕ Cancel / Exit
            </button>



            
            <h3 className="text-2xl font-bold uppercase font-mono text-white mb-6">
              {editingScreening ? `Edit: ${editingScreening.title}` : 'Add New Screening'}
            </h3>

            <form onSubmit={handleSaveScreening} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-[#B7B7B7] block mb-1">Movie Title</label>
                <input type="text" required value={screeningForm.title} onChange={(e) => setScreeningForm({...screeningForm, title: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              <div>
                <label className="text-[#B7B7B7] block mb-1">Poster Image (Upload or URL)</label>
                <label className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer border border-white/10 text-white font-mono text-xs">
                  <Upload className="w-4 h-4 text-[#C1121F]" />
                  <span>Choose Image File...</span>
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const uploadRes = await uploadFileToStorage(file, 'posters');
                      const imageUrl = uploadRes.url || await compressImageFile(file);
                      setScreeningForm(prev => ({ ...prev, posterUrl: imageUrl, bannerUrl: imageUrl }));
                    }
                  }} />
                </label>
                <input type="text" value={screeningForm.bannerUrl} onChange={(e) => setScreeningForm({...screeningForm, bannerUrl: e.target.value})} className="w-full bg-[#181818]/60 border border-white/10 rounded-xl px-4 py-2 text-[11px] font-mono text-[#B7B7B7] mt-2" />
              </div>

              <div>
                <label className="text-[#B7B7B7] block mb-1">Tagline</label>
                <input type="text" value={screeningForm.tagline} onChange={(e) => setScreeningForm({...screeningForm, tagline: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              <div>
                <label className="text-[#B7B7B7] block mb-1">Synopsis</label>
                <textarea rows={2} value={screeningForm.synopsis} onChange={(e) => setScreeningForm({...screeningForm, synopsis: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Date & Showtime</label>
                  <input type="text" value={screeningForm.date} onChange={(e) => setScreeningForm({...screeningForm, date: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
                </div>
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Pass Capacity Quota</label>
                  <input type="number" value={screeningForm.totalPasses} onChange={(e) => setScreeningForm({...screeningForm, totalPasses: Number(e.target.value)})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowScreeningModal(false)} className="w-1/3 py-3.5 rounded-xl bg-white/10 text-white font-bold text-xs uppercase hover:bg-white/20">
                  Cancel / Exit
                </button>
                <button type="submit" className="w-2/3 py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19]">
                  Save Screening Specs
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FMC ORIGINAL MODAL */}
      {showOriginalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setShowOriginalModal(false)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowOriginalModal(false)} className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#B7B7B7] text-xs font-mono flex items-center space-x-1">
              <span>✕</span>
              <span>Cancel / Exit</span>
            </button>
            
            <h3 className="text-2xl font-bold uppercase font-mono text-white mb-6">
              {editingOriginal ? `Edit Film: ${editingOriginal.title}` : 'Add FMC Original Film'}
            </h3>

            <form onSubmit={handleSaveOriginal} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-[#B7B7B7] block mb-1">Film Title</label>
                <input type="text" required value={originalForm.title} onChange={(e) => setOriginalForm({...originalForm, title: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              <div>
                <label className="text-[#B7B7B7] block mb-1">Film Poster / Cover Photo (Upload Manual Image)</label>
                <div className="flex items-center space-x-3">
                  <label className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer border border-white/15 text-white font-mono text-xs transition-all">
                    <Upload className="w-4 h-4 text-[#C1121F]" />
                    <span>Upload Poster Photo File...</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const uploadRes = await uploadFileToStorage(file, 'posters');
                          const imageUrl = uploadRes.url || await compressImageFile(file);
                          setOriginalForm(prev => ({ ...prev, posterUrl: imageUrl, bannerUrl: imageUrl }));
                        }
                      }} 
                    />
                  </label>
                  {originalForm.posterUrl && (
                    <img src={originalForm.posterUrl} alt="Preview" className="w-12 h-16 object-cover rounded-lg border border-white/20 flex-shrink-0" />
                  )}
                </div>
                <input 
                  type="text" 
                  placeholder="Or paste custom image URL..." 
                  value={originalForm.posterUrl} 
                  onChange={(e) => setOriginalForm({...originalForm, posterUrl: e.target.value, bannerUrl: e.target.value})} 
                  className="w-full bg-[#181818]/60 border border-white/10 rounded-xl px-4 py-2 text-[11px] font-mono text-[#B7B7B7] mt-2" 
                />
              </div>


              {/* Production Status */}
              <div>
                <label className="text-[#B7B7B7] block mb-1">Current Production Status</label>
                <select
                  value={originalForm.productionStatus || 'released'}
                  onChange={(e) => setOriginalForm({ ...originalForm, productionStatus: e.target.value as ProductionStatus })}
                  className="w-full bg-[#181818] border border-white/20 rounded-xl px-4 py-2.5 text-white font-mono text-xs font-bold uppercase outline-none focus:border-[#C1121F]"
                >
                  {Object.values(PRODUCTION_STATUS_CONFIGS).map((cfg) => (
                    <option key={cfg.id} value={cfg.id}>
                      {cfg.badge} — {cfg.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Genre</label>
                  <input type="text" value={originalForm.genre} onChange={(e) => setOriginalForm({...originalForm, genre: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
                </div>
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Duration</label>
                  <input type="text" value={originalForm.duration} onChange={(e) => setOriginalForm({...originalForm, duration: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
                </div>
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Release Year</label>
                  <input type="number" value={originalForm.releaseYear} onChange={(e) => setOriginalForm({...originalForm, releaseYear: Number(e.target.value)})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
                </div>
              </div>

              <div>
                <label className="text-[#B7B7B7] block mb-1">Director</label>
                <input type="text" value={originalForm.director} onChange={(e) => setOriginalForm({...originalForm, director: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              <div>
                <label className="text-[#B7B7B7] block mb-1">Trailer Video URL</label>
                <input type="text" value={originalForm.trailerUrl} onChange={(e) => setOriginalForm({...originalForm, trailerUrl: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              <div>
                <label className="text-[#B7B7B7] block mb-1">Synopsis</label>
                <textarea rows={2} value={originalForm.synopsis} onChange={(e) => setOriginalForm({...originalForm, synopsis: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              {/* AWARDS MANAGER */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <label className="text-[#B7B7B7] font-bold text-xs uppercase block">Awards & Festival Recognitions</label>
                  <button
                    type="button"
                    onClick={() => setOriginalForm({ ...originalForm, awards: [...originalForm.awards, '🏆 Best Student Short Film'] })}
                    className="text-[10px] font-mono text-[#C1121F] font-bold hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Add Award Line</span>
                  </button>
                </div>
                {originalForm.awards.map((award, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={award}
                      onChange={(e) => {
                        const updated = [...originalForm.awards];
                        updated[idx] = e.target.value;
                        setOriginalForm({ ...originalForm, awards: updated });
                      }}
                      className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                      placeholder="e.g. 🏆 Best Short Film - Telangana Youth Cine Fest"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = originalForm.awards.filter((_, i) => i !== idx);
                        setOriginalForm({ ...originalForm, awards: updated });
                      }}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* CAST MANAGER */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <label className="text-[#B7B7B7] font-bold text-xs uppercase block">Cast Members</label>
                  <button
                    type="button"
                    onClick={() => setOriginalForm({ ...originalForm, cast: [...originalForm.cast, { name: '', role: '' }] })}
                    className="text-[10px] font-mono text-[#C1121F] font-bold hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Add Cast Member</span>
                  </button>
                </div>
                {originalForm.cast.map((member, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Actor Name"
                      value={member.name}
                      onChange={(e) => {
                        const updated = [...originalForm.cast];
                        updated[idx] = { ...updated[idx], name: e.target.value };
                        setOriginalForm({ ...originalForm, cast: updated });
                      }}
                      className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                    />
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Character Role"
                        value={member.role}
                        onChange={(e) => {
                          const updated = [...originalForm.cast];
                          updated[idx] = { ...updated[idx], role: e.target.value };
                          setOriginalForm({ ...originalForm, cast: updated });
                        }}
                        className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updated = originalForm.cast.filter((_, i) => i !== idx);
                          setOriginalForm({ ...originalForm, cast: updated });
                        }}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* CREW MANAGER */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <label className="text-[#B7B7B7] font-bold text-xs uppercase block">Key Crew Members</label>
                  <button
                    type="button"
                    onClick={() => setOriginalForm({ ...originalForm, crew: [...originalForm.crew, { name: '', job: '' }] })}
                    className="text-[10px] font-mono text-[#C1121F] font-bold hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Add Crew Member</span>
                  </button>
                </div>
                {originalForm.crew.map((member, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Crew Name"
                      value={member.name}
                      onChange={(e) => {
                        const updated = [...originalForm.crew];
                        updated[idx] = { ...updated[idx], name: e.target.value };
                        setOriginalForm({ ...originalForm, crew: updated });
                      }}
                      className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                    />
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Job Title (e.g. DP, Editor)"
                        value={member.job}
                        onChange={(e) => {
                          const updated = [...originalForm.crew];
                          updated[idx] = { ...updated[idx], job: e.target.value };
                          setOriginalForm({ ...originalForm, crew: updated });
                        }}
                        className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updated = originalForm.crew.filter((_, i) => i !== idx);
                          setOriginalForm({ ...originalForm, crew: updated });
                        }}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* PRODUCTION NOTES */}
              <div className="pt-2 border-t border-white/10">
                <label className="text-[#B7B7B7] block mb-1">Production Notes & Equipment Specs</label>
                <textarea
                  rows={2}
                  placeholder="Camera lenses, lighting setup, audio notes, production diary..."
                  value={originalForm.productionNotes}
                  onChange={(e) => setOriginalForm({ ...originalForm, productionNotes: e.target.value })}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white"
                />
              </div>

              <div className="flex space-x-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowOriginalModal(false)} className="w-1/3 py-3.5 rounded-xl bg-white/10 text-white font-bold text-xs uppercase hover:bg-white/20">
                  Cancel / Exit
                </button>
                <button type="submit" className="w-2/3 py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19]">
                  Save FMC Original Specs
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* EVENT MODAL */}

      {showEventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setShowEventModal(false)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold uppercase font-mono text-white mb-6">
              {editingEvent ? `Edit Event: ${editingEvent.title}` : 'Create New Event'}
            </h3>
            <form onSubmit={handleSaveEvent} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-[#B7B7B7] block mb-1">Event Title</label>
                <input type="text" required value={eventForm.title} onChange={(e) => setEventForm({...eventForm, title: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>
              <div>
                <label className="text-[#B7B7B7] block mb-1">Description</label>
                <textarea rows={2} value={eventForm.description} onChange={(e) => setEventForm({...eventForm, description: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>
              <div className="flex space-x-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowEventModal(false)} className="w-1/3 py-3.5 rounded-xl bg-white/10 text-white font-bold text-xs uppercase">Cancel</button>
                <button type="submit" className="w-2/3 py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase">Save Event</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GALLERY MODAL */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setShowGalleryModal(false)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold uppercase font-mono text-white mb-6">
              {editingGallery ? `Edit Photo: ${editingGallery.title}` : 'Add Gallery Photo'}
            </h3>
            <form onSubmit={handleSaveGallery} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-[#B7B7B7] block mb-1">Title</label>
                <input type="text" required value={galleryForm.title} onChange={(e) => setGalleryForm({...galleryForm, title: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>
              <div className="flex space-x-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowGalleryModal(false)} className="w-1/3 py-3.5 rounded-xl bg-white/10 text-white font-bold text-xs uppercase">Cancel</button>
                <button type="submit" className="w-2/3 py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase">Save Photo</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEWS MODAL */}
      {showNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setShowNewsModal(false)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold uppercase font-mono text-white mb-6">
              {editingNews ? `Edit Article: ${editingNews.title}` : 'Add News Article'}
            </h3>
            <form onSubmit={handleSaveNews} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-[#B7B7B7] block mb-1">Article Title</label>
                <input type="text" required value={newsForm.title} onChange={(e) => setNewsForm({...newsForm, title: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>
              <div className="flex space-x-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowNewsModal(false)} className="w-1/3 py-3.5 rounded-xl bg-white/10 text-white font-bold text-xs uppercase">Cancel</button>
                <button type="submit" className="w-2/3 py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase">Save Article</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TEAM MODAL */}
      {showTeamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setShowTeamModal(false)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowTeamModal(false)} className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#B7B7B7] text-xs font-mono flex items-center space-x-1">
              <span>✕</span>
              <span>Cancel / Exit</span>
            </button>

            <h3 className="text-2xl font-bold uppercase font-mono text-white mb-6">
              {editingTeam ? `Edit Profile: ${editingTeam.name}` : 'Add New Team Member'}
            </h3>

            <form onSubmit={handleSaveTeam} className="space-y-4 text-xs font-mono">
              {/* Photo Upload & Preview */}
              <div>
                <label className="text-[#B7B7B7] block mb-1">Portrait Photo (Upload File or Custom URL)</label>
                <div className="flex items-center space-x-3">
                  <label className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer border border-white/15 text-white font-mono text-xs transition-all">
                    <Upload className="w-4 h-4 text-[#C1121F]" />
                    <span>Upload Portrait Photo File...</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const uploadRes = await uploadFileToStorage(file, 'team');
                          const imageUrl = uploadRes.url || await compressImageFile(file);
                          setTeamForm(prev => ({ ...prev, portraitUrl: imageUrl }));
                        }
                      }} 
                    />
                  </label>
                  {teamForm.portraitUrl && (
                    <img src={teamForm.portraitUrl} alt="Preview" className="w-12 h-14 object-cover rounded-lg border border-white/20 flex-shrink-0" />
                  )}
                </div>
                <input 
                  type="text" 
                  placeholder="Or paste custom portrait image URL..." 
                  value={teamForm.portraitUrl} 
                  onChange={(e) => setTeamForm({...teamForm, portraitUrl: e.target.value})} 
                  className="w-full bg-[#181818]/60 border border-white/10 rounded-xl px-4 py-2 text-[11px] font-mono text-[#B7B7B7] mt-2" 
                />
              </div>

              {/* Name & Official Role */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Full Member Name</label>
                  <input type="text" required value={teamForm.name} onChange={(e) => setTeamForm({...teamForm, name: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" placeholder="e.g. Aarav Sharma" />
                </div>
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Official Role / Title</label>
                  <input type="text" required value={teamForm.role} onChange={(e) => setTeamForm({...teamForm, role: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" placeholder="e.g. Founder & Creative Director" />
                </div>
              </div>

              {/* Department & Member Since Batch */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Department</label>
                  <select
                    value={teamForm.department}
                    onChange={(e) => setTeamForm({ ...teamForm, department: e.target.value as TeamMember['department'] })}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white font-mono"
                  >
                    <option value="Executive Board">👑 Executive Board</option>
                    <option value="Direction">🎬 Direction</option>
                    <option value="Cinematography">🎥 Cinematography</option>
                    <option value="Post Production">✂️ Post Production</option>
                    <option value="Screenwriting">📝 Screenwriting</option>
                    <option value="Event Management">📅 Event Management</option>
                  </select>
                </div>
                <div>
                  <label className="text-[#B7B7B7] block mb-1">Member Since / Batch</label>
                  <input type="text" value={teamForm.memberSince} onChange={(e) => setTeamForm({...teamForm, memberSince: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" placeholder="e.g. 2026 or Class of 25" />
                </div>
              </div>

              {/* Biography */}
              <div>
                <label className="text-[#B7B7B7] block mb-1">Studio Biography & Background</label>
                <textarea rows={3} placeholder="Share member's background, camera rig experience, and studio vision..." value={teamForm.bio} onChange={(e) => setTeamForm({...teamForm, bio: e.target.value})} className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-white" />
              </div>

              {/* FILM CREDITS MANAGER */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <label className="text-[#B7B7B7] font-bold text-xs uppercase block">Key Film Credits & Projects</label>
                  <button
                    type="button"
                    onClick={() => setTeamForm({ ...teamForm, projects: [...teamForm.projects, 'New FMC Short Film'] })}
                    className="text-[10px] font-mono text-[#C1121F] font-bold hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Add Film Credit</span>
                  </button>
                </div>
                {teamForm.projects.map((proj, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={proj}
                      onChange={(e) => {
                        const updated = [...teamForm.projects];
                        updated[idx] = e.target.value;
                        setTeamForm({ ...teamForm, projects: updated });
                      }}
                      className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                      placeholder="e.g. The Silence Between Frames (2026)"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = teamForm.projects.filter((_, i) => i !== idx);
                        setTeamForm({ ...teamForm, projects: updated });
                      }}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* ACHIEVEMENTS MANAGER */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <label className="text-[#B7B7B7] font-bold text-xs uppercase block">Accolades & Achievements</label>
                  <button
                    type="button"
                    onClick={() => setTeamForm({ ...teamForm, achievements: [...teamForm.achievements, '🏆 Best Student Director Award'] })}
                    className="text-[10px] font-mono text-[#C1121F] font-bold hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Add Achievement</span>
                  </button>
                </div>
                {teamForm.achievements.map((ach, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={ach}
                      onChange={(e) => {
                        const updated = [...teamForm.achievements];
                        updated[idx] = e.target.value;
                        setTeamForm({ ...teamForm, achievements: updated });
                      }}
                      className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                      placeholder="e.g. 🏆 Best Cinematography - Youth Cine Fest"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = teamForm.achievements.filter((_, i) => i !== idx);
                        setTeamForm({ ...teamForm, achievements: updated });
                      }}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* SOCIAL & CONTACT LINKS */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <label className="text-[#B7B7B7] font-bold text-xs uppercase block">Social & Contact Links</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Instagram Handle or Link"
                    value={teamForm.socials.instagram}
                    onChange={(e) => setTeamForm({ ...teamForm, socials: { ...teamForm.socials, instagram: e.target.value } })}
                    className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                  />
                  <input
                    type="text"
                    placeholder="LinkedIn Profile Link"
                    value={teamForm.socials.linkedin}
                    onChange={(e) => setTeamForm({ ...teamForm, socials: { ...teamForm.socials, linkedin: e.target.value } })}
                    className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                  />
                  <input
                    type="text"
                    placeholder="YouTube Channel Link"
                    value={teamForm.socials.youtube}
                    onChange={(e) => setTeamForm({ ...teamForm, socials: { ...teamForm.socials, youtube: e.target.value } })}
                    className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={teamForm.socials.email}
                    onChange={(e) => setTeamForm({ ...teamForm, socials: { ...teamForm.socials, email: e.target.value } })}
                    className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowTeamModal(false)} className="w-1/3 py-3.5 rounded-xl bg-white/10 text-white font-bold text-xs uppercase hover:bg-white/20">
                  Cancel / Exit
                </button>
                <button type="submit" className="w-2/3 py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19]">
                  Save Team Member Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


    </div>
  );
};