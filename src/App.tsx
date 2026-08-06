import { useState, useEffect } from 'react';
import type { 
  ViewMode, 
  Screening, 
  FMCEvent, 
  FilmOriginal, 
  NewsArticle, 
  GalleryItem, 
  TeamMember, 
  DigitalPassData, 
  StudentProfile, 
  AdminStats,
  AboutDocumentaryData
} from './types';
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
  getStoredBookings,
  saveStoredBookings,
  getStoredStudentProfile,
  saveStoredStudentProfile,
  getStoredAdminStats,
  saveStoredAdminStats,
  getStoredAboutDocumentary,
  saveStoredAboutDocumentary
} from './utils/storage';

import { INITIAL_SCREENINGS } from './data/mockData';



import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ScreeningsModule } from './components/ScreeningsModule';
import { FMCOriginalsModule } from './components/FMCOriginalsModule';
import { EventsModule } from './components/EventsModule';
import { GalleryModule } from './components/GalleryModule';
import { TeamModule } from './components/TeamModule';

import { AboutModule } from './components/AboutModule';
import { ContactModule } from './components/ContactModule';
import { StudentPortal } from './components/StudentPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { CinematicIntro } from './components/CinematicIntro';
import { StatsCounter } from './components/StatsCounter';
import { TrailerModal } from './components/TrailerModal';
import { Play, ChevronRight, CheckCircle2 } from 'lucide-react';
import { AdminLogin } from './components/AdminLogin';
import { AccessDenied } from './components/AccessDenied';
import { AuthService } from './services/authService';
import type { AdminUser } from './types/auth';






const getViewFromPath = (): ViewMode => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (path === 'admin') return 'admin';
  if (path === 'screenings') return 'screenings';
  if (path === 'originals') return 'originals';
  if (path === 'events') return 'events';
  if (path === 'gallery') return 'gallery';
  if (path === 'team') return 'team';
  if (path === 'about') return 'about';
  if (path === 'contact') return 'contact';
  if (path === 'student-portal' || path === 'portal') return 'student-portal';
  return 'home';
};

const getPathFromView = (view: ViewMode): string => {
  if (view === 'home') return '/';
  return `/${view}`;
};

export function App() {
  const [currentView, setCurrentViewState] = useState<ViewMode>(getViewFromPath);

  const setCurrentView = (view: ViewMode) => {
    setCurrentViewState(view);
    const targetPath = getPathFromView(view);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view }, '', targetPath);
    }
  };

  useEffect(() => {
    const handlePopstate = () => {
      setCurrentViewState(getViewFromPath());
    };
    window.addEventListener('popstate', handlePopstate);
    return () => window.removeEventListener('popstate', handlePopstate);
  }, []);

  const [screenings, setScreenings] = useState<Screening[]>(getStoredScreenings());
  const [originals, setOriginals] = useState<FilmOriginal[]>(getStoredOriginals());
  const [events, setEvents] = useState<FMCEvent[]>(getStoredEvents());
  const [gallery, setGallery] = useState<GalleryItem[]>(getStoredGallery());
  const [news] = useState<NewsArticle[]>(getStoredNews());

  const [team, setTeam] = useState<TeamMember[]>(getStoredTeam());
  const [bookings, setBookings] = useState<DigitalPassData[]>(getStoredBookings());
  const [student, setStudent] = useState<StudentProfile | null>(getStoredStudentProfile());
  const [adminStats, setAdminStats] = useState<AdminStats>(getStoredAdminStats());
  const [aboutDocData, setAboutDocData] = useState<AboutDocumentaryData>(getStoredAboutDocumentary());

  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => AuthService.getCurrentUser());
  const [welcomeToast, setWelcomeToast] = useState<string | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    return !sessionStorage.getItem('fmc_intro_seen');
  });

  const handleAdminLoginSuccess = (user: AdminUser) => {
    setAdminUser(user);
    setWelcomeToast(`Welcome back, ${user.name}. (${user.role})`);
    setTimeout(() => {
      setWelcomeToast(null);
    }, 5000);
  };

  const handleAdminLogout = () => {
    AuthService.logout();
    setAdminUser(null);
    setCurrentView('admin');
  };

  const handleIntroComplete = () => {
    sessionStorage.setItem('fmc_intro_seen', 'true');
    setShowIntro(false);
  };




  // Sync to local storage
  useEffect(() => { saveStoredScreenings(screenings); }, [screenings]);
  useEffect(() => { saveStoredOriginals(originals); }, [originals]);
  useEffect(() => { saveStoredEvents(events); }, [events]);
  useEffect(() => { saveStoredGallery(gallery); }, [gallery]);
  useEffect(() => { saveStoredNews(news); }, [news]);
  useEffect(() => { saveStoredTeam(team); }, [team]);
  useEffect(() => { saveStoredBookings(bookings); }, [bookings]);
  useEffect(() => { saveStoredStudentProfile(student); }, [student]);
  useEffect(() => { saveStoredAdminStats(adminStats); }, [adminStats]);
  useEffect(() => { saveStoredAboutDocumentary(aboutDocData); }, [aboutDocData]);



  const featuredScreening = screenings.find(s => s.status === 'featured') || screenings[0] || INITIAL_SCREENINGS[0];


  // Pass Booking Handler
  const handleBookPass = (bookingInput: Omit<DigitalPassData, 'bookingId' | 'bookingTimestamp' | 'checkedIn'>): DigitalPassData => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newPass: DigitalPassData = {
      ...bookingInput,
      bookingId: `FMC-2026-${randomSuffix}`,
      bookingTimestamp: new Date().toISOString(),
      checkedIn: false
    };

    const updatedBookings = [newPass, ...bookings];
    setBookings(updatedBookings);

    // Update screening count
    setScreenings(prev => prev.map(s => {
      if (s.id === bookingInput.screeningId) {
        return { ...s, passesBooked: s.passesBooked + bookingInput.passesCount };
      }
      return s;
    }));

    // Update student passes if logged in
    if (student) {
      setStudent({
        ...student,
        passes: [newPass, ...student.passes]
      });
    }

    // Update stats
    setAdminStats(prev => ({
      ...prev,
      passesIssued: prev.passesIssued + bookingInput.passesCount,
      totalBookings: prev.totalBookings + 1
    }));

    return newPass;
  };

  // Workshop / Event Registration Handler
  const handleRegisterEvent = (eventId: string) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        return { ...e, registeredCount: e.registeredCount + 1 };
      }
      return e;
    }));

    if (student) {
      if (!student.registeredEvents.includes(eventId)) {
        setStudent({
          ...student,
          registeredEvents: [...student.registeredEvents, eventId]
        });
      }
    }
  };

  // Admin Check-in Verification
  const handleCheckInPass = (bookingId: string): boolean => {
    const target = bookings.find(b => b.bookingId.toLowerCase() === bookingId.toLowerCase());
    if (!target) return false;
    if (target.checkedIn) return false;

    const updated = bookings.map(b => {
      if (b.bookingId.toLowerCase() === bookingId.toLowerCase()) {
        return {
          ...b,
          checkedIn: true,
          checkedInTimestamp: new Date().toISOString()
        };
      }
      return b;
    });

    setBookings(updated);

    if (student) {
      setStudent({
        ...student,
        passes: student.passes.map(p => p.bookingId === target.bookingId ? { ...p, checkedIn: true } : p)
      });
    }

    setAdminStats(prev => ({
      ...prev,
      checkedInPasses: prev.checkedInPasses + 1
    }));

    return true;
  };

  // CSV Exporter for Roster
  const handleExportCSV = () => {
    const headers = ['Booking ID', 'Student Name', 'Roll Number', 'Branch', 'Year', 'Mobile', 'Email', 'Screening', 'Passes', 'Status'];
    const rows = bookings.map(b => [
      b.bookingId,
      `"${b.studentName}"`,
      b.rollNumber,
      b.branch,
      b.year,
      b.mobileNumber,
      b.email,
      `"${b.movieTitle}"`,
      b.passesCount,
      b.checkedIn ? 'Checked In' : 'Valid'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `NRCM_FMC_Attendance_Roster_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#C1121F] selection:text-white">
      
      {/* Cinematic Intro Loading Overlay */}
      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}

      {/* Navigation Header */}
      <Navbar 
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        student={student}
        onOpenBooking={() => setBookingModalOpen(true)}
      />

      {/* Main View Router */}
      <main>
        {currentView === 'home' && (
          <div className="space-y-12">
            
            {/* 1. Cinematic Hero */}
            <Hero 
              featuredScreening={featuredScreening}
              onNavigate={setCurrentView}
              onOpenBooking={() => setBookingModalOpen(true)}
              onOpenTrailer={(url) => setTrailerUrl(url)}
            />



            {/* 3. Who We Are (About Spotlight) */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 text-center space-y-6">
                <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
                  STUDIO MANIFESTO
                </span>
                <h2 className="text-3xl sm:text-5xl font-black uppercase font-mono tracking-tight text-white max-w-3xl mx-auto">
                  WE ARE THE <span className="text-gradient-crimson italic">STORYTELLERS</span> OF NRCM.
                </h2>
                <p className="text-sm sm:text-base text-[#B7B7B7] max-w-3xl mx-auto font-light leading-relaxed">
                  NRCM Filmmaking Club (NRCM-FMC) is a student-led cinema collective dedicated to high-concept short films, anamorphic cinematography, and community screenings.
                </p>
                <button
                  onClick={() => setCurrentView('about')}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase font-bold tracking-wider inline-flex items-center space-x-2 transition-all"
                >
                  <span>Read Full About Story</span>
                  <ChevronRight className="w-4 h-4 text-[#C1121F]" />
                </button>
              </div>
            </section>

            {/* 4. FMC Originals Showcase (Netflix-Style Interaction) */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <span className="text-xs font-mono text-[#C1121F] uppercase font-bold tracking-widest">STUDIO CATALOGUE</span>
                  <h2 className="text-3xl sm:text-4xl font-black font-mono uppercase text-white mt-1">FMC Originals</h2>
                </div>
                <button 
                  onClick={() => setCurrentView('originals')} 
                  className="text-xs font-mono text-[#C1121F] hover:underline flex items-center space-x-1"
                >
                  <span>View Film Catalogue ({originals.length})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {originals.slice(0, 3).map((film) => (
                  <div 
                    key={film.id}
                    className="glass-card rounded-2xl overflow-hidden border border-white/10 glass-card-hover flex flex-col justify-between group"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden cursor-pointer" onClick={() => setCurrentView('originals')}>
                      <img src={film.bannerUrl || film.posterUrl || '/my_poster.jpg'} alt={film.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                      
                      <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded bg-black/70 border border-white/10 text-[10px] font-mono text-[#B7B7B7]">
                        {film.duration}
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 space-y-1">
                        <span className="text-[10px] font-mono text-[#C1121F] uppercase font-bold">{film.genre} • {film.releaseYear}</span>
                        <h3 className="text-xl font-bold font-mono uppercase text-white leading-snug">{film.title}</h3>
                      </div>
                    </div>

                    <div className="p-5 space-y-4">
                      <p className="text-xs text-[#B7B7B7] line-clamp-2 font-light leading-relaxed">{film.synopsis}</p>
                      
                      <div className="flex items-center space-x-2 pt-2 border-t border-white/10">
                        <button
                          onClick={() => setTrailerUrl(film.trailerUrl)}
                          className="w-1/2 py-2.5 rounded-lg bg-[#C1121F] text-white font-bold text-xs uppercase flex items-center justify-center space-x-1 hover:bg-[#a00e19]"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Watch Trailer</span>
                        </button>
                        <button
                          onClick={() => setCurrentView('originals')}
                          className="w-1/2 py-2.5 rounded-lg bg-white/10 text-white font-bold text-xs uppercase hover:bg-white/20"
                        >
                          <span>Learn More</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Gallery Preview */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <span className="text-xs font-mono text-[#C1121F] uppercase font-bold tracking-widest">CINEMATIC PHOTOGRAPHY</span>
                  <h2 className="text-3xl sm:text-4xl font-black font-mono uppercase text-white mt-1">Gallery Preview</h2>
                </div>
                <button 
                  onClick={() => setCurrentView('gallery')} 
                  className="text-xs font-mono text-[#C1121F] hover:underline flex items-center space-x-1"
                >
                  <span>View Full Stills Archive</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {gallery.slice(0, 4).map((g) => (
                  <div 
                    key={g.id} 
                    onClick={() => setCurrentView('gallery')}
                    className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 group cursor-pointer"
                  >
                    <img src={g.imageUrl} alt={g.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                      <span className="text-[9px] font-mono text-[#C1121F] uppercase font-bold">{g.category}</span>
                      <div className="text-xs font-mono font-bold text-white uppercase">{g.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Website Statistics Section */}
            <StatsCounter />

            {/* 8. Meet The Team (FMC ID Card Preview) */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <span className="text-xs font-mono text-[#C1121F] uppercase font-bold tracking-widest">CREATIVE CREW</span>
                  <h2 className="text-3xl sm:text-4xl font-black font-mono uppercase text-white mt-1">Meet The Team</h2>
                </div>
                <button 
                  onClick={() => setCurrentView('team')} 
                  className="text-xs font-mono text-[#C1121F] hover:underline flex items-center space-x-1"
                >
                  <span>Meet Full Roster ({team.length})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {team.slice(0, 3).map((m) => (
                  <div 
                    key={m.id} 
                    onClick={() => setCurrentView('team')}
                    className="fmc-id-card rounded-2xl p-4 cursor-pointer group space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <img src={m.portraitUrl} alt={m.name} className="w-16 h-20 object-cover rounded-xl border border-white/10" />
                      <div>
                        <span className="text-[9px] font-mono text-[#C1121F] uppercase font-bold">{m.department}</span>
                        <h3 className="text-base font-bold font-mono uppercase text-white">{m.name}</h3>
                        <div className="text-xs text-[#B7B7B7] font-mono">{m.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        )}



        {currentView === 'screenings' && (
          <ScreeningsModule 
            screenings={screenings}
            onBookPass={handleBookPass}
            onOpenTrailer={(url) => setTrailerUrl(url)}
            student={student}
            bookingModalOpen={bookingModalOpen}
            onCloseBookingModal={() => setBookingModalOpen(false)}
            onOpenBookingModal={() => setBookingModalOpen(true)}
          />
        )}

        {currentView === 'originals' && (
          <FMCOriginalsModule 
            originals={originals}
            onOpenTrailer={(url) => setTrailerUrl(url)}
          />
        )}

        {currentView === 'events' && (
          <EventsModule 
            events={events}
            onRegisterEvent={handleRegisterEvent}
            registeredEventIds={student ? student.registeredEvents : []}
          />
        )}

        {currentView === 'gallery' && (
          <GalleryModule gallery={gallery} />
        )}

        {currentView === 'team' && (

          <TeamModule team={team} />
        )}

        {currentView === 'about' && (
          <AboutModule data={aboutDocData} onNavigate={setCurrentView} />
        )}


        {currentView === 'contact' && (
          <ContactModule />
        )}

        {currentView === 'student-portal' && (
          <StudentPortal 
            student={student}
            onLogin={setStudent}
            onLogout={() => setStudent(null)}
            allEvents={events}
          />
        )}

        {/* Welcome Toast Notification */}
        {welcomeToast && (
          <div className="fixed top-24 right-6 z-50 p-4 rounded-2xl bg-black/90 border border-emerald-500/40 text-emerald-400 font-mono text-xs shadow-2xl flex items-center space-x-3 animate-slide-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div className="font-bold">{welcomeToast}</div>
          </div>
        )}

        {currentView === 'admin' && (
          !adminUser ? (
            <AdminLogin 
              onLoginSuccess={handleAdminLoginSuccess}
              onReturnHome={() => setCurrentView('home')}
            />
          ) : (
            <AdminDashboard 
              currentUser={adminUser}
              onLogout={handleAdminLogout}
              screenings={screenings}
              events={events}
              originals={originals}
              news={news}
              gallery={gallery}
              team={team}
              bookings={bookings}
              adminStats={adminStats}
              aboutDocData={aboutDocData}
              onSaveAboutDocData={setAboutDocData}
              onAddScreening={(newScr) => setScreenings([newScr, ...screenings])}
              onUpdateScreening={(updatedScr) => setScreenings(prev => prev.map(s => s.id === updatedScr.id ? updatedScr : s))}
              onSetAllScreenings={(newScreenings) => setScreenings(newScreenings)}
              onDeleteScreening={(screeningId) => setScreenings(prev => prev.filter(s => s.id !== screeningId))}
              onSaveOriginal={(org) => setOriginals(prev => prev.some(o => o.id === org.id) ? prev.map(o => o.id === org.id ? org : o) : [org, ...prev])}
              onDeleteOriginal={(id) => setOriginals(prev => prev.filter(o => o.id !== id))}
              onSaveEvent={(evt) => setEvents(prev => prev.some(e => e.id === evt.id) ? prev.map(e => e.id === evt.id ? evt : e) : [evt, ...prev])}
              onDeleteEvent={(id) => setEvents(prev => prev.filter(e => e.id !== id))}
              onSaveGalleryItem={(item) => setGallery(prev => prev.some(g => g.id === item.id) ? prev.map(g => g.id === item.id ? item : g) : [item, ...prev])}
              onDeleteGalleryItem={(id) => setGallery(prev => prev.filter(g => g.id !== id))}
              onSaveTeamMember={(member) => setTeam(prev => prev.some(t => t.id === member.id) ? prev.map(t => t.id === member.id ? member : t) : [member, ...prev])}
              onDeleteTeamMember={(id) => setTeam(prev => prev.filter(t => t.id !== id))}
              onCheckInPass={handleCheckInPass}
              onExportCSV={handleExportCSV}
            />
          )
        )}


        {currentView === '403' && (
          <AccessDenied 
            onReturnHome={() => setCurrentView('home')} 
            onTryLogin={() => setCurrentView('admin')}
            userEmail={adminUser?.email}
          />
        )}






      </main>

      {/* Global Video Trailer Modal */}
      <TrailerModal 
        trailerUrl={trailerUrl}
        onClose={() => setTrailerUrl(null)}
      />

      {/* Footer */}
      <Footer 
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />


    </div>
  );
}

export default App;
