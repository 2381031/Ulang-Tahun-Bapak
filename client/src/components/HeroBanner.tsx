import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Heart, ShieldCheck, Tv } from 'lucide-react';
import { motion } from 'framer-motion';
import { HeroData } from '../types';

interface HeroBannerProps {
  data: HeroData;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ data }) => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[55vh] min-h-[420px] md:h-[75vh] lg:h-[82vh] overflow-hidden flex items-end">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={data.bgImage}
          alt="Selamat Ulang Tahun Untuk Bapak"
          initial={{ scale: 1.4 }}
          animate={{ scale: 1.25 }}
          transition={{ duration: 12, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/80 md:via-[#0B0B0B]/40 to-transparent z-10" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0B0B0B] to-transparent z-10" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-8 pb-8 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl space-y-3 md:space-y-4"
        >
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C8102E] animate-pulse"></span>
            <span className="text-xs md:text-sm font-extrabold uppercase tracking-widest text-[#C8102E]">
              {data.label}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white uppercase tracking-tight leading-none drop-shadow-2xl">
            SELAMAT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-[#C8102E]">
              ULANG TAHUN
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs md:text-sm font-semibold text-gray-300">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#C8102E]/20 text-[#C8102E] border border-[#C8102E]/40 font-bold">
              <Heart className="w-3.5 h-3.5 fill-[#C8102E]" />
              {data.badgeMatch}
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 border border-white/10 text-white font-medium">
              {data.year}
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 border border-white/10 text-white font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
              {data.ageRating}
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 border border-white/10 text-white font-medium">
              {data.seasons}
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 border border-white/10 text-white font-bold text-xs text-yellow-400">
              <Tv className="w-4 h-4" />
              {data.quality}
            </span>
          </div>

          <p className="text-xs sm:text-sm md:text-base text-[#B3B3B3] leading-relaxed max-w-xl font-normal line-clamp-3 md:line-clamp-none">
            {data.description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 md:pt-4">
            <button
              onClick={() => navigate('/player/1')}
              className="flex items-center justify-center gap-2.5 px-6 md:px-8 py-3.5 rounded-xl bg-white hover:bg-gray-200 text-black font-extrabold text-sm md:text-base transition-all duration-200 shadow-xl shadow-white/10 hover:scale-105 cursor-pointer min-h-[48px]"
            >
              <Play className="w-5 h-5 fill-black" />
              <span>Putar Cerita</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
