import React from 'react';
import { X } from 'lucide-react';


interface TrailerModalProps {
  trailerUrl: string | null;
  onClose: () => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ trailerUrl, onClose }) => {
  if (!trailerUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
      <div className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-black">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/70 border border-white/10 text-white hover:text-[#C1121F] transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <iframe
          src={trailerUrl.includes('youtube') ? trailerUrl + '?autoplay=1' : trailerUrl}
          title="FMC Cinema Trailer"
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};
