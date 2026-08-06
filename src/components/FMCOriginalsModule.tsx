import React, { useState } from 'react';
import type { FilmOriginal } from '../types';
import { Play, Award, Users, Clapperboard, ChevronRight } from 'lucide-react';
import { getProductionStatusConfig } from '../utils/productionStatus';

interface FMCOriginalsModuleProps {
  originals: FilmOriginal[];
  onOpenTrailer: (trailerUrl: string) => void;
}


export const FMCOriginalsModule: React.FC<FMCOriginalsModuleProps> = ({
  originals,
  onOpenTrailer
}) => {
  const [selectedFilm, setSelectedFilm] = useState<FilmOriginal | null>(null);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Module Title Header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
          STUDIO PRODUCTIONS
        </span>
        <h1 className="text-4xl sm:text-6xl font-black uppercase font-mono tracking-tight text-white mt-4">
          FMC <span className="text-gradient-crimson italic">Originals</span>
        </h1>
        <p className="text-sm sm:text-base text-[#B7B7B7] max-w-2xl mx-auto mt-3 font-light">
          Short films, psychological thrillers, and cinematic experiments written, shot, edited, and scored entirely by NRCM student creators.
        </p>
      </div>

      {/* Hero Featured Original Film Spotlight */}
      {originals.length > 0 && (
        <div className="relative rounded-3xl overflow-hidden border border-white/10 mb-16 bg-[#111111] group">
          <div className="relative aspect-[21/9] w-full hidden md:block">
            <img 
              src={originals[0].bannerUrl} 
              alt={originals[0].title} 
              className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent" />
          </div>

          <div className="relative md:absolute inset-0 p-6 md:p-12 flex flex-col justify-end max-w-3xl space-y-4">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold tracking-widest uppercase">
                FEATURED ORIGINAL
              </span>
              <span className="text-xs text-[#B7B7B7] font-mono">
                {originals[0].releaseYear} • {originals[0].duration} • {originals[0].genre}
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-black uppercase font-mono tracking-tight text-white">
              {originals[0].title}
            </h2>

            <p className="text-sm text-[#B7B7B7] line-clamp-3 font-light leading-relaxed">
              {originals[0].synopsis}
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <button
                onClick={() => onOpenTrailer(originals[0].trailerUrl)}
                className="px-6 py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(193,18,31,0.5)] hover:bg-[#a00e19] transition-all flex items-center space-x-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Watch Short Film</span>
              </button>

              <button
                onClick={() => setSelectedFilm(originals[0])}
                className="px-6 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/20 transition-all flex items-center space-x-2"
              >
                <Clapperboard className="w-4 h-4 text-[#C1121F]" />
                <span>Cast, Crew & BTS</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Originals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {originals.map((film) => {
          const statusCfg = getProductionStatusConfig(film.productionStatus);
          return (
            <div 
              key={film.id}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 glass-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden group cursor-pointer" onClick={() => setSelectedFilm(film)}>
                  <img src={film.bannerUrl || film.posterUrl || '/my_poster.jpg'} alt={film.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Status Badge Top Left */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${statusCfg.badgeBg} ${statusCfg.badgeText} border ${statusCfg.borderClass} backdrop-blur-md`}>
                      {statusCfg.icon} {statusCfg.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <span className="px-2.5 py-0.5 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-[#B7B7B7]">
                      {film.duration || '20 mins'}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#C1121F] uppercase">
                      Dir. {film.director ? film.director.split(' ')[0] : 'NRCM'}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">

                  <div className="text-[10px] font-mono text-[#B7B7B7] uppercase tracking-wider">
                    {film.genre || 'Short Film'} • {film.releaseYear || 2026}
                  </div>



                  <h3 className="text-xl font-bold uppercase font-mono text-white leading-snug">
                    {film.title}
                  </h3>
                  <p className="text-xs text-[#B7B7B7] line-clamp-3 font-light leading-relaxed">
                    {film.synopsis}
                  </p>

                  {/* Awards Badge snippet */}
                  {film.awards && film.awards.length > 0 && (
                    <div className="pt-2 flex items-center space-x-1.5 text-amber-400 text-[11px] font-mono">
                      <Award className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{film.awards[0]}</span>
                    </div>
                  )}
                </div>

              </div>

              <div className="p-6 pt-0 flex items-center space-x-3">
                <button
                  onClick={() => onOpenTrailer(film.trailerUrl)}
                  className="w-1/2 py-3 rounded-xl bg-[#C1121F] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#a00e19] transition-all flex items-center justify-center space-x-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>{statusCfg.ctaText}</span>
                </button>
                <button
                  onClick={() => setSelectedFilm(film)}
                  className="w-1/2 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/10 transition-all flex items-center justify-center space-x-1"
                >
                  <span>Specs & Credits</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C1121F]" />
                </button>
              </div>

            </div>
          );
        })}
      </div>


      {/* FILM DETAILS & CREDITS MODAL */}
      {selectedFilm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setSelectedFilm(null)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            
            <button 
              onClick={() => setSelectedFilm(null)}
              className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-[#B7B7B7] hover:text-white text-xs font-mono font-bold flex items-center space-x-1.5 z-10 transition-all hover:bg-white/20"
            >
              <span>← Back to Catalogue</span>
            </button>

            {/* Modal Banner */}
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10">
              <img src={selectedFilm.bannerUrl} alt={selectedFilm.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4">
                <span className="px-2.5 py-1 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase tracking-widest">
                  {selectedFilm.genre}
                </span>
                <h3 className="text-2xl sm:text-4xl font-black font-mono uppercase text-white mt-1">
                  {selectedFilm.title}
                </h3>
              </div>
            </div>

            {/* Synopsis & Director */}
            <div className="space-y-4 mb-8">


              <div className="text-xs font-mono text-[#C1121F]">
                Directed by <span className="text-white font-bold">{selectedFilm.director}</span> • {selectedFilm.duration}
              </div>
              <p className="text-sm text-[#B7B7B7] font-light leading-relaxed">
                {selectedFilm.synopsis}
              </p>
              {selectedFilm.productionNotes && (
                <div className="p-4 bg-black/40 rounded-xl border border-white/5 text-xs text-white/80 font-mono">
                  <span className="text-[#C1121F] font-bold block mb-1">PRODUCTION NOTES:</span>
                  {selectedFilm.productionNotes}
                </div>
              )}
            </div>

            {/* Awards Ribbon */}
            {selectedFilm.awards && selectedFilm.awards.length > 0 && (
              <div className="mb-8">
                <h4 className="text-xs font-mono font-bold text-[#B7B7B7] uppercase tracking-widest mb-3 flex items-center space-x-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Accolades & Festival Awards</span>
                </h4>
                <div className="space-y-2">
                  {selectedFilm.awards.map((award, idx) => (
                    <div key={idx} className="p-3 bg-amber-400/10 border border-amber-400/20 rounded-xl text-amber-300 text-xs font-mono">
                      {award}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cast & Crew Roster Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="text-xs font-mono font-bold text-[#B7B7B7] uppercase tracking-widest mb-3 flex items-center space-x-2">
                  <Users className="w-4 h-4 text-[#C1121F]" />
                  <span>Cast</span>
                </h4>
                <div className="space-y-2">
                  {(selectedFilm.cast || []).map((c, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-2 bg-[#181818] rounded-xl border border-white/5">
                      {c.imageUrl && (
                        <img src={c.imageUrl} alt={c.name} className="w-10 h-10 rounded-lg object-cover" />
                      )}
                      <div>
                        <div className="text-xs font-bold text-white">{c.name}</div>
                        <div className="text-[10px] text-[#B7B7B7] font-mono">{c.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold text-[#B7B7B7] uppercase tracking-widest mb-3 flex items-center space-x-2">
                  <Clapperboard className="w-4 h-4 text-[#C1121F]" />
                  <span>Crew & Technical Team</span>
                </h4>
                <div className="space-y-2">
                  {(selectedFilm.crew || []).map((cr, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2.5 bg-[#181818] rounded-xl border border-white/5 text-xs">
                      <span className="font-semibold text-white">{cr.name}</span>
                      <span className="font-mono text-[10px] text-[#C1121F] uppercase font-bold">{cr.job}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* BTS Photo Strip */}
            {selectedFilm.behindTheScenes && selectedFilm.behindTheScenes.length > 0 && (
              <div className="mb-8">
                <h4 className="text-xs font-mono font-bold text-[#B7B7B7] uppercase tracking-widest mb-3">
                  Behind the Scenes
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {selectedFilm.behindTheScenes.map((bts, idx) => (
                    <img key={idx} src={bts} alt="BTS" className="rounded-xl border border-white/10 aspect-video object-cover" />
                  ))}
                </div>
              </div>
            )}


            {/* Bottom Action Footer with Back Option */}
            <div className="flex items-center space-x-4 pt-6 border-t border-white/10">
              <button
                onClick={() => setSelectedFilm(null)}
                className="w-1/2 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white font-mono font-bold text-xs uppercase tracking-wider hover:bg-white/20 transition-all flex items-center justify-center space-x-2"
              >
                <span>← Back to FMC Originals List</span>
              </button>
              <button
                onClick={() => {
                  setSelectedFilm(null);
                  onOpenTrailer(selectedFilm.trailerUrl);
                }}
                className="w-1/2 py-3.5 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(193,18,31,0.5)] hover:bg-[#a00e19] transition-all flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Play Short Film</span>
              </button>
            </div>

          </div>
        </div>
      )}


    </div>
  );
};
