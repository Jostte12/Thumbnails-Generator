import React from 'react';
import { GeneratedThumbnail } from '../types';

interface ThumbnailGalleryProps {
  thumbnails: GeneratedThumbnail[];
  isGenerating: boolean;
}

const ThumbnailGallery: React.FC<ThumbnailGalleryProps> = ({ thumbnails, isGenerating }) => {
  if (thumbnails.length === 0 && !isGenerating) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500 min-h-[400px] border-2 border-dashed border-slate-700 rounded-2xl bg-slate-800/20">
        <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-lg">Your generated variations will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white flex items-center gap-2">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          Generated Thumbnails
        </span>
        {isGenerating && <span className="text-sm font-normal text-slate-400 animate-pulse">(Processing...)</span>}
      </h2>
      
      <div className="grid grid-cols-1 gap-8">
        {thumbnails.map((thumb, index) => (
          <div key={thumb.id} className="group relative bg-slate-800 rounded-xl overflow-hidden shadow-xl border border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-blue-500/10">
            <div className="relative aspect-video w-full bg-slate-900">
              <img 
                src={thumb.imageUrl} 
                alt={`Variation ${index + 1}`} 
                className="w-full h-full object-contain"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/10">
                Variation {index + 1}
              </div>
            </div>
            
            <div className="p-4 flex gap-3">
              <a 
                href={thumb.imageUrl} 
                download={`thumbnail-variation-${index + 1}.png`}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-center py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Download PNG
              </a>
            </div>
          </div>
        ))}
        
        {isGenerating && (
           /* Loading skeleton for the next items */
           Array.from({ length: Math.max(1, 3 - thumbnails.length) }).map((_, i) => (
             <div key={`skel-${i}`} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 animate-pulse">
                <div className="aspect-video w-full bg-slate-700/50"></div>
                <div className="p-4">
                  <div className="h-8 bg-slate-700/50 rounded w-full"></div>
                </div>
             </div>
           ))
        )}
      </div>
    </div>
  );
};

export default ThumbnailGallery;