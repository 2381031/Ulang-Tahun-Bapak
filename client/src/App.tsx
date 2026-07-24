import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Home } from './pages/Home';
import { PlayerPage } from './pages/PlayerPage';
import { KenanganPage } from './pages/KenanganPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const MainLayout: React.FC = () => {
  const location = useLocation();
  const isPlayer = location.pathname.startsWith('/player');

  if (isPlayer) return <PlayerPage />;

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col md:flex-row antialiased">
      <Sidebar />
      <main className="flex-1 md:ml-16 lg:ml-64 min-h-screen pb-20 md:pb-10 overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kenangan" element={<KenanganPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <MainLayout />
      </Router>
    </AppProvider>
  );
}
