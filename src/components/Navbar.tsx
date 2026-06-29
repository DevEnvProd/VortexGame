import React from 'react';
import { Gamepad2, Compass, Swords, Sparkles, Coins, ShieldCheck, Cpu } from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORIES } from '../data';

interface NavbarProps {
  currentCategory: CategoryId;
  setCategory: (cat: CategoryId) => void;
}

export default function Navbar({ currentCategory, setCategory }: NavbarProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Gamepad2': return <Gamepad2 className="h-4 w-4" />;
      case 'Compass': return <Compass className="h-4 w-4" />;
      case 'Swords': return <Swords className="h-4 w-4" />;
      case 'Sparkles': return <Sparkles className="h-4 w-4" />;
      case 'Coins': return <Coins className="h-4 w-4" />;
      default: return <Cpu className="h-4 w-4" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Brand Identity - Vortex inspired high-quality typography */}
          <div 
            onClick={() => setCategory('lifestyle')}
            className="flex flex-col cursor-pointer select-none"
          >
            <span className="font-display text-xl font-black tracking-tighter text-cyan-400 uppercase block">
              Vortex Game
            </span>
            <span className="font-mono text-[9px] text-slate-400 uppercase tracking-[0.2em] block -mt-0.5">
              Lifestyle & Tech
            </span>
          </div>

          {/* Nav Categories */}
          <nav className="hidden md:flex items-center gap-2" aria-label="Main Navigation">
            {CATEGORIES.map((cat) => {
              const isActive = currentCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`nav-item-${cat.id}`}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all select-none border ${
                    isActive 
                      ? 'bg-slate-800 text-cyan-400 border-slate-700 shadow-sm' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40 border-transparent'
                  }`}
                >
                  {getIcon(cat.iconName)}
                  {cat.title}
                </button>
              );
            })}
          </nav>

          {/* Visual Active Status Indicator */}
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" title="Vortex Game Hub Ready."></div>
          </div>

        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center justify-between py-2 border-t border-slate-800 overflow-x-auto gap-2 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`mobile-nav-${cat.id}`}
                onClick={() => setCategory(cat.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider shrink-0 transition-all ${
                  isActive 
                    ? 'bg-slate-800 text-cyan-400 border border-slate-700' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {getIcon(cat.iconName)}
                {cat.id === 'lifestyle' ? 'Home' : cat.title.replace(' & Narratives', '').replace(' Competitive', '')}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
}

