import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Heart, Play } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Beranda', icon: Home },
  { path: '/kenangan', label: 'Kenangan', icon: Heart },
];

export const Sidebar: React.FC = () => (
  <>
    <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-40 bg-[#0B0B0B]/95 backdrop-blur-md border-r border-white/5 w-16 md:w-20 lg:w-64 transition-all duration-300">
      <div className="h-20 flex items-center px-4 lg:px-6 gap-3 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#900B20] flex items-center justify-center text-white shadow-lg shadow-[#C8102E]/20 flex-shrink-0">
          <Play className="w-5 h-5 fill-white ml-0.5" />
        </div>
        <div className="hidden lg:flex flex-col">
          <span className="font-extrabold text-white text-base tracking-tight leading-none">
            Family <span className="text-[#C8102E]">Lumbantoruan</span>
          </span>
        </div>
      </div>

      <nav className="flex-1 py-6 px-2 lg:px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-3.5 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-[#C8102E] text-white font-semibold shadow-lg shadow-[#C8102E]/25'
                    : 'text-[#B3B3B3] hover:text-white hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#B3B3B3] group-hover:text-white'}`} />
                  <span className="hidden lg:inline text-sm font-medium">{item.label}</span>
                  {isActive && <span className="lg:hidden absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="hidden lg:block p-4 mx-4 mb-6 rounded-2xl bg-gradient-to-br from-[#151515] to-[#1A1A1A] border border-white/5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#C8102E] mb-1">
          <span className="w-2 h-2 rounded-full bg-[#C8102E] animate-pulse"></span>
          Edisi Ulang Tahun
        </div>
        <p className="text-xs text-[#B3B3B3] leading-relaxed">
          Dipersembahkan dengan penuh cinta dari seluruh keluarga.
        </p>
      </div>
    </aside>

    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-xl border-t border-white/10 px-2 py-1.5 flex justify-around items-center">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1.5 px-3 rounded-xl min-h-[48px] min-w-[56px] transition-all duration-200 ${
                isActive ? 'text-[#C8102E] font-bold' : 'text-[#B3B3B3] hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-[#C8102E] scale-110' : 'text-[#B3B3B3]'}`} />
                <span className="text-[11px] leading-none">{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </div>
  </>
);
