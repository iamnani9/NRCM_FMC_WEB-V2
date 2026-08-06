import React, { useState } from 'react';
import type { ViewMode, StudentProfile } from '../types';
import { Film, Ticket, User, ShieldCheck, Menu, X, Clapperboard, Calendar, Image, Users, Info, Mail } from 'lucide-react';





interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  student: StudentProfile | null;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  student,
  onOpenBooking
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Film className="w-4 h-4" /> },
    { id: 'screenings', label: 'Screenings', icon: <Ticket className="w-4 h-4" /> },
    { id: 'originals', label: 'FMC Originals', icon: <Clapperboard className="w-4 h-4" /> },
    { id: 'events', label: 'Events', icon: <Calendar className="w-4 h-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <Image className="w-4 h-4" /> },
    { id: 'team', label: 'Team', icon: <Users className="w-4 h-4" /> },

    { id: 'about', label: 'About', icon: <Info className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-1' : 'bg-transparent py-2'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>

          
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="relative w-11 h-11 rounded-full bg-black border border-white/20 p-0.5 flex items-center justify-center overflow-hidden group-hover:border-[#C1121F] transition-all duration-300 shadow-[0_0_15px_rgba(193,18,31,0.25)]">
              <img 
                src="/logo.png" 
                alt="NRCM Filmmaking Club Official Logo" 
                className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform" 
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold tracking-wider text-lg text-white font-mono">NRCM</span>
                <span className="text-[#C1121F] font-bold text-xs px-1.5 py-0.5 rounded bg-[#C1121F]/10 border border-[#C1121F]/30 tracking-widest uppercase">FMC</span>
              </div>
              <span className="text-[10px] text-[#B7B7B7] tracking-widest uppercase font-medium">Filmmaking Club</span>
            </div>
          </div>


          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1 bg-black/40 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.5)] font-semibold'
                      : 'text-[#B7B7B7] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Quick Actions */}
          <div className="hidden lg:flex items-center space-x-3">


            <button
              onClick={() => onNavigate('student-portal')}
              className={`p-2.5 rounded-lg border transition-all flex items-center space-x-2 ${
                currentView === 'student-portal'
                  ? 'bg-white/10 border-[#C1121F] text-white'
                  : 'bg-[#181818] border-white/10 text-[#B7B7B7] hover:text-white hover:border-white/30'
              }`}
              title="Student Portal"
            >
              <User className="w-4 h-4 text-[#C1121F]" />
              {student && (
                <span className="text-xs font-medium hidden xl:inline text-white">
                  {student.name.split(' ')[0]}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('admin')}
              className={`p-2.5 rounded-lg border transition-all ${
                currentView === 'admin'
                  ? 'bg-[#C1121F]/20 border-[#C1121F] text-white'
                  : 'bg-[#181818] border-white/10 text-[#B7B7B7] hover:text-white hover:border-white/30'
              }`}
              title="Admin Dashboard"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenBooking}
              className="px-3 py-1.5 rounded-lg bg-[#C1121F] text-white text-xs font-semibold"
            >
              Pass
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#181818] border border-white/10 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-nav border-t border-white/10 px-4 pt-3 pb-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium flex items-center space-x-3 transition-colors ${
                currentView === item.id
                  ? 'bg-[#C1121F] text-white font-semibold'
                  : 'text-[#B7B7B7] hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
          <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onNavigate('student-portal');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-[#181818] border border-white/10 text-xs font-semibold text-white flex items-center justify-center space-x-2"
            >
              <User className="w-4 h-4 text-[#C1121F]" />
              <span>Student Portal</span>
            </button>
            <button
              onClick={() => {
                onNavigate('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-[#181818] border border-white/10 text-xs font-semibold text-white flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Admin CMS</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
