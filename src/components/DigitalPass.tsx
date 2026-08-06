import React, { useRef } from 'react';
import type { DigitalPassData } from '../types';
import { QRCodeSVG } from 'qrcode.react';
import { Download, CheckCircle2, Calendar, Clock } from 'lucide-react';

import html2canvas from 'html2canvas';

interface DigitalPassProps {
  pass: DigitalPassData;
  onClose?: () => void;
}

export const DigitalPass: React.FC<DigitalPassProps> = ({ pass, onClose }) => {
  const passRef = useRef<HTMLDivElement>(null);

  const handleDownloadImage = async () => {
    if (!passRef.current) return;
    try {
      const canvas = await html2canvas(passRef.current, {
        backgroundColor: '#050505',
        scale: 2, // High resolution export
        useCORS: true
      });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `NRCM-FMC-PASS-${pass.bookingId}.png`;
      link.click();
    } catch (err) {
      console.error('Failed to download pass image', err);
    }
  };

  const qrPayload = JSON.stringify({
    bookingId: pass.bookingId,
    studentName: pass.studentName,
    rollNumber: pass.rollNumber,
    movie: pass.movieTitle,
    passes: pass.passesCount,
    checkedIn: pass.checkedIn
  });

  return (
    <div className="flex flex-col items-center justify-center p-4">
      
      {/* Pass Card Wrapper */}
      <div 
        ref={passRef}
        className="w-full max-w-md apple-pass rounded-3xl overflow-hidden p-6 text-white relative border border-white/15"
      >
        {/* Anamorphic Header Beam */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C1121F] to-transparent" />

        {/* Card Top Branding */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-full bg-black border border-white/20 p-0.5 flex items-center justify-center overflow-hidden">
              <img src="/logo.png" alt="NRCM FMC Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-widest text-white uppercase font-mono">NRCM-FMC</div>
              <div className="text-[9px] text-[#B7B7B7] uppercase tracking-wider">Official Premiere Pass</div>
            </div>
          </div>
          <div className="px-2.5 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30 text-[#C1121F] text-[10px] font-mono font-bold tracking-widest uppercase">
            VIP PASS #{pass.bookingId}
          </div>
        </div>


        {/* Movie Title & Poster Snippet */}
        <div className="flex space-x-4 mb-6">
          <img 
            src={pass.posterUrl} 
            alt={pass.movieTitle}
            className="w-20 h-28 object-cover rounded-xl border border-white/15 shadow-lg" 
          />
          <div className="flex flex-col justify-between flex-1">
            <div>
              <span className="text-[10px] font-mono text-[#C1121F] uppercase font-bold tracking-widest">
                EXCLUSIVE SCREENING
              </span>
              <h3 className="text-lg font-black uppercase text-white tracking-wide line-clamp-2 leading-tight mt-0.5">
                {pass.movieTitle}
              </h3>
            </div>
            <div className="space-y-1 text-xs text-[#B7B7B7]">
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#C1121F]" />
                <span className="text-white font-medium">{pass.date}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C1121F]" />
                <span className="text-white font-medium">{pass.time}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Venue & Seating Grid */}
        <div className="bg-black/50 rounded-2xl p-4 border border-white/10 mb-6 grid grid-cols-2 gap-3 text-xs">
          <div>
            <div className="text-[10px] uppercase font-mono text-[#B7B7B7]">VENUE</div>
            <div className="font-semibold text-white truncate mt-0.5">{pass.venue.split('(')[0]}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-[#B7B7B7]">SEAT TYPE</div>
            <div className="font-bold text-[#C1121F] mt-0.5">OPEN SEATING</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-[#B7B7B7]">PASS QUANTITY</div>
            <div className="font-bold text-white mt-0.5">{pass.passesCount} Pass(es)</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-[#B7B7B7]">STATUS</div>
            <div className="font-bold text-emerald-400 flex items-center space-x-1 mt-0.5">
              <CheckCircle2 className="w-3 h-3" />
              <span>{pass.checkedIn ? 'CHECKED IN' : 'VERIFIED'}</span>
            </div>
          </div>
        </div>

        {/* Student Information */}
        <div className="border-t border-b border-white/10 py-4 mb-6 grid grid-cols-2 gap-2 text-xs">
          <div>
            <div className="text-[10px] text-[#B7B7B7] uppercase font-mono">STUDENT NAME</div>
            <div className="font-bold text-white uppercase mt-0.5">{pass.studentName}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#B7B7B7] uppercase font-mono">ROLL NUMBER</div>
            <div className="font-mono font-bold text-white mt-0.5">{pass.rollNumber}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#B7B7B7] uppercase font-mono">BRANCH & YEAR</div>
            <div className="text-white mt-0.5">{pass.branch} • {pass.year}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#B7B7B7] uppercase font-mono">CONTACT</div>
            <div className="text-white truncate mt-0.5">{pass.mobileNumber}</div>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="flex flex-col items-center justify-center bg-white p-4 rounded-2xl border border-white/20 text-black shadow-inner">
          <QRCodeSVG 
            value={qrPayload} 
            size={160} 
            level="H" 
            includeMargin={false} 
          />
          <div className="mt-2 text-[10px] font-mono tracking-wider font-bold text-slate-800 uppercase">
            SCAN AT DOOR FOR INGRESS ENTRY
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-4 text-center">
          <span className="text-[9px] text-[#B7B7B7] font-mono uppercase tracking-widest">
            NRCM FILMMAKING CLUB • ALL RIGHTS RESERVED
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex items-center space-x-3">
        <button
          onClick={handleDownloadImage}
          className="px-5 py-2.5 rounded-xl bg-[#C1121F] text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(193,18,31,0.4)] hover:bg-[#a00e19] transition-all flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Download Pass PNG</span>
        </button>

        {onClose && (
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-white text-xs font-semibold hover:bg-white/10 transition-all"
          >
            Close
          </button>
        )}
      </div>

    </div>
  );
};
