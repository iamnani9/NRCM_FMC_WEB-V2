import React, { useState, useEffect, useRef } from 'react';
import type { ViewMode, Screening } from '../types';
import { Clapperboard, Calendar, Info, Film } from 'lucide-react';

interface HeroProps {
  featuredScreening?: Screening;
  clubName?: string;
  onNavigate: (view: ViewMode) => void;
  onOpenBooking?: () => void;
  onOpenTrailer?: (videoUrl: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  clubName = 'NRCM Filmmaking Club',
  onNavigate
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse-tracking parallax for cinematic depth
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for lazy loading / entrance animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLoaded(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] pt-20"
      role="banner"
      aria-label="NRCM FMC Hero"
    >
      
      {/* Background Layer with Mouse Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] z-10" />
        
        {/* Film Grain & Dust Particle FX */}
        <div className="film-grain z-10" />
        <div className="dust-particles z-10" />
        <div className="cinematic-smoke z-10" />
        <div className="vignette-overlay z-10" />

        {/* Background Image Layer (NRCM Filmmaking Club Photo) */}
        <img 
          src="/hero_cover.jpg"
          alt="NRCM FMC Official Cover"
          className="w-full h-full object-cover object-center filter brightness-75 contrast-125 scale-105 transition-transform duration-1000"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"%3E%3Crect fill="%23050505" width="1920" height="1080"/%3E%3Ctext x="960" y="540" font-size="48" text-anchor="middle" fill="%23C1121F" font-family="Arial"%3ENRCM FMC%3C/text%3E%3C/svg%3E';
          }}
        />

        {/* Ambient Crimson Glow */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[#C1121F]/20 rounded-full blur-[160px] pointer-events-none" />

        {/* Ambient Bottom Lighting Effect */}
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#C1121F]/15 to-transparent pointer-events-none" />
      </div>

      {/* Main Content Layer with Entrance Animation */}
      <div 
        className={`relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{
          transform: `translate(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px)`
        }}
      >
        
        {/* OFFICIAL DIGITAL PLATFORM */}
        <div className="mb-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.45em] text-white/50 font-medium">
          OFFICIAL DIGITAL PLATFORM
        </div>

        {/* Hero Heading */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[8rem] xl:text-[9rem] font-black uppercase font-mono leading-[0.9] tracking-[-0.05em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
          Stories <br />
          <span className="text-gradient-crimson italic">Begin</span> <br />
          Here.
        </h1>

        {/* Cinematic Divider */}
        <div className="w-28 h-px bg-gradient-to-r from-transparent via-[#C1121F] to-transparent my-8 opacity-70" />

        {/* Subtitle */}
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-lg md:text-xl font-semibold text-white leading-relaxed">
            The Official Home of {clubName}.
          </p>

          <p className="text-xs uppercase tracking-[0.28em] text-white/60 font-mono">
            Cinema. Storytelling. Original Films. Screenings. Creative Community.
          </p>
        </div>

        {/* Clean Action Button Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          
          {/* Primary CTA - Explore FMC Originals */}
          <button
            onClick={() => onNavigate('originals')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#C1121F] to-[#900C16] text-white font-bold text-sm tracking-widest uppercase shadow-[0_0_35px_rgba(193,18,31,0.5)] hover:shadow-[0_0_55px_rgba(193,18,31,0.85)] transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-3 btn-cinematic"
            aria-label="Explore FMC Originals"
          >
            <Clapperboard className="w-5 h-5" />
            <span>Explore FMC Originals</span>
          </button>

          {/* Secondary CTA - View Screenings */}
          <button
            onClick={() => onNavigate('screenings')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-black/60 border border-white/15 backdrop-blur-md text-white font-semibold text-sm tracking-wider hover:bg-white/10 hover:border-white/40 transition-all flex items-center justify-center space-x-3 active:scale-95"
            aria-label="View Screenings"
          >
            <Film className="w-4 h-4 text-[#C1121F]" />
            <span>View Screenings</span>
          </button>

          {/* Tertiary CTA - Upcoming Events */}
          <button
            onClick={() => onNavigate('events')}
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-white/80 hover:text-white font-semibold text-sm tracking-wider hover:bg-white/10 transition-all flex items-center justify-center space-x-2 active:scale-95"
            aria-label="View Events"
          >
            <Calendar className="w-4 h-4 text-[#C1121F]" />
            <span>Events</span>
          </button>

          {/* Quaternary CTA - About */}
          <button
            onClick={() => onNavigate('about')}
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-white/60 hover:text-white font-semibold text-sm tracking-wider hover:bg-white/10 transition-all flex items-center justify-center space-x-2 active:scale-95"
            aria-label="About FMC"
          >
            <Info className="w-4 h-4 text-[#C1121F]" />
            <span>About FMC</span>
          </button>

        </div>

        {/* Hero Key Metrics Stats Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-4 border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-mono text-white">20+</div>
            <div className="text-[10px] font-mono uppercase text-[#C1121F] font-bold mt-0.5">Active Members</div>
            <div className="text-[9px] font-mono text-[#B7B7B7]">Filmmakers & Crew</div>
          </div>
          <div className="glass-card rounded-2xl p-4 border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-mono text-white">2</div>
            <div className="text-[10px] font-mono uppercase text-[#C1121F] font-bold mt-0.5">Original Films</div>
            <div className="text-[9px] font-mono text-[#B7B7B7]">Produced & Released</div>
          </div>
          <div className="glass-card rounded-2xl p-4 border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-mono text-white">4</div>
            <div className="text-[10px] font-mono uppercase text-[#C1121F] font-bold mt-0.5">Events</div>
            <div className="text-[9px] font-mono text-[#B7B7B7]">Workshops & Screenings</div>
          </div>
          <div className="glass-card rounded-2xl p-4 border border-white/10 text-center">
            <div className="text-2xl sm:text-3xl font-black font-mono text-white">5K+</div>
            <div className="text-[10px] font-mono uppercase text-[#C1121F] font-bold mt-0.5">Reach in YT</div>
            <div className="text-[9px] font-mono text-[#B7B7B7]">YouTube Audience</div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div 
          className="mt-16 flex flex-col items-center space-y-2 text-white/40"
          role="status"
          aria-label="Scroll down for more content"
        >
          <span className="text-[10px] uppercase tracking-widest font-mono">Scroll to discover</span>
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-[#C1121F] rounded-full animate-bounce" />
          </div>
        </div>

      </div>
    </div>
  );
};