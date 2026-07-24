import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Clock } from 'lucide-react';
import { Episode } from '../types';

interface EpisodeCardProps {
  episode: Episode;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({ episode }) => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [thumbReady, setThumbReady] = useState(false);

  const hasVideo = !!episode.videoUrl;

  useEffect(() => {
    if (!hasVideo || !videoRef.current) return;
    const v = videoRef.current;
    const onSeeked = () => setThumbReady(true);
    v.addEventListener('seeked', onSeeked);
    v.currentTime = 0.1;
    return () => v.removeEventListener('seeked', onSeeked);
  }, [hasVideo]);

  return (
    <div
      onClick={() => navigate(`/player/${episode.id}`)}
      className="group relative flex-shrink-0 w-64 sm:w-72 md:w-80 rounded-2xl overflow-hidden bg-[#151515] border border-white/5 hover:border-[#C8102E]/60 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-[#C8102E]/20 cursor-pointer select-none"
    >
      <div className="relative h-36 sm:h-40 md:h-44 w-full overflow-hidden bg-black">
        {hasVideo ? (
          <>
            <video
              ref={videoRef}
              src={episode.videoUrl}
              preload="auto"
              muted
              playsInline
              className={`w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110 filter brightness-90 group-hover:brightness-100 ${thumbReady ? 'opacity-100' : 'opacity-0'}`}
            />
            {!thumbReady && (
              <img
                src={episode.thumbnail}
                alt={episode.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            )}
          </>
        ) : (
          <img
            src={episode.thumbnail}
            alt={episode.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-black/40" />
        <div className="absolute top-2 left-3 flex items-center justify-center">
          <span className="text-4xl md:text-5xl font-black italic tracking-tighter text-[#C8102E] drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
            {episode.number}
          </span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
          <div className="w-12 h-12 rounded-full bg-[#C8102E] text-white flex items-center justify-center shadow-lg shadow-[#C8102E]/50 transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </div>
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 border border-white/10 text-[10px] font-semibold text-gray-300 flex items-center gap-1">
          <Clock className="w-3 h-3 text-[#C8102E]" />
          <span>{episode.duration}</span>
        </div>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm md:text-base font-extrabold text-white tracking-tight group-hover:text-[#C8102E] transition-colors line-clamp-1">
            {episode.title}
          </h3>
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-gray-300">
            {episode.year}
          </span>
        </div>
        <p className="text-xs text-[#B3B3B3] line-clamp-1 font-medium italic">
          {episode.subtitle}
        </p>
        <div className="pt-1">
          <div className="flex justify-between items-center text-[10px] text-[#B3B3B3] font-semibold mb-1">
            <span>Progress Cerita</span>
            <span className="text-[#C8102E]">{episode.progressPercent}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#C8102E] rounded-full transition-all duration-500"
              style={{ width: `${episode.progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
