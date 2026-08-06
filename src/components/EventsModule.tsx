import React, { useState } from 'react';
import type { FMCEvent, EventCategory } from '../types';
import { Calendar, Clock, MapPin, CheckCircle2, ChevronRight, Sparkles, X } from 'lucide-react';

interface EventsModuleProps {
  events: FMCEvent[];
  onRegisterEvent: (eventId: string) => void;
  registeredEventIds: string[];
}

export const EventsModule: React.FC<EventsModuleProps> = ({
  events,
  onRegisterEvent,
  registeredEventIds
}) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'All'>('All');
  const [activeEvent, setActiveEvent] = useState<FMCEvent | null>(null);

  const categories: (EventCategory | 'All')[] = [
    'All',
    'Workshops',
    'Competitions',
    'Film Festivals',
    'Orientation',
    'Guest Sessions'
  ];

  const filteredEvents = events.filter(e => {
    if (selectedCategory === 'All') return true;
    return e.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title Header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
          STUDENT ENGAGEMENT
        </span>
        <h1 className="text-4xl sm:text-6xl font-black uppercase font-mono tracking-tight text-white mt-4">
          FMC <span className="text-gradient-crimson italic">Events & Labs</span>
        </h1>
        <p className="text-sm sm:text-base text-[#B7B7B7] max-w-2xl mx-auto mt-3 font-light">
          Masterclasses, 24-hour film challenges, color grading labs, and guest speaker keynotes designed to train future filmmakers.
        </p>

        {/* Category Filters */}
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

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEvents.map((event) => {
          const isRegistered = registeredEventIds.includes(event.id);

          return (
            <div 
              key={event.id}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 glass-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video">
                  <img src={event.heroBanner} alt={event.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase">
                    {event.category}
                  </div>
                  {event.price && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-white/10 text-emerald-400 text-[10px] font-mono font-bold">
                      {event.price}
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold uppercase font-mono text-white leading-snug">
                    {event.title}
                  </h3>

                  <p className="text-xs text-[#B7B7B7] line-clamp-3 font-light leading-relaxed">
                    {event.description}
                  </p>

                  <div className="text-xs text-white/70 space-y-1.5 font-mono bg-black/40 p-3 rounded-xl border border-white/5">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5 text-[#C1121F]" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3.5 h-3.5 text-[#C1121F]" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#C1121F]" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>

                  {/* Registered count bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-[#B7B7B7]">
                      <span>Slots Filled</span>
                      <span className="text-white font-bold">{event.registeredCount} / {event.maxSlots}</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#C1121F] rounded-full"
                        style={{ width: `${(event.registeredCount / event.maxSlots) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex space-x-3">
                <button
                  disabled={isRegistered || !event.registrationOpen}
                  onClick={() => onRegisterEvent(event.id)}
                  className={`w-1/2 py-3 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 ${
                    isRegistered
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-default'
                      : !event.registrationOpen
                      ? 'bg-white/5 text-white/40 cursor-not-allowed'
                      : 'bg-[#C1121F] text-white hover:bg-[#a00e19]'
                  }`}
                >
                  {isRegistered ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{isRegistered ? 'Enrolled' : 'Register'}</span>
                </button>

                <button
                  onClick={() => setActiveEvent(event)}
                  className="w-1/2 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs font-mono uppercase tracking-wider hover:bg-white/10 transition-all flex items-center justify-center space-x-1"
                >
                  <span>Schedule</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C1121F]" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* SCHEDULE & EVENT DETAILS MODAL */}
      {activeEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative text-white shadow-2xl">
            
            <button 
              onClick={() => setActiveEvent(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#181818] border border-white/10 text-[#B7B7B7] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-mono text-[#C1121F] uppercase font-bold tracking-widest">
              {activeEvent.category} • TIMELINE SCHEDULE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-mono uppercase text-white mt-1 mb-4">
              {activeEvent.title}
            </h3>

            {/* Schedule Items Timeline */}
            {activeEvent.schedule.length > 0 && (
              <div className="mb-6 space-y-3">
                <h4 className="text-xs font-mono font-bold text-[#B7B7B7] uppercase tracking-widest">
                  Event Itinerary
                </h4>
                <div className="space-y-3 border-l-2 border-[#C1121F]/40 pl-4 py-1">
                  {activeEvent.schedule.map((item, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#C1121F]" />
                      <div className="text-xs font-mono text-[#C1121F] font-bold">{item.time}</div>
                      <div className="text-sm font-bold text-white">{item.title}</div>
                      <div className="text-xs text-[#B7B7B7] font-light mt-0.5">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {activeEvent.highlights.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-mono font-bold text-[#B7B7B7] uppercase tracking-widest mb-2">
                  Event Highlights & Takeaways
                </h4>
                <ul className="space-y-1.5 text-xs text-white/80 font-mono">
                  {activeEvent.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="text-[#C1121F] font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              disabled={registeredEventIds.includes(activeEvent.id)}
              onClick={() => {
                onRegisterEvent(activeEvent.id);
                setActiveEvent(null);
              }}
              className="w-full py-3.5 rounded-xl bg-[#C1121F] text-white font-bold text-xs font-mono uppercase tracking-widest hover:bg-[#a00e19] transition-all"
            >
              {registeredEventIds.includes(activeEvent.id) ? 'Enrolled in Event' : 'Confirm Registration'}
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
