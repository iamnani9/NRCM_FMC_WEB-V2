import React, { useState } from 'react';
import type { GalleryItem } from '../types';
import { Maximize2, X } from 'lucide-react';


interface GalleryModuleProps {
  gallery: GalleryItem[];
}

export const GalleryModule: React.FC<GalleryModuleProps> = ({ gallery }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Screenings', 'Behind The Scenes', 'Workshops', 'On Set', 'Awards'];

  const filteredGallery = gallery.filter(item => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
          CINEMATIC STILLS ARCHIVE
        </span>
        <h1 className="text-4xl sm:text-6xl font-black uppercase font-mono tracking-tight text-white mt-4">
          FMC <span className="text-gradient-crimson italic">Gallery</span>
        </h1>
        <p className="text-sm sm:text-base text-[#B7B7B7] max-w-2xl mx-auto mt-3 font-light">
          High-resolution 4K production stills, camera rig setups, auditorium premieres, and behind-the-scenes photography.
        </p>

        {/* Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                selectedCategory === cat
                  ? 'bg-[#C1121F] text-white shadow-[0_0_15px_rgba(193,18,31,0.5)] font-bold'
                  : 'bg-[#181818] text-[#B7B7B7] hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry / Grid Gallery */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredGallery.map((item) => (
          <div 
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="break-inside-avoid relative rounded-2xl overflow-hidden border border-white/10 glass-card-hover group cursor-pointer bg-[#181818]"
          >
            <img 
              src={item.imageUrl} 
              alt={item.title} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-5 flex flex-col justify-end">
              <span className="px-2.5 py-0.5 rounded bg-[#C1121F] text-white text-[9px] font-mono uppercase font-bold w-max mb-1">
                {item.category}
              </span>
              <h3 className="text-base font-bold uppercase font-mono text-white">
                {item.title}
              </h3>
              <p className="text-xs text-[#B7B7B7] line-clamp-2 font-light mt-1">
                {item.caption}
              </p>
              <div className="mt-3 flex items-center justify-between text-[10px] text-white/70 font-mono pt-2 border-t border-white/10">
                <span>Photo: {item.photographer || 'NRCM-FMC'}</span>
                <span>{item.date}</span>
              </div>
            </div>

            {/* Hover Expand Icon */}
            <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-4 h-4 text-[#C1121F]" />
            </div>
          </div>
        ))}
      </div>

      {/* FULLSCREEN LIGHTBOX VIEWER */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8">
          <button 
            onClick={() => setActiveItem(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-[#181818] border border-white/10 text-white hover:text-[#C1121F] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full flex flex-col items-center">
            <div className="relative max-h-[75vh] w-full flex justify-center mb-6">
              <img 
                src={activeItem.imageUrl} 
                alt={activeItem.title} 
                className="max-h-[75vh] max-w-full object-contain rounded-2xl border border-white/15 shadow-2xl"
              />
            </div>

            <div className="w-full max-w-2xl text-center space-y-2 bg-[#111111] p-5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-center space-x-2">
                <span className="px-2.5 py-0.5 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase">
                  {activeItem.category}
                </span>
                <span className="text-xs text-[#B7B7B7] font-mono">• {activeItem.date}</span>
              </div>
              <h3 className="text-2xl font-bold uppercase font-mono text-white">{activeItem.title}</h3>
              <p className="text-xs text-[#B7B7B7] font-light leading-relaxed">{activeItem.caption}</p>
              {activeItem.photographer && (
                <div className="text-[10px] text-[#C1121F] font-mono uppercase font-bold pt-1">
                  PHOTOGRAPHY BY {activeItem.photographer}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
