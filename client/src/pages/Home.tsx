import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import { HeroBanner } from '../components/HeroBanner';
import { EpisodeCard } from '../components/EpisodeCard';
import { useApp } from '../context/AppContext';
import { HeroData, Episode, MemoryPhoto } from '../types';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { triggerBirthdayConfetti } = useApp();
  const [hero, setHero] = React.useState<HeroData | null>(null);
  const [episodes, setEpisodes] = React.useState<Episode[]>([]);
  const [photos, setPhotos] = React.useState<MemoryPhoto[]>([]);

  React.useEffect(() => {
    fetch('/api/hero').then(r => r.json()).then(setHero);
    fetch('/api/episodes').then(r => r.json()).then(setEpisodes);
    fetch('/api/photos').then(r => r.json()).then(setPhotos);
  }, []);

  if (!hero) return <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-white">Memuat...</div>;

  return (
    <div className="space-y-8 pb-16">
      <HeroBanner data={hero} />

      <div className="space-y-10">
        <section className="space-y-3 py-4">
          <div className="flex items-end justify-between px-4 md:px-8">
            <div>
              <h2 className="text-lg md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-5 bg-[#C8102E] rounded-full inline-block"></span>
                Tonton Episode
              </h2>
              <p className="text-xs md:text-sm text-[#B3B3B3] mt-0.5">Episode spesial ucapan selamat ulang tahun untuk Bapak</p>
            </div>
          </div>
          <div className="flex gap-4 px-4 md:px-8 overflow-x-auto no-scrollbar scroll-smooth py-2">
            {episodes.map((ep) => (
              <EpisodeCard key={ep.id} episode={ep} />
            ))}
          </div>
        </section>

        <section className="px-4 md:px-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg md:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#C8102E] fill-[#C8102E]" />
                Kenangan Terindah
              </h2>
              <p className="text-xs md:text-sm text-[#B3B3B3]">Momen-momen tak terlupakan yang diabadikan</p>
            </div>
            <button
              onClick={() => navigate('/kenangan')}
              className="text-xs font-bold text-[#C8102E] hover:underline cursor-pointer"
            >
              Lihat Semua Foto &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {photos.slice(0, 6).map((photo) => (
              <div
                key={photo.id}
                onClick={() => navigate('/kenangan')}
                className="group relative h-40 md:h-48 rounded-2xl overflow-hidden bg-[#151515] border border-white/5 hover:border-[#C8102E]/60 transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg"
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 space-y-0.5">
                  <p className="text-[10px] md:text-xs font-bold text-white line-clamp-1 leading-tight">{photo.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 md:px-8">
          <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#151515] via-[#1A1A1A] to-[#200B10] border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left max-w-xl z-10">
              <h3 className="text-xl md:text-2xl font-extrabold text-white">
                Ucapan & Doa Dari Keluarga
              </h3>
              <p className="text-xs md:text-sm text-[#B3B3B3]">
                "Terima kasih Ayah, untuk setiap pengorbanan, petunjuk bijak, dan pelukan hangat sepanjang hidup kami."
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 z-10 w-full md:w-auto">
              <button
                onClick={triggerBirthdayConfetti}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs md:text-sm border border-white/10 transition-all cursor-pointer min-h-[44px] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Kirim Bunga Api</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
