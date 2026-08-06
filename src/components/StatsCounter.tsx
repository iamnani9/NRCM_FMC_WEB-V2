import React, { useEffect, useState, useRef } from 'react';
import { Users, Film, Calendar, Eye } from 'lucide-react';


interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

const StatCounterItem: React.FC<StatItemProps> = ({ icon, value, suffix = '', label, sublabel }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = Math.ceil(value / (duration / 30));
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 30);
        }
      },
      { threshold: 0.3 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={itemRef} className="glass-card rounded-2xl p-6 border border-white/10 text-center space-y-3 glass-card-hover relative overflow-hidden group">
      <div className="w-12 h-12 mx-auto rounded-xl bg-[#C1121F]/10 border border-[#C1121F]/30 flex items-center justify-center text-[#C1121F] group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <div className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight">
          {count}{suffix}
        </div>
        <div className="text-xs font-mono font-bold uppercase text-white mt-1">
          {label}
        </div>
        <div className="text-[10px] font-mono text-[#B7B7B7] mt-0.5">
          {sublabel}
        </div>
      </div>
    </div>
  );
};

export const StatsCounter: React.FC = () => {
  return (
    <div className="my-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
          STUDIO IMPACT & REACH
        </span>
        <h2 className="text-2xl sm:text-4xl font-black uppercase font-mono tracking-tight text-white mt-3">
          NRCM FMC BY THE <span className="text-gradient-crimson italic">NUMBERS</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <StatCounterItem
          icon={<Users className="w-6 h-6" />}
          value={20}
          suffix="+"
          label="Active Members"
          sublabel="Student Filmmakers & Crew"
        />
        <StatCounterItem
          icon={<Film className="w-6 h-6" />}
          value={2}
          suffix=""
          label="Original Films"
          sublabel="Produced & Released"
        />
        <StatCounterItem
          icon={<Calendar className="w-6 h-6" />}
          value={4}
          suffix=""
          label="Events"
          sublabel="Workshops & Screenings"
        />
        <StatCounterItem
          icon={<Eye className="w-6 h-6" />}
          value={5000}
          suffix="+"
          label="Reach in YT"
          sublabel="YouTube Audience"
        />
      </div>

    </div>
  );
};
