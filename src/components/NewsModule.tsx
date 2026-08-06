import React, { useState } from 'react';
import type { NewsArticle } from '../types';
import { Calendar, ArrowRight } from 'lucide-react';



interface NewsModuleProps {
  articles: NewsArticle[];
}

export const NewsModule: React.FC<NewsModuleProps> = ({ articles }) => {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-[#C1121F] font-bold px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/30">
          EDITORIAL & ANNOUNCEMENTS
        </span>
        <h1 className="text-4xl sm:text-6xl font-black uppercase font-mono tracking-tight text-white mt-4">
          Press & <span className="text-gradient-crimson italic">Diaries</span>
        </h1>
        <p className="text-sm sm:text-base text-[#B7B7B7] max-w-2xl mx-auto mt-3 font-light">
          Official screening updates, competition victories, equipment acquisitions, and student production diaries.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <div 
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="glass-card rounded-2xl overflow-hidden border border-white/10 glass-card-hover flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={article.imageUrl} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase">
                  {article.category}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#B7B7B7]">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-[#C1121F]" />
                    <span>{article.publishDate}</span>
                  </span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-lg font-bold uppercase font-mono text-white leading-snug group-hover:text-[#C1121F] transition-colors">
                  {article.title}
                </h3>

                <p className="text-xs text-[#B7B7B7] line-clamp-3 font-light leading-relaxed">
                  {article.summary}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between text-xs font-mono text-[#C1121F] font-bold">
              <span>By {article.author}</span>
              <span className="flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                <span>Read Press</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* ARTICLE READER MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" onClick={() => setSelectedArticle(null)}>
          <div className="bg-[#111111] border border-white/15 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-[#B7B7B7] hover:text-white text-xs font-mono font-bold flex items-center space-x-1.5 z-10 transition-all hover:bg-white/20"
            >
              <span>← Back to News & Press</span>
            </button>

            <span className="px-3 py-1 rounded bg-[#C1121F] text-white text-[10px] font-mono font-bold uppercase">
              {selectedArticle.category}
            </span>

            <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-white mt-3 mb-4 leading-tight">
              {selectedArticle.title}
            </h2>

            <div className="flex items-center space-x-4 text-xs font-mono text-[#B7B7B7] border-b border-white/10 pb-4 mb-6">
              <span>Published: {selectedArticle.publishDate}</span>
              <span>•</span>
              <span>Author: {selectedArticle.author}</span>
              <span>•</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10">
              <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose prose-invert max-w-none text-sm text-[#B7B7B7] font-light leading-relaxed whitespace-pre-line space-y-4 mb-8">
              {selectedArticle.content}
            </div>

            <div className="pt-6 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-3 rounded-xl bg-[#C1121F] text-white font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#a00e19] transition-all"
              >
                ← Back to News List
              </button>
            </div>

          </div>
        </div>
      )}


    </div>
  );
};
