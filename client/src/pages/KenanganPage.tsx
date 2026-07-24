import React, { useState, useEffect } from 'react';
import { MemoryPhoto } from '../types';
import { Heart, X } from 'lucide-react';

export const KenanganPage: React.FC = () => {
  const [photos, setPhotos] = useState<MemoryPhoto[]>([]);
  const [activePhoto, setActivePhoto] = useState<MemoryPhoto | null>(null);

  useEffect(() => {
    fetch('/api/photos').then(r => r.json()).then(setPhotos);
  }, []);

  return (
    <div className="pt-24 px-4 md:px-8 pb-20 max-w-7xl mx-auto space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">Galeri Album Foto</span>
        <h1 className="text-2xl md:text-4xl font-extrabold text-white">Kenangan Indah Sepanjang Masa</h1>
        <p className="text-xs md:text-sm text-[#B3B3B3]">Setiap jepretan foto menyimpan cerita perjuangan dan kehangatan tawa keluarga.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setActivePhoto(photo)}
            className="group relative rounded-3xl bg-[#151515] border border-white/10 hover:border-[#C8102E] overflow-hidden transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-xl"
          >
            <div className="relative h-64 w-full overflow-hidden bg-black">
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent opacity-80" />
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-bold border border-white/10">
                <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                <span>14jt</span>
              </div>
            </div>
            <div className="p-5 space-y-2">
              <h3 className="text-base font-extrabold text-white group-hover:text-[#C8102E] transition-colors">{photo.title}</h3>
              <p className="text-xs text-[#B3B3B3] line-clamp-2 leading-relaxed">{photo.description}</p>
            </div>
          </div>
        ))}
      </div>

      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-[#151515] border border-white/10 sm:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] sm:my-auto">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 text-white hover:bg-[#C8102E] transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-64 sm:h-80 md:h-96 w-full bg-black flex-shrink-0">
              <img src={activePhoto.imageUrl} alt={activePhoto.title} className="w-full h-full object-contain object-center" />
            </div>
            <div className="p-5 sm:p-6 space-y-3 overflow-y-auto">
              <div className="flex items-center text-xs text-[#B3B3B3]">
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                  <span className="font-bold">14jt</span>
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">{activePhoto.title}</h2>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{activePhoto.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
