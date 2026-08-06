import React, { useEffect, useState } from 'react';
import { Film, Camera, Sparkles } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Step 1: Logo display (0ms - 800ms)
    const timer1 = setTimeout(() => {
      setStep(2); // Camera shutter animation
    }, 800);

    // Step 2: Projector light beam (1400ms)
    const timer2 = setTimeout(() => {
      setStep(3); // Soft projector light
    }, 1500);

    // Step 3: Stories Begin Here (2200ms)
    const timer3 = setTimeout(() => {
      setStep(4); // "Stories Begin Here" tagline
    }, 2200);

    // Step 4: Fade out intro and trigger homepage fade in (3200ms)
    const timer4 = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        onComplete();
      }, 600);
    }, 3200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center transition-opacity duration-700 ${isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      
      {/* Background Ambient Film Effects */}
      <div className="film-grain" />
      <div className="dust-particles" />
      <div className="vignette-overlay" />

      {/* Projector Light Beam Glow */}
      <div className={`absolute top-0 w-96 h-[80vh] bg-gradient-to-b from-[#C1121F]/20 via-[#C1121F]/5 to-transparent blur-3xl transition-opacity duration-1000 ${step >= 3 ? 'opacity-100' : 'opacity-0'}`} />

      {/* Central Sequence Stage */}
      <div className="relative text-center px-4 max-w-lg space-y-6">
        
        {/* Step 1 & 2: NRCM-FMC Logo & Shutter */}
        <div className={`transition-all duration-700 transform ${step === 1 ? 'scale-100 opacity-100' : step === 2 ? 'scale-90 opacity-90' : 'scale-95 opacity-40'}`}>
          <div className="w-20 h-20 mx-auto rounded-3xl bg-[#C1121F]/10 border border-[#C1121F]/40 flex items-center justify-center text-[#C1121F] shadow-[0_0_40px_rgba(193,18,31,0.4)] relative overflow-hidden">
            {step === 2 && <div className="absolute inset-0 bg-[#C1121F]/40 shutter-anim" />}
            <Film className="w-10 h-10 animate-pulse" />
          </div>
          <div className="mt-4 font-mono font-black text-xl tracking-widest text-white uppercase">
            NRCM <span className="text-[#C1121F]">FMC</span>
          </div>
        </div>

        {/* Step 3: Projector Beam Icon */}
        {step >= 3 && (
          <div className="flex items-center justify-center space-x-2 text-xs font-mono text-[#B7B7B7] tracking-widest uppercase animate-fade-in">
            <Camera className="w-4 h-4 text-[#C1121F]" />
            <span>STUDIO DIGITAL PREMIERE</span>
            <Sparkles className="w-3 h-3 text-amber-400" />
          </div>
        )}

        {/* Step 4: Stories Begin Here */}
        {step >= 4 && (
          <div className="space-y-2 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl font-black font-mono uppercase tracking-tight text-white">
              STORIES <span className="text-[#C1121F] italic">BEGIN HERE.</span>
            </h1>
            <p className="text-xs font-mono text-[#B7B7B7] tracking-wider">
              The Official Home of NRCM Filmmaking Club
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
