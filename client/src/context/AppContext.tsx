import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';

interface AppContextType {
  triggerBirthdayConfetti: () => void;
  watchedEpisodes: number[];
  markEpisodeWatched: (id: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watchedEpisodes, setWatchedEpisodes] = useState<number[]>([1]);

  const triggerBirthdayConfetti = useCallback(() => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#C8102E', '#FFFFFF', '#FFD700', '#FF8C00', '#E50914', '#00E5FF'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  useEffect(() => {
    const timer = setTimeout(triggerBirthdayConfetti, 500);
    return () => clearTimeout(timer);
  }, [triggerBirthdayConfetti]);

  const markEpisodeWatched = (id: number) => {
    setWatchedEpisodes((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <AppContext.Provider value={{ triggerBirthdayConfetti, watchedEpisodes, markEpisodeWatched }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
