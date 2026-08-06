import React, { useState, useMemo, useEffect, useCallback } from 'react';
import type { Screening, DigitalPassData, StudentProfile } from '../types';
import { Ticket, Play, Calendar, Clock, MapPin, ChevronDown, ChevronUp, Info, X, CheckCircle2, Search, Filter, AlertCircle, User, Mail, Phone, Hash, GraduationCap } from 'lucide-react';
import { DigitalPass } from './DigitalPass';

interface ScreeningsModuleProps {
  screenings: Screening[];
  onBookPass: (bookingData: Omit<DigitalPassData, 'bookingId' | 'bookingTimestamp' | 'checkedIn'>) => DigitalPassData;
  onOpenTrailer: (trailerUrl: string) => void;
  student: StudentProfile | null;
  bookingModalOpen: boolean;
  onCloseBookingModal: () => void;
  onOpenBookingModal: () => void;
}

// Default FAQs for fallback
const DEFAULT_FAQS = [
  { 
    question: 'Is the screening free for students?', 
    answer: 'Yes, all screenings are completely free for NRCM students. Just show your digital pass at the entrance.' 
  },
  { 
    question: 'Can I bring guests from other colleges?', 
    answer: 'Currently, screenings are exclusively for NRCM students. Guest passes are not available.' 
  },
  { 
    question: 'What time should I arrive?', 
    answer: 'We recommend arriving at least 30 minutes before showtime for seating and check-in.' 
  },
  { 
    question: 'Will food and beverages be available?', 
    answer: 'Light refreshments will be available at the venue. Outside food is not permitted.' 
  },
  { 
    question: 'How many passes can I book?', 
    answer: 'You can book up to 4 passes per screening on a first-come, first-served basis.' 
  }
];

// Branch options
const BRANCHES = ['CSE', 'ECE', 'IT', 'EEE', 'MECH', 'CIVIL', 'AIML', 'DS'] as const;
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'] as const;

export const ScreeningsModule: React.FC<ScreeningsModuleProps> = ({
  screenings,
  onBookPass,
  onOpenTrailer,
  student,
  bookingModalOpen,
  onCloseBookingModal,
  onOpenBookingModal
}) => {
  const [activeTab, setActiveTab] = useState<'featured' | 'upcoming' | 'past'>('featured');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  // Booking Flow Form State
  const featuredScreening = useMemo(() => 
    screenings.find(s => s.status === 'featured') || screenings[0],
    [screenings]
  );

  const [selectedScreening, setSelectedScreening] = useState<Screening>(featuredScreening);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [passesCount, setPassesCount] = useState(1);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    studentName: student?.name || '',
    rollNumber: student?.rollNumber || '',
    branch: student?.branch || 'CSE',
    year: student?.year || '3rd Year',
    mobileNumber: student?.mobile || '',
    email: student?.email || ''
  });

  const [generatedPass, setGeneratedPass] = useState<DigitalPassData | null>(null);

  // Get unique genres from screenings for filter
  const genres = useMemo(() => {
    const allGenres = screenings.map(s => (s as any).genre).filter(Boolean);
    return ['all', ...new Set(allGenres)];
  }, [screenings]);

  // Filter screenings with search and genre
  const filteredScreenings = useMemo(() => {
    return screenings.filter(s => {
      const matchesTab = s.status === activeTab;
      const sAny = s as any;
      const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           sAny.genre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           sAny.language?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = selectedGenre === 'all' || sAny.genre === selectedGenre;
      return matchesTab && matchesSearch && matchesGenre;
    });
  }, [screenings, activeTab, searchTerm, selectedGenre]);


  // Get FAQs with fallback
  const faqs = useMemo(() => 
    featuredScreening?.faqs || DEFAULT_FAQS,
    [featuredScreening]
  );

  // Form validation
  const validateForm = useCallback(() => {
    const errors: Record<string, string> = {};
    
    if (!formData.studentName.trim()) {
      errors.studentName = 'Full name is required';
    }
    
    if (!formData.rollNumber.trim()) {
      errors.rollNumber = 'Roll number is required';
    } else if (!/^\d{2}[A-Z]{2}\d{2}[A-Z]{4}\d{2}$/.test(formData.rollNumber)) {
      errors.rollNumber = 'Invalid roll number format (e.g., 22C91A05H2)';
    }
    
    if (!formData.mobileNumber.trim()) {
      errors.mobileNumber = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      errors.mobileNumber = 'Invalid mobile number (10 digits starting with 6-9)';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!formData.email.endsWith('@nrcm.ac.in')) {
      errors.email = 'Must use college email (@nrcm.ac.in)';
    }
    
    return errors;
  }, [formData]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setFormErrors({});
    setIsSubmitting(true);
    
    // Simulate async submission
    setTimeout(() => {
      const createdPass = onBookPass({
        screeningId: selectedScreening.id,
        movieTitle: selectedScreening.title,
        posterUrl: selectedScreening.posterUrl || selectedScreening.bannerUrl,
        studentName: formData.studentName,
        rollNumber: formData.rollNumber,
        branch: formData.branch,
        year: formData.year,
        mobileNumber: formData.mobileNumber,
        email: formData.email,
        passesCount: passesCount,
        venue: selectedScreening.venue,
        date: selectedScreening.date,
        time: selectedScreening.time
      });

      setGeneratedPass(createdPass);
      setStep(3);
      setIsSubmitting(false);
    }, 800);
  };

  const handleResetBooking = () => {
    setStep(1);
    setGeneratedPass(null);
    setFormErrors({});
    setIsSubmitting(false);
    onCloseBookingModal();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Reset to step 1 when opening modal
  useEffect(() => {
    if (bookingModalOpen) {
      setStep(1);
      setGeneratedPass(null);
      setFormErrors({});
      setIsSubmitting(false);
      // Prefill with student data
      if (student) {
        setFormData({
          studentName: student.name || '',
          rollNumber: student.rollNumber || '',
          branch: student.branch || 'CSE',
          year: student.year || '3rd Year',
          mobileNumber: student.mobile || '',
          email: student.email || ''
        });
      }
    }
  }, [bookingModalOpen, student]);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header Banner */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
          Screening Reservation Engine
        </span>
        <h1 className="text-4xl sm:text-6xl font-black uppercase font-mono tracking-tight text-white mt-4">
          NRCM Cinema <span className="text-gradient-crimson italic">Screenings</span>
        </h1>
        <p className="text-sm sm:text-base text-[#B7B7B7] max-w-2xl mx-auto mt-3 font-light">
          Exclusive premiere reservations for NRCM students. Open seating in Central Seminar Hall. Generate your digital pass.
        </p>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 max-w-3xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B7B7B7]" />
            <input
              type="text"
              placeholder="Search screenings by title, genre, or language..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:border-[#C1121F] outline-none transition-colors"
              aria-label="Search screenings"
            />
          </div>
          <div className="relative w-full sm:w-auto">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B7B7B7]" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full sm:w-[180px] bg-[#181818] border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:border-[#C1121F] outline-none transition-colors appearance-none"
              aria-label="Filter by genre"
            >
              <option value="all">All Genres</option>
              {genres.filter(g => g !== 'all').map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center justify-center space-x-2 mt-8 flex-wrap gap-2">
          {(['featured', 'upcoming', 'past'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                activeTab === tab
                  ? 'bg-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.5)] font-bold'
                  : 'bg-[#181818] text-[#B7B7B7] hover:text-white border border-white/5 hover:border-white/20'
              }`}
              aria-label={`Show ${tab} screenings`}
              role="tab"
              aria-selected={activeTab === tab}
            >
              {tab === 'featured' ? '🔥 Featured Screening' : tab === 'upcoming' ? '📅 Upcoming' : '📦 Archive'}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Screening Spotlight Hero */}
      {activeTab === 'featured' && featuredScreening && (
        <div className="glass-card rounded-3xl overflow-hidden border border-white/10 p-6 lg:p-10 mb-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Poster & Trailer Trigger */}
            <div className="lg:col-span-5 relative group cursor-pointer" onClick={() => onOpenTrailer(featuredScreening.trailerUrl)}>
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <img 
                  src={featuredScreening.posterUrl || featuredScreening.bannerUrl} 
                  alt={featuredScreening.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#C1121F]/90 text-white flex items-center justify-center shadow-[0_0_30px_rgba(193,18,31,0.8)] group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 fill-white translate-x-0.5" />
                  </div>
                </div>
              </div>
              <span className="absolute bottom-3 left-3 text-[10px] font-mono bg-black/70 px-3 py-1 rounded-full text-white/70 border border-white/10">
                Watch Trailer
              </span>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-[#C1121F] text-white text-[10px] font-mono font-bold tracking-widest uppercase">
                  {featuredScreening.format || 'Film'}
                </span>
                <span className="px-3 py-1 rounded-md bg-white/10 text-white text-[10px] font-mono tracking-widest uppercase border border-white/10">
                  OPEN SEATING
                </span>
                {(featuredScreening as any).language && (
                  <span className="px-3 py-1 rounded-md bg-white/5 text-white/70 text-[10px] font-mono tracking-widest uppercase border border-white/5">
                    {(featuredScreening as any).language}
                  </span>
                )}

              </div>

              <h2 className="text-3xl sm:text-5xl font-black uppercase font-mono tracking-tight text-white leading-tight">
                {featuredScreening.title}
              </h2>

              {featuredScreening.tagline && (
                <p className="text-sm font-mono text-[#C1121F] italic font-semibold">
                  "{featuredScreening.tagline}"
                </p>
              )}

              <p className="text-sm text-[#B7B7B7] font-light leading-relaxed">
                {featuredScreening.synopsis}
              </p>

              {/* Event Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-black/40 p-4 rounded-2xl border border-white/5 text-xs">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-[#C1121F]" />
                  <div>
                    <div className="text-[10px] font-mono text-[#B7B7B7] uppercase">DATE</div>
                    <div className="font-semibold text-white">{featuredScreening.date}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-[#C1121F]" />
                  <div>
                    <div className="text-[10px] font-mono text-[#B7B7B7] uppercase">SHOWTIME</div>
                    <div className="font-semibold text-white">{featuredScreening.time}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#C1121F]" />
                  <div>
                    <div className="text-[10px] font-mono text-[#B7B7B7] uppercase">VENUE</div>
                    <div className="font-semibold text-white">{featuredScreening.venue}</div>
                  </div>
                </div>
              </div>

              {/* Passes Availability Meter */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#B7B7B7]">Pass Capacity Status</span>
                  <span className="text-[#C1121F] font-bold">
                    {featuredScreening.passesBooked || 0} / {featuredScreening.totalPasses || 200} Passes Issued
                  </span>
                </div>
                <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-white/10">
                  <div 
                    className="h-full bg-gradient-to-r from-[#C1121F] to-emerald-500 rounded-full transition-all duration-1000"
                    style={{ 
                      width: `${Math.min(((featuredScreening.passesBooked || 0) / (featuredScreening.totalPasses || 200)) * 100, 100)}%` 
                    }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    setSelectedScreening(featuredScreening);
                    onOpenBookingModal();
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#C1121F] to-[#900C16] text-white font-bold text-sm tracking-widest uppercase shadow-[0_0_30px_rgba(193,18,31,0.5)] hover:shadow-[0_0_40px_rgba(193,18,31,0.8)] transition-all flex items-center justify-center space-x-3 hover:-translate-y-0.5 active:scale-95"
                  aria-label={`Reserve premiere pass for ${featuredScreening.title}`}
                >
                  <Ticket className="w-5 h-5" />
                  <span>Reserve Premiere Pass</span>
                </button>

                <button
                  onClick={() => onOpenTrailer(featuredScreening.trailerUrl)}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all flex items-center justify-center space-x-2"
                  aria-label={`Watch trailer for ${featuredScreening.title}`}
                >
                  <Play className="w-4 h-4 text-[#C1121F] fill-[#C1121F]" />
                  <span>Watch Trailer</span>
                </button>
              </div>

            </div>
          </div>

          {/* FAQs Accordion Section */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="text-lg font-mono font-bold uppercase text-white mb-6 flex items-center space-x-2">
              <Info className="w-5 h-5 text-[#C1121F]" />
              <span>Screening FAQs & Admission Policy</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  className="bg-[#181818] p-4 rounded-xl border border-white/5 cursor-pointer hover:border-white/20 transition-all"
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  role="button"
                  aria-expanded={expandedFaq === idx}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedFaq(expandedFaq === idx ? null : idx);
                    }
                  }}
                >
                  <div className="flex items-center justify-between font-semibold text-sm text-white">
                    <span>{faq.question}</span>
                    {expandedFaq === idx ? 
                      <ChevronUp className="w-4 h-4 text-[#C1121F]" /> : 
                      <ChevronDown className="w-4 h-4 text-[#B7B7B7]" />
                    }
                  </div>
                  {expandedFaq === idx && (
                    <p className="mt-2 text-xs text-[#B7B7B7] font-light leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Screenings Grid for Upcoming / Past */}
      {activeTab !== 'featured' && (
        <>
          {filteredScreenings.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-[#181818] border border-white/10 flex items-center justify-center mx-auto mb-4">
                <Ticket className="w-8 h-8 text-[#B7B7B7]" />
              </div>
              <h3 className="text-xl font-bold text-white">No screenings found</h3>
              <p className="text-sm text-[#B7B7B7] mt-2">Try adjusting your search or filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredScreenings.map((screening) => (
                <div key={screening.id} className="glass-card rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all group">
                  <div>
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={screening.bannerUrl || screening.posterUrl} 
                        alt={screening.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase">
                        {screening.format || 'Film'}
                      </div>
                      {screening.status === 'past' && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="px-4 py-2 bg-black/80 text-white text-xs font-mono uppercase tracking-widest border border-white/20 rounded-full">
                            Screening Completed
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="text-xl font-bold uppercase font-mono text-white leading-tight line-clamp-1">
                        {screening.title}
                      </h3>
                      {(screening as any).genre && (
                        <span className="text-[10px] font-mono text-[#C1121F] uppercase tracking-wider">
                          {(screening as any).genre}
                        </span>
                      )}

                      <p className="text-xs text-[#B7B7B7] line-clamp-2">
                        {screening.synopsis}
                      </p>
                      <div className="text-xs text-white/70 space-y-1 font-mono">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-3.5 h-3.5 text-[#C1121F]" />
                          <span>{screening.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-3.5 h-3.5 text-[#C1121F]" />
                          <span>{screening.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-3.5 h-3.5 text-[#C1121F]" />
                          <span>{screening.venue}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      disabled={screening.status === 'past'}
                      onClick={() => {
                        setSelectedScreening(screening);
                        onOpenBookingModal();
                      }}
                      className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 ${
                        screening.status === 'past'
                          ? 'bg-white/5 text-white/30 border border-white/5 cursor-not-allowed'
                          : 'bg-[#C1121F] text-white hover:bg-[#a00e19] hover:shadow-[0_0_20px_rgba(193,18,31,0.3)] active:scale-95'
                      }`}
                      aria-label={screening.status === 'past' ? 'Screening completed' : `Reserve pass for ${screening.title}`}
                    >
                      <Ticket className="w-4 h-4" />
                      <span>{screening.status === 'past' ? 'Screening Completed' : 'Reserve Pass'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* BOOKING MODAL WIZARD */}
      {bookingModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <button 
              onClick={handleResetBooking}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#181818] border border-white/10 text-[#B7B7B7] hover:text-white hover:border-white/30 transition-all"
              aria-label="Close booking modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Step Indicator */}
            {step < 3 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase text-[#C1121F] tracking-widest font-bold">
                    STEP {step} OF 3 • RESERVATION WIZARD
                  </span>
                  <div className="flex space-x-1">
                    <div className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-[#C1121F]' : 'bg-white/20'}`} />
                    <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-[#C1121F]' : 'bg-white/20'}`} />
                    <div className={`w-2 h-2 rounded-full ${step >= 3 ? 'bg-[#C1121F]' : 'bg-white/20'}`} />
                  </div>
                </div>
                <h3 id="booking-modal-title" className="text-2xl font-bold uppercase font-mono text-white mt-1">
                  {step === 1 ? 'Select Passes' : step === 2 ? 'Student Details' : 'Pass Generated'}
                </h3>
                <p className="text-xs text-[#B7B7B7] mt-1">
                  {step === 1 ? `For ${selectedScreening.title}` : step === 2 ? 'Complete your booking' : 'Success!'}
                </p>
              </div>
            )}

            {/* Step 1: Select Passes */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-mono uppercase text-[#B7B7B7] block mb-2">
                    Number of Passes Needed (Open Seating)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map(num => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPassesCount(num)}
                        className={`py-4 rounded-xl border text-center transition-all ${
                          passesCount === num
                            ? 'bg-[#C1121F] border-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.4)]'
                            : 'bg-[#181818] border-white/10 text-[#B7B7B7] hover:border-white/30'
                        }`}
                        aria-label={`Select ${num} ${num === 1 ? 'pass' : 'passes'}`}
                      >
                        <span className="block text-xl font-black">{num}</span>
                        <span className="text-[10px] font-mono">{num === 1 ? 'Pass' : 'Passes'}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-black/40 p-4 rounded-xl border border-white/10 text-xs space-y-2 text-[#B7B7B7]">
                  <div className="flex justify-between">
                    <span>Venue:</span>
                    <span className="text-white font-medium">{selectedScreening.venue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Showtime:</span>
                    <span className="text-white font-medium">{selectedScreening.date} ({selectedScreening.time})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pass Fee:</span>
                    <span className="text-emerald-400 font-bold">FREE (NRCM Students)</span>
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-4 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19] transition-all hover:shadow-[0_0_20px_rgba(193,18,31,0.3)] active:scale-95"
                >
                  Proceed to Student Information →
                </button>
              </div>
            )}

            {/* Step 2: Student Details Form */}
            {step === 2 && (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="studentName" className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1 flex items-center gap-2">
                    <User className="w-3 h-3" /> Full Name <span className="text-[#C1121F]">*</span>
                  </label>
                  <input 
                    id="studentName"
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => handleInputChange('studentName', e.target.value)}
                    className={`w-full bg-[#181818] border ${formErrors.studentName ? 'border-[#C1121F]' : 'border-white/10'} rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none transition-colors`}
                    placeholder="e.g. Vikram Singh"
                  />
                  {formErrors.studentName && (
                    <p className="text-[10px] text-[#C1121F] mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.studentName}
                    </p>
                  )}
                </div>

                {/* Roll Number & Branch */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="rollNumber" className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1 flex items-center gap-2">
                      <Hash className="w-3 h-3" /> Roll Number <span className="text-[#C1121F]">*</span>
                    </label>
                    <input 
                      id="rollNumber"
                      type="text"
                      required
                      value={formData.rollNumber}
                      onChange={(e) => handleInputChange('rollNumber', e.target.value)}
                      className={`w-full bg-[#181818] border ${formErrors.rollNumber ? 'border-[#C1121F]' : 'border-white/10'} rounded-xl px-4 py-3 text-sm font-mono text-white focus:border-[#C1121F] outline-none transition-colors`}
                      placeholder="e.g. 22C91A05H2"
                    />
                    {formErrors.rollNumber && (
                      <p className="text-[10px] text-[#C1121F] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.rollNumber}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="branch" className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1 flex items-center gap-2">
                      <GraduationCap className="w-3 h-3" /> Branch
                    </label>
                    <select
                      id="branch"
                      value={formData.branch}
                      onChange={(e) => handleInputChange('branch', e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none transition-colors"
                    >
                      {BRANCHES.map(branch => (
                        <option key={branch} value={branch}>{branch}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Year & Mobile */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="year" className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1">Year</label>
                    <select
                      id="year"
                      value={formData.year}
                      onChange={(e) => handleInputChange('year', e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none transition-colors"
                    >
                      {YEARS.map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="mobileNumber" className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1 flex items-center gap-2">
                      <Phone className="w-3 h-3" /> Mobile <span className="text-[#C1121F]">*</span>
                    </label>
                    <input 
                      id="mobileNumber"
                      type="tel"
                      required
                      value={formData.mobileNumber}
                      onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                      className={`w-full bg-[#181818] border ${formErrors.mobileNumber ? 'border-[#C1121F]' : 'border-white/10'} rounded-xl px-4 py-3 text-sm font-mono text-white focus:border-[#C1121F] outline-none transition-colors`}
                      placeholder="+91 98765 43210"
                    />
                    {formErrors.mobileNumber && (
                      <p className="text-[10px] text-[#C1121F] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.mobileNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1 flex items-center gap-2">
                    <Mail className="w-3 h-3" /> College Email <span className="text-[#C1121F]">*</span>
                  </label>
                  <input 
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full bg-[#181818] border ${formErrors.email ? 'border-[#C1121F]' : 'border-white/10'} rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none transition-colors`}
                    placeholder="student@nrcm.ac.in"
                  />
                  {formErrors.email && (
                    <p className="text-[10px] text-[#C1121F] mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.email}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full sm:w-1/3 py-3 rounded-xl bg-[#181818] border border-white/10 text-xs font-mono uppercase text-white hover:bg-white/10 transition-all"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-2/3 py-3 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19] transition-all hover:shadow-[0_0_20px_rgba(193,18,31,0.3)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Generating Pass...
                      </>
                    ) : (
                      'Generate Pass →'
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Success & Generated Pass */}
            {step === 3 && generatedPass && (
              <div>
                <div className="text-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-3 animate-pulse">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold uppercase font-mono text-white">Pass Generated Successfully!</h3>
                  <p className="text-xs text-[#B7B7B7] mt-1">
                    Your digital pass is ready. Show this QR code at the entrance.
                  </p>
                  <div className="mt-2 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full inline-block border border-emerald-500/20">
                    ✓ Booking Confirmed
                  </div>
                </div>

                <DigitalPass pass={generatedPass} onClose={handleResetBooking} />
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};