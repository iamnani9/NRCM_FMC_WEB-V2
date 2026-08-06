import React, { useState } from 'react';
import type { TeamMember } from '../types';


interface TeamModuleProps {
  team: TeamMember[];
}

export const TeamModule: React.FC<TeamModuleProps> = ({ team }) => {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);


  const departments = ['All', 'Executive Board', 'Direction', 'Cinematography', 'Post Production', 'Screenwriting', 'Event Management'];

  const filteredTeam = team.filter(m => {
    if (selectedDept === 'All') return true;
    return m.department === selectedDept;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
          STUDIO LEADERSHIP & CREW
        </span>
        <h1 className="text-4xl sm:text-6xl font-black uppercase font-mono tracking-tight text-white mt-4">
          Meet The <span className="text-gradient-crimson italic">Team</span>
        </h1>
        <p className="text-sm sm:text-base text-[#B7B7B7] max-w-2xl mx-auto mt-3 font-light">
          The student directors, cinematographers, sound engineers, colorists, and event heads behind NRCM Filmmaking Club.
        </p>

        {/* Department Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                selectedDept === dept
                  ? 'bg-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.5)] font-bold'
                  : 'bg-[#181818] text-[#B7B7B7] hover:text-white border border-white/5'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTeam.map((member) => (
          <div 
            key={member.id}
            className="fmc-id-card rounded-3xl overflow-hidden cursor-pointer group flex flex-col justify-between"
            onClick={() => setSelectedMember(member)}
          >
            <div>
              {/* Card Header Tag */}
              <div className="p-4 pb-0 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#C1121F] animate-pulse" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B7B7B7]">
                    NRCM-FMC PASS #{member.id.toUpperCase()}
                  </span>
                </div>
                <span className="text-[9px] font-mono text-[#C1121F] px-2 py-0.5 rounded bg-[#C1121F]/10 border border-[#C1121F]/30 uppercase font-bold">
                  {member.department}
                </span>
              </div>

              {/* Portrait Image */}
              <div className="relative aspect-[4/5] overflow-hidden m-4 rounded-2xl border border-white/10">
                <img 
                  src={member.portraitUrl} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-2xl font-black uppercase font-mono text-white">
                    {member.name}
                  </h3>
                  <div className="text-xs font-mono text-[#C1121F] font-bold">
                    {member.role}
                  </div>
                </div>
              </div>

              <div className="px-5 space-y-3">
                <p className="text-xs text-[#B7B7B7] font-light line-clamp-2 leading-relaxed">
                  {member.bio}
                </p>

                {/* Key Projects */}
                {member.projects.length > 0 && (
                  <div className="text-[11px] font-mono bg-black/50 p-2.5 rounded-xl border border-white/5 flex items-center space-x-2 truncate">
                    <span className="text-[#C1121F] font-bold">CREDITS:</span>
                    <span className="text-white truncate">{member.projects.join(' • ')}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-5 pt-3 flex items-center justify-between border-t border-white/10 mt-3">
              <span className="text-[10px] font-mono text-[#B7B7B7]">
                MEMBER SINCE {member.memberSince}
              </span>
              <span className="text-[10px] font-mono text-[#C1121F] font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                VIEW ID PROFILE →
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* FULLSCREEN TEAM MEMBER PROFILE MODAL */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setSelectedMember(null)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative text-white shadow-2xl space-y-6" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#B7B7B7] text-xs font-mono font-bold"
            >
              ✕ Close Profile
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
              <img src={selectedMember.portraitUrl} alt={selectedMember.name} className="w-32 h-40 object-cover rounded-2xl border border-white/15" />
              <div className="space-y-2 text-center sm:text-left">
                <span className="px-3 py-1 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase tracking-widest">
                  {selectedMember.department}
                </span>
                <h3 className="text-3xl font-black uppercase font-mono text-white mt-1">
                  {selectedMember.name}
                </h3>
                <div className="text-sm font-mono text-[#C1121F] font-bold">
                  {selectedMember.role}
                </div>
                <p className="text-xs text-[#B7B7B7] font-mono">
                  NRCM FMC Member Since {selectedMember.memberSince}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <div>
                <h4 className="text-xs font-mono font-bold text-[#C1121F] uppercase mb-1">BIOGRAPHY & BACKGROUND</h4>
                <p className="text-xs text-[#B7B7B7] font-light leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold text-[#C1121F] uppercase mb-1">KEY FILM CREDITS & PRODUCTIONS</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMember.projects.map((proj, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-black/60 border border-white/10 text-xs font-mono text-white">
                      🎬 {proj}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}


    </div>
  );
};
