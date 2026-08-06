import React, { useState } from 'react';
import type { StudentProfile, DigitalPassData, FMCEvent } from '../types';
import { User, Ticket, Calendar, Bell, LogOut, QrCode } from 'lucide-react';
import { DigitalPass } from './DigitalPass';


interface StudentPortalProps {
  student: StudentProfile | null;
  onLogin: (profile: StudentProfile) => void;
  onLogout: () => void;
  allEvents: FMCEvent[];
}

export const StudentPortal: React.FC<StudentPortalProps> = ({
  student,
  onLogin,
  onLogout,
  allEvents
}) => {
  const [activeTab, setActiveTab] = useState<'passes' | 'workshops' | 'notifications' | 'profile'>('passes');
  const [selectedPassModal, setSelectedPassModal] = useState<DigitalPassData | null>(null);

  // Quick Login simulation form state if no student logged in
  const [loginForm, setLoginForm] = useState({
    name: 'Vikram Singh',
    rollNumber: '22C91A05H2',
    branch: 'CSE',
    year: '3rd Year',
    email: 'vikram.22cse@nrcm.ac.in',
    mobile: '+91 98765 43210'
  });

  const handleSimulateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: `std_${Date.now()}`,
      ...loginForm,
      passes: [],
      registeredEvents: []
    });
  };

  if (!student) {
    return (
      <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-md mx-auto flex items-center justify-center">
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 w-full text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#C1121F]/20 border border-[#C1121F]/40 flex items-center justify-center mx-auto mb-4">
            <User className="w-6 h-6 text-[#C1121F]" />
          </div>
          <h2 className="text-2xl font-black uppercase font-mono text-white">Student Portal Access</h2>
          <p className="text-xs text-[#B7B7B7] mt-1 mb-6">
            Log in with your student credentials to access active premiere passes and workshop registrations.
          </p>

          <form onSubmit={handleSimulateLogin} className="space-y-4 text-left">
            <div>
              <label className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1">Student Name</label>
              <input 
                type="text"
                required
                value={loginForm.name}
                onChange={(e) => setLoginForm({...loginForm, name: e.target.value})}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#C1121F] outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1">Roll Number</label>
              <input 
                type="text"
                required
                value={loginForm.rollNumber}
                onChange={(e) => setLoginForm({...loginForm, rollNumber: e.target.value})}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:border-[#C1121F] outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#a00e19] transition-all"
            >
              Sign In to Student Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  const registeredEventsList = allEvents.filter(e => student.registeredEvents.includes(e.id));

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Student Profile Top Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 mb-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C1121F] to-[#900C16] flex items-center justify-center text-white font-bold font-mono text-2xl shadow-[0_0_25px_rgba(193,18,31,0.5)]">
            {student.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-black uppercase font-mono text-white">{student.name}</h2>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold uppercase border border-emerald-500/30">
                VERIFIED STUDENT
              </span>
            </div>
            <div className="text-xs font-mono text-[#B7B7B7] mt-1 space-x-3">
              <span>ROLL: <strong className="text-white">{student.rollNumber}</strong></span>
              <span>•</span>
              <span>BRANCH: <strong className="text-white">{student.branch} ({student.year})</strong></span>
            </div>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="px-4 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-[#B7B7B7] hover:text-white hover:border-white/30 text-xs font-mono uppercase flex items-center space-x-2"
        >
          <LogOut className="w-4 h-4 text-[#C1121F]" />
          <span>Logout</span>
        </button>
      </div>

      {/* Portal Tabs */}
      <div className="flex items-center space-x-3 mb-8 border-b border-white/10 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('passes')}
          className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'passes'
              ? 'bg-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.5)]'
              : 'bg-[#181818] text-[#B7B7B7] hover:text-white'
          }`}
        >
          <Ticket className="w-4 h-4" />
          <span>My Passes ({student.passes.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('workshops')}
          className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'workshops'
              ? 'bg-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.5)]'
              : 'bg-[#181818] text-[#B7B7B7] hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Registered Events ({registeredEventsList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'notifications'
              ? 'bg-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.5)]'
              : 'bg-[#181818] text-[#B7B7B7] hover:text-white'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Notifications</span>
        </button>
      </div>

      {/* Tab Content: My Passes */}
      {activeTab === 'passes' && (
        <div>
          {student.passes.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-white/10 space-y-3">
              <Ticket className="w-12 h-12 text-[#B7B7B7] mx-auto" />
              <h3 className="text-xl font-bold font-mono uppercase text-white">No Active Premiere Passes</h3>
              <p className="text-xs text-[#B7B7B7] font-mono">
                Reserve your free VIP pass for upcoming campus 4K screenings now.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {student.passes.map((pass) => (
                <div key={pass.bookingId} className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
                  <div className="flex items-center space-x-3">
                    <img src={pass.posterUrl} alt={pass.movieTitle} className="w-14 h-20 object-cover rounded-lg border border-white/10" />
                    <div>
                      <span className="text-[9px] font-mono text-[#C1121F] font-bold uppercase">BOOKING #{pass.bookingId}</span>
                      <h4 className="text-base font-bold font-mono uppercase text-white line-clamp-1">{pass.movieTitle}</h4>
                      <div className="text-[11px] font-mono text-[#B7B7B7]">{pass.date}</div>
                    </div>
                  </div>

                  <div className="bg-black/40 p-3 rounded-xl border border-white/5 text-xs font-mono space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[#B7B7B7]">Pass Count:</span>
                      <span className="text-white font-bold">{pass.passesCount} Seats</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#B7B7B7]">Check-in Status:</span>
                      <span className={pass.checkedIn ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                        {pass.checkedIn ? 'Checked In' : 'Valid Entry'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedPassModal(pass)}
                    className="w-full py-2.5 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#a00e19] transition-all flex items-center justify-center space-x-2"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>View Apple Wallet Pass</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Registered Events */}
      {activeTab === 'workshops' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {registeredEventsList.map((event) => (
            <div key={event.id} className="glass-card rounded-2xl p-5 border border-white/10 flex items-center space-x-4">
              <img src={event.heroBanner} alt={event.title} className="w-24 h-24 object-cover rounded-xl border border-white/10" />
              <div className="space-y-1">
                <span className="px-2 py-0.5 rounded bg-[#C1121F] text-white text-[9px] font-mono font-bold uppercase">
                  {event.category}
                </span>
                <h4 className="text-base font-bold font-mono uppercase text-white">{event.title}</h4>
                <div className="text-xs text-[#B7B7B7] font-mono">{event.date} • {event.time}</div>
                <div className="text-emerald-400 text-xs font-mono font-bold">✓ Seat Confirmed</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content: Notifications */}
      {activeTab === 'notifications' && (
        <div className="space-y-3">
          <div className="p-4 bg-[#181818] border border-white/10 rounded-2xl text-xs font-mono text-white flex items-start space-x-3">
            <Bell className="w-5 h-5 text-[#C1121F] flex-shrink-0" />
            <div>
              <div className="font-bold">BUSINESSMAN 4K Premiere Gate Opens at 04:00 PM</div>
              <div className="text-[#B7B7B7] mt-0.5">Keep your digital QR pass ready on your phone for rapid entrance scanning.</div>
            </div>
          </div>
        </div>
      )}

      {/* DIGITAL PASS VIEW MODAL */}
      {selectedPassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative">
            <DigitalPass pass={selectedPassModal} onClose={() => setSelectedPassModal(null)} />
          </div>
        </div>
      )}

    </div>
  );
};
