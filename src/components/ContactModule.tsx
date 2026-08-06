import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

export const ContactModule: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const faqs = [
    {
      q: 'How can I join NRCM Filmmaking Club as a crew member?',
      a: 'We conduct open auditions and technical intake workshops at the beginning of each academic semester. Students from all branches (CSE, ECE, IT, EEE, MECH, CIVIL) are eligible.'
    },
    {
      q: 'Can I pitch my own script idea to FMC Originals?',
      a: 'Yes! Pitching sessions are held quarterly. Submit your screenplay logline via student portal or contact our Scriptwriting Division directly.'
    },
    {
      q: 'Where do screenings take place on campus?',
      a: 'Primary screenings are held at NRCM Central Seminar Hall (Block A, 3rd Floor) equipped with 4K projection and surround audio.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-6xl font-black uppercase font-mono tracking-tight text-white">
          Get in <span className="text-gradient-crimson italic">Touch</span>
        </h1>

        <p className="text-sm sm:text-base text-[#B7B7B7] max-w-2xl mx-auto mt-3 font-light">
          Have questions about premiere passes, script submissions, workshop enrollments, or brand collaborations? Drop us a message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
        
        {/* Contact Form */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-white/10 relative">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold uppercase font-mono text-white">Message Transmitted!</h3>
              <p className="text-xs text-[#B7B7B7] font-mono">
                Thank you for contacting NRCM Filmmaking Club. Our executive team will respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="text-xl font-bold uppercase font-mono text-white mb-4">Transmit Message</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1">Your Name</label>
                  <input 
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none"
                    placeholder="Aarav Sharma"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1">Email Address</label>
                  <input 
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none"
                    placeholder="student@nrcm.ac.in"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1">Subject / Inquiry Type</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({...form, subject: e.target.value})}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none"
                >
                  <option value="">Select Category...</option>
                  <option value="Pass Booking Help">Pass Booking Help</option>
                  <option value="Script Submission">Script Submission Pitch</option>
                  <option value="Workshop Inquiry">Workshop Inquiry</option>
                  <option value="Sponsorship & Press">Sponsorship & Press</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-[#B7B7B7] block mb-1">Message Body</label>
                <textarea 
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({...form, message: e.target.value})}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#C1121F] outline-none"
                  placeholder="Type your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#C1121F] text-white font-bold text-xs font-mono uppercase tracking-widest hover:bg-[#a00e19] transition-all flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Studio Info Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <h3 className="text-xl font-bold uppercase font-mono text-white">Studio Address</h3>

            <div className="space-y-4 text-xs font-mono text-[#B7B7B7]">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#C1121F] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-bold">NRCM Filmmaking Club Studio</div>
                  <div>Narsimha Reddy Engineering College Campus</div>
                  <div>Maisammaguda, Dhulapally, Secunderabad, Telangana 500100</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#C1121F] flex-shrink-0" />
                <a href="mailto:nrcmfmc@gmail.com" className="text-white hover:text-[#C1121F] transition-colors">nrcmfmc@gmail.com</a>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#C1121F] flex-shrink-0" />
                <a href="tel:+918919786462" className="text-white hover:text-[#C1121F] transition-colors">+91 8919786462 (FMC Desk)</a>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-4 border-t border-white/10 flex items-center space-x-3">
              <a href="https://instagram.com/nrmc.fmc" target="_blank" rel="noreferrer" className="flex-1 py-3 rounded-xl bg-[#181818] border border-white/10 flex items-center justify-center space-x-2 text-xs font-mono text-white hover:border-[#C1121F] hover:text-[#C1121F] transition-all">
                <svg className="w-4 h-4 fill-current text-[#C1121F]" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                <span>@nrmc.fmc</span>
              </a>
              <a href="https://youtube.com/@NRCMFilmMakingClub" target="_blank" rel="noreferrer" className="flex-1 py-3 rounded-xl bg-[#181818] border border-white/10 flex items-center justify-center space-x-2 text-xs font-mono text-white hover:border-[#C1121F] hover:text-[#C1121F] transition-all">
                <svg className="w-4 h-4 fill-current text-[#C1121F]" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                <span>NRCMFilmMakingClub</span>
              </a>
            </div>

          </div>

          {/* Styled Dark Map Placeholder */}
          <div className="rounded-3xl overflow-hidden border border-white/10 aspect-video relative bg-[#111111] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
            <div className="text-center z-20 space-y-2 p-4">
              <MapPin className="w-8 h-8 text-[#C1121F] mx-auto animate-bounce" />
              <div className="text-xs font-mono font-bold uppercase text-white">NRCM Campus Media Block</div>
              <div className="text-[10px] text-[#B7B7B7] font-mono">Click to view on Google Maps</div>
            </div>
          </div>

        </div>

      </div>

      {/* General FAQs */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10">
        <h3 className="text-xl font-bold uppercase font-mono text-white mb-6">General Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-[#181818] p-4 rounded-xl border border-white/5 cursor-pointer hover:border-white/20 transition-all"
              onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
            >
              <div className="flex items-center justify-between font-semibold text-sm text-white">
                <span>{faq.q}</span>
                {expandedFaq === idx ? <ChevronUp className="w-4 h-4 text-[#C1121F]" /> : <ChevronDown className="w-4 h-4 text-[#B7B7B7]" />}
              </div>
              {expandedFaq === idx && (
                <p className="mt-2 text-xs text-[#B7B7B7] font-light leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
