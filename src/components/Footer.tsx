import React from 'react';
import type { ViewMode } from '../types';
import { Heart } from 'lucide-react';



interface FooterProps {
  onNavigate: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {

  return (
    <footer className="bg-[#050505] border-t border-white/10 text-[#B7B7B7] pt-16 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Soft Glow Beam */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#C1121F]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-12 h-12 rounded-full bg-black border border-white/20 p-0.5 flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(193,18,31,0.3)]">
                <img src="/logo.png" alt="NRCM Filmmaking Club Official Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1.5">
                  <span className="font-extrabold tracking-wider text-xl text-white font-mono">NRCM</span>
                  <span className="text-[#C1121F] font-bold text-xs px-1.5 py-0.5 rounded bg-[#C1121F]/10 border border-[#C1121F]/30 uppercase">FMC</span>
                </div>
                <span className="text-[10px] text-[#B7B7B7] tracking-widest uppercase font-medium">Filmmaking Club</span>
              </div>
            </div>


            <p className="text-xs text-[#B7B7B7] font-light leading-relaxed max-w-sm">
              The official digital platform of NRCM Filmmaking Club (NRCM-FMC). Empowering student storytellers, directors, cinematographers, and cinephiles through 4K screenings, original film productions, and masterclass workshops.
            </p>

            <blockquote className="border-l-2 border-[#C1121F] pl-3 py-1 italic text-xs text-white/90 font-mono">
              "Every Frame Has A Story. Every Story Deserves A Screen."
            </blockquote>

            <div className="text-xs font-mono text-[#B7B7B7] space-y-1.5 pt-1">
              <div>📍 <span className="text-white font-semibold">Narsimha Reddy Engineering College</span> • Mysammaguda, Hyderabad</div>
              <div>✉️ <a href="mailto:nrcmfmc@gmail.com" className="text-white hover:text-[#C1121F] transition-colors">nrcmfmc@gmail.com</a> • 📞 <a href="tel:+918919786462" className="text-white hover:text-[#C1121F] transition-colors">+91 8919786462</a></div>
            </div>

            {/* Social Buttons */}
            <div className="flex items-center space-x-3 pt-2 text-xs font-mono">
              <a href="https://instagram.com/nrmc.fmc" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#C1121F] text-white hover:text-[#C1121F] flex items-center space-x-1.5 transition-all">
                <svg className="w-3.5 h-3.5 fill-current text-[#C1121F]" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                <span>@nrmc.fmc</span>
              </a>
              <a href="https://youtube.com/@NRCMFilmMakingClub" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#C1121F] text-white hover:text-[#C1121F] flex items-center space-x-1.5 transition-all">
                <svg className="w-3.5 h-3.5 fill-current text-[#C1121F]" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                <span>NRCMFilmMakingClub</span>
              </a>
            </div>

          </div>


          {/* Architecture Quick Links */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-mono">
            <div>
              <div className="text-[#C1121F] font-bold uppercase tracking-wider mb-3">Ecosystem</div>
              <ul className="space-y-2">
                <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => onNavigate('screenings')} className="hover:text-white transition-colors">Screenings</button></li>
                <li><button onClick={() => onNavigate('originals')} className="hover:text-white transition-colors">FMC Originals</button></li>
                <li><button onClick={() => onNavigate('events')} className="hover:text-white transition-colors">Events & Labs</button></li>
                <li><button onClick={() => onNavigate('gallery')} className="hover:text-white transition-colors">Stills Gallery</button></li>
              </ul>
            </div>
            <div>
              <div className="text-[#C1121F] font-bold uppercase tracking-wider mb-3">Studio</div>
              <ul className="space-y-2">
                <li><button onClick={() => onNavigate('team')} className="hover:text-white transition-colors">Meet Team</button></li>
                <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About FMC</button></li>
                <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contact Us</button></li>
                <li><button onClick={() => onNavigate('student-portal')} className="hover:text-white transition-colors">Student Portal</button></li>
              </ul>
            </div>
            <div>
              <div className="text-[#C1121F] font-bold uppercase tracking-wider mb-3">Portals</div>
              <ul className="space-y-2">
                <li><button onClick={() => onNavigate('admin')} className="hover:text-white transition-colors">Admin CMS</button></li>
                <li><button onClick={() => onNavigate('student-portal')} className="hover:text-white transition-colors">My Passes</button></li>
              </ul>
            </div>
          </div>


        </div>

        {/* Footer Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#B7B7B7] space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} NRCM Filmmaking Club (NRCM-FMC). All Rights Reserved.
          </div>
          <div className="flex items-center space-x-1">
            <span>Engineered for Cinema Purists with</span>
            <Heart className="w-3.5 h-3.5 text-[#C1121F] fill-[#C1121F]" />
            <span>by NRCM Student Developers</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
