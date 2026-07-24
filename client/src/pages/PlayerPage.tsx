import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, Volume2, VolumeX, Maximize, Heart } from 'lucide-react';
import { Episode } from '../types';
import { useApp } from '../context/AppContext';

const FALLBACK_EPISODE: Episode = {
  id: 1,
  number: 1,
  title: 'Selamat Ulang Tahun Bapak',
  subtitle: 'Terima kasih atas semua pengorbananmu.',
  description: 'Persembahan istimewa dari seluruh keluarga tercinta.',
  duration: '36 Detik',
  progressPercent: 100,
  year: '2026',
  matchScore: '100% Dicintai',
  ageRating: 'SU',
  quality: '4K HD',
  thumbnail: '/images/thumbnail/thumbnail-1.jpg',
  bgImage: '/images/slides/slide-1.jpg',
  quote: 'Selamat Ulang Tahun, Bapak!\n\nSetiap perjuangan Bapak adalah alasan kami bisa berdiri sejauh ini. Setiap doa dan kerja keras Bapak adalah bentuk cinta yang akan selalu kami kenang. Semoga Tuhan selalu menjaga kesehatan, memanjangkan umur, melimpahkan rezeki, dan memberikan kebahagiaan dalam setiap langkah kehidupan Bapak. Terima kasih telah menjadi rumah, pelindung, dan kekuatan bagi keluarga ini.\n\nBapak adalah kebanggaan kami, hari ini, besok, dan selamanya.',
  slides: [],
  familyNote: 'Dengan seluruh cinta dari,\n\nMama dan Anak-Anak Bapak Tercinta. ❤️',
  videoUrl: '/video/video-ultah-bapak.mp4',
};

export const PlayerPage: React.FC = () => {
  const { episodeId } = useParams<{ episodeId: string }>();
  const navigate = useNavigate();
  const { markEpisodeWatched, triggerBirthdayConfetti } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [episode, setEpisode] = useState<Episode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    fetch(`/api/episodes/${episodeId}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: Episode) => {
        setEpisode(data);
        markEpisodeWatched(data.id);
      })
      .catch(() => {
        setEpisode(FALLBACK_EPISODE);
        markEpisodeWatched(FALLBACK_EPISODE.id);
      });
  }, [episodeId]);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleVideoEnd = () => {
    setVideoEnded(true);
    triggerBirthdayConfetti();
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
    setIsMuted(!isMuted);
  };

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
    setVideoEnded(false);
  };

  if (error) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0B0B0B] flex flex-col items-center justify-center text-white gap-4">
        <p className="text-red-400 text-sm">{error}</p>
        <button onClick={() => navigate('/')} className="px-6 py-3 rounded-xl bg-[#C8102E] text-white font-bold text-sm cursor-pointer">
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  if (!episode) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0B0B0B] flex flex-col items-center justify-center text-white gap-4">
        <div className="w-10 h-10 border-4 border-[#C8102E] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-gray-400">Memuat episode...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black w-screen h-screen overflow-hidden flex flex-col select-none">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-30 p-4 md:p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="p-3 rounded-full bg-black/60 hover:bg-[#C8102E] text-white transition-all cursor-pointer border border-white/10 group shadow-lg">
            <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-200" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-[#C8102E] bg-[#C8102E]/20 px-2 py-0.5 rounded border border-[#C8102E]/40">
                Episode {episode.number}
              </span>
              <span className="text-xs font-semibold text-gray-400">{episode.year}</span>
            </div>
            <h1 className="text-base md:text-xl font-extrabold text-white tracking-tight">{episode.title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <button onClick={handleMuteToggle} className="p-3 rounded-full bg-black/60 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/10">
            {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-white" />}
          </button>
          <button onClick={toggleFullScreen} className="hidden sm:flex p-3 rounded-full bg-black/60 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/10">
            <Maximize className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* VIDEO */}
      <video
        ref={videoRef}
        src={episode.videoUrl}
        autoPlay
        controls={!videoEnded}
        onEnded={handleVideoEnd}
        onError={() => setError('Video tidak dapat diputar.')}
        className="w-full h-full object-contain bg-black"
      />

      {/* ENDING SCREEN — hanya muncul setelah video selesai */}
      {videoEnded && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-t from-black via-black/90 to-black/70 backdrop-blur-sm animate-in fade-in duration-700 overflow-y-auto">
          <div className="max-w-2xl mx-auto text-center space-y-5 px-5 sm:px-6 py-10 sm:py-12">
            <div className="inline-flex items-center justify-center p-3 sm:p-4 rounded-full bg-[#C8102E]/20 border border-[#C8102E]/30">
              <Heart className="w-7 h-7 sm:w-8 sm:h-8 fill-[#C8102E] text-[#C8102E]" />
            </div>
            <p className="text-sm sm:text-base md:text-xl text-white leading-relaxed whitespace-pre-line drop-shadow-2xl">
              {episode.quote}
            </p>
            {episode.familyNote && (
              <p className="text-xs sm:text-sm text-gray-300 font-medium whitespace-pre-line">{episode.familyNote}</p>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={handleReplay}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all border border-white/10 cursor-pointer min-h-[44px]"
              >
                Putar Ulang
              </button>
              <button
                onClick={() => navigate('/')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#C8102E] hover:bg-[#a80d24] text-white font-bold text-sm transition-all shadow-lg shadow-[#C8102E]/30 cursor-pointer min-h-[44px]"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
