import React from 'react';
import type { AboutDocumentaryData, ViewMode } from '../types';

interface AboutModuleProps {
  data?: AboutDocumentaryData;
  onNavigate?: (view: ViewMode) => void;
}

export const AboutModule: React.FC<AboutModuleProps> = ({ data, onNavigate }) => {
  // Fallback default documentary content if data is omitted
  const doc = data || {
    heroTagline: 'OFFICIAL STUDIO DOCUMENTARY',
    heroHeading: 'WHERE CREATIVITY MEETS CINEMATIC PURPOSE',
    heroSubtitle: 'The authentic documentary origin story of Narsimha Reddy Engineering College Filmmaking Club (NRCM-FMC).',

    chapters: [
      {
        chapterNumber: 'CHAPTER 01',
        heading: 'The Story Behind NRCM-FMC',
        paragraphs: [
          'Within the academic corridors of Narsimha Reddy Engineering College (NRCM), a small group of students realized something fundamental: while their technical coursework sharpened analytical logic and problem solving, their deepest creative fulfillment lay in visual storytelling, screenplay writing, and cinema.',
          'NRCM-FMC was not born from institutional mandates, corporate sponsorships, or external incentives. It emerged out of an organic, unyielding desire to build an authentic student filmmaking culture from scratch—a dedicated space where camera lenses, lighting setups, sound design, and narrative screenplays could be explored with serious discipline.',
          'Rather than focusing on superficial popularity or quick achievements, the emphasis was placed on purpose, genuine artistic collaboration, and creative freedom. The vision was simple yet radical: to provide an inclusive studio environment where every student cinephile could find their creative voice.',
          'What began as modest conversations between passionate students soon transformed into a structured collective, laying the foundation for a permanent filmmaking movement at NRCM that continues to empower aspiring storytellers.'
        ]
      },
      {
        chapterNumber: 'CHAPTER 02',
        heading: 'Vision Unites',
        subtitle: 'Where Every Story Began',
        paragraphs: [
          'Before the founders ever met or exchanged a single word, both were independently carrying the exact same dream. Walking through the same campus corridors and studying under different engineering departments, each felt a quiet urgency to establish a filmmaking community at NRCM.',
          'Mojesh, driven by natural initiative and a strong sense of purpose, had already begun taking active steps. He reached out to faculty advisors and college administration, pitching the concept of an official student filmmaking club and navigating the administrative groundwork.',
          'Nani, an introvert by nature, was pursuing the identical goal through a different lens. He spent his free hours writing scripts, analyzing film technique, and working independently on creative concepts without a formal team, wondering if he would ever find collaborators who shared his depth of passion.',
          'Though operating in isolation with contrasting personalities, their individual efforts were not competing desires—they were complementary halves of a shared ambition waiting to align.'
        ]
      },
      {
        chapterNumber: 'CHAPTER 03',
        heading: 'When Two Visions Met',
        paragraphs: [
          'The turning point occurred unexpectedly during the production of an independent student short film. While working on set, Nani crossed paths with senior student Snehira, who noticed his dedication to storytelling and visual direction.',
          'Recognizing that Nani’s creative passion matched Mojesh’s ongoing efforts to establish a club, Snehira introduced the two. What followed was an instant, deep creative alignment that bridged their separate efforts.',
          'Long late-night phone calls and endless WhatsApp exchanges quickly revealed that both students had envisioned virtually identical blueprints for NRCM-FMC. Mojesh brought organizational drive and administrative leadership, while Nani brought creative direction and narrative focus.',
          'Realizing that working independently would only limit their potential, they chose to combine their strengths. Two separate paths converged into one united movement.'
        ]
      },
      {
        chapterNumber: 'CHAPTER 04',
        heading: 'Why NRCM-FMC?',
        paragraphs: [
          'The founders recognized a crucial gap within the student ecosystem: while the college possessed abundant talent across acting, writing, editing, cinematography, and photography, there was no centralized platform to bring these diverse creative disciplines together.',
          'Rather than waiting for external opportunities or post-graduation doors to open, NRCM-FMC was created to build those opportunities directly on campus—enabling students to collaborate on real production sets, critique screenplays, and learn by doing.',
          'The goal was to foster an environment where introverted writers, passionate actors, and technical camera operators could find one another, share ideas without judgment, and turn abstract concepts into completed visual films.'
        ]
      },
      {
        chapterNumber: 'CHAPTER 05',
        heading: 'The First Test',
        paragraphs: [
          'When Mojesh and Nani formally presented their proposal for the filmmaking club to the college management, they were met with a reasonable demand: before granting official institutional approval, the administration asked them to demonstrate their technical and storytelling capabilities through an actual film project.',
          'This requirement became a decisive turning point. It was no longer enough to present ideas or pitch manifesto documents; the founders had to prove their vision through tangible, high-quality execution under real constraints.'
        ]
      },
      {
        chapterNumber: 'CHAPTER 06',
        heading: 'Vision Unites (The Philosophy & Demonstration Short Film)',
        subtitle: 'The Meta Storytelling Breakthrough',
        paragraphs: [
          'To meet the college’s challenge, Nani wrote the screenplay for a demonstration short film titled "Vision Unites." Using a meta-storytelling approach, the script was directly inspired by the founders\' own journey—reflecting the struggles, doubts, and ultimate convergence of student creators coming together.',
          'The production of "Vision Unites" served as definitive proof that the team possessed the discipline and creative talent to execute a complete film. The successful completion of the project convinced the management, securing official institutional approval for NRCM-FMC.',
          'Beyond the short film itself, "Vision Unites" became the permanent core philosophy of the club: Every individual possesses a distinct creative vision. But when those individual visions unite with trust, mutual respect, and shared purpose, they create something far greater than any individual could ever accomplish alone.'
        ]
      }
    ],

    foundersSectionLabel: 'FOUNDERS',
    foundersHeading: 'The Minds Behind NRCM-FMC',
    founders: [
      {
        id: 'founder_nani',
        name: 'Nani',
        role: 'Founder & Creative Director',
        portraitUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
        areasOfInterest: 'Creative Direction • Storytelling • Filmmaking • Design',
        bioParagraphs: [
          'Driven by an unyielding passion for cinema and visual arts, Nani has always viewed filmmaking as a powerful medium for authentic expression, emotional connection, and meaningful storytelling.',
          'As Founder and Creative Director of NRCM-FMC, Nani shapes the club\'s narrative identity, screenplay development, visual branding, and artistic direction. He wrote the original screenplay for "Vision Unites" and continues to mentor student writers and directors across campus productions.',
          'He firmly believes that genuine cinema comes from honest observation and dedicated teamwork, constantly encouraging every member to tell stories that resonate with truth and human experience.'
        ],
        layoutOrientation: 'left'
      },
      {
        id: 'founder_mojesh',
        name: 'Mojesh',
        role: 'Founder & President',
        portraitUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
        areasOfInterest: 'Leadership • Operations • Community Building • Management',
        bioParagraphs: [
          'Possessing natural initiative and executive vision, Mojesh was instrumental in taking the first crucial steps to turn an ambitious student idea into an officially sanctioned college institution.',
          'As Founder and President of NRCM-FMC, Mojesh spearheaded early outreach with faculty advisors, navigated administrative approvals, assembled the initial core team, and built the club\'s organizational infrastructure.',
          'His leadership is dedicated to creating opportunities for aspiring student filmmakers, ensuring that every writer, actor, director, and technician has the resources, environment, and community needed to bring their vision to life.'
        ],
        layoutOrientation: 'right'
      }
    ],

    journeyHeading: 'The Journey Continues',
    journeyQuote: 'This is not the end of our story. It\'s only the first frame.',
    journeyParagraphs: [
      'NRCM-FMC remains at the very beginning of its journey. Every new student who joins, every script written, every camera roll executed, and every campus screening adds another frame to our ongoing legacy.',
      'We invite every passionate storyteller, actor, cinematographer, editor, and cinephile at NRCM to become part of the next chapter and build something meaningful together.'
    ],
    ctaButtonText: 'Become Part of The Next Chapter →'
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">
      
      {/* ------------------------------------------------------------- */}
      {/* ABOUT HERO */}
      {/* ------------------------------------------------------------- */}
      <section className="text-center pt-8">
        <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-4 py-1.5 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30 backdrop-blur-md">
          {doc.heroTagline}
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase font-mono tracking-tight text-white mt-6 max-w-5xl mx-auto leading-tight">
          WHERE CREATIVITY MEETS <span className="text-gradient-crimson italic">CINEMATIC</span> PURPOSE
        </h1>
        <p className="text-base sm:text-lg text-[#B7B7B7] max-w-3xl mx-auto mt-4 font-light leading-relaxed font-mono">
          {doc.heroSubtitle}
        </p>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* DOCUMENTARY CHAPTERS 01 TO 06 */}
      {/* ------------------------------------------------------------- */}
      {doc.chapters && doc.chapters.map((chap, idx) => (
        <section 
          key={idx}
          className={`glass-card rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden space-y-6 ${
            chap.chapterNumber === 'CHAPTER 02' || chap.chapterNumber === 'CHAPTER 06' 
              ? 'border-[#C1121F]/30 bg-gradient-to-b from-[#111111] via-[#0a0a0a] to-[#050505] crimson-glow' 
              : ''
          }`}
        >
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-mono uppercase text-[#C1121F] font-bold tracking-widest">{chap.chapterNumber}</span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase font-mono text-white mt-1">
              {chap.heading}
            </h2>
            {chap.subtitle && (
              <p className="text-sm font-mono text-gradient-crimson italic mt-1">{chap.subtitle}</p>
            )}
          </div>

          <div className="space-y-5 text-sm sm:text-base text-[#D4D4D4] font-light leading-relaxed">
            {chap.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="first-letter:text-2xl first-letter:font-bold first-letter:text-[#C1121F] first-letter:font-mono">
                {para}
              </p>
            ))}
          </div>
        </section>
      ))}

      {/* ------------------------------------------------------------- */}
      {/* FOUNDERS: THE MINDS BEHIND NRCM-FMC */}
      {/* ------------------------------------------------------------- */}
      <section className="space-y-16">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
            {doc.foundersSectionLabel}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase font-mono text-white">
            {doc.foundersHeading}
          </h2>
        </div>

        <div className="space-y-16">
          {doc.founders.map((founder, index) => {
            const isLeft = founder.layoutOrientation === 'left';
            return (
              <div 
                key={founder.id || index}
                className={`glass-card rounded-3xl p-6 sm:p-10 border border-white/10 flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center`}
              >
                {/* Founder Image */}
                <div className="w-full lg:w-1/2 aspect-[4/5] max-h-[460px] overflow-hidden rounded-2xl border border-white/15 relative group flex-shrink-0">
                  <img 
                    src={founder.portraitUrl || (index === 0 ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80' : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80')} 
                    alt={founder.name} 
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700" 
                  />


                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-mono text-[#C1121F] uppercase font-bold px-2.5 py-1 rounded bg-black/80 border border-white/10">
                      {founder.role}
                    </span>
                  </div>
                </div>

                {/* Founder Biography Content */}
                <div className="w-full lg:w-1/2 space-y-4">
                  <div>
                    <span className="text-xs font-mono text-[#B7B7B7] uppercase tracking-widest">NRCM-FMC FOUNDER</span>
                    <h3 className="text-2xl sm:text-4xl font-bold uppercase font-mono text-white mt-1">
                      {founder.name}
                    </h3>
                    <div className="text-xs font-mono text-[#C1121F] mt-1 font-semibold">
                      {founder.areasOfInterest}
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-[#B7B7B7] font-light leading-relaxed pt-2 border-t border-white/10">
                    {founder.bioParagraphs.map((bioP, bIdx) => (
                      <p key={bIdx}>{bioP}</p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* CLOSING SECTION: THE JOURNEY CONTINUES */}
      {/* ------------------------------------------------------------- */}
      <section className="relative rounded-3xl p-10 sm:p-16 border border-[#C1121F]/40 bg-[#111111] text-center space-y-8 crimson-glow">
        <div className="space-y-3 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold">
            EPILOGUE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase font-mono text-white">
            {doc.journeyHeading}
          </h2>
          <blockquote className="text-base sm:text-2xl font-mono text-gradient-crimson italic pt-2">
            "{doc.journeyQuote}"
          </blockquote>
        </div>

        <div className="max-w-2xl mx-auto space-y-4 text-xs sm:text-sm text-[#B7B7B7] font-light leading-relaxed">
          {doc.journeyParagraphs.map((jp, idx) => (
            <p key={idx}>{jp}</p>
          ))}
        </div>

        <div className="pt-4">
          <button
            onClick={() => onNavigate && onNavigate('contact')}
            className="px-8 py-4 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase tracking-widest shadow-[0_0_30px_rgba(193,18,31,0.6)] hover:bg-[#a00e19] transition-all btn-cinematic inline-flex items-center space-x-2"
          >
            <span>{doc.ctaButtonText}</span>
          </button>
        </div>
      </section>

    </div>
  );
};
