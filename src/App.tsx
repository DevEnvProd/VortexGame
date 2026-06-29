import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Cpu, 
  Gamepad2, 
  Terminal, 
  User, 
  Activity,
  Award
} from 'lucide-react';
import { CategoryId } from './types';
import Navbar from './components/Navbar';
import LifestyleSection from './components/LifestyleSection';
import CategoryDetail from './components/CategoryDetail';
import CasinoCategory from './components/CasinoCategory';
import { getArticleBySlug, updateMetaTags } from './utils/router';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname);

  // Simple, interactive "quick EXP logs"
  const [userLevel, setUserLevel] = useState<number>(1);
  const [userExp, setUserExp] = useState<number>(120);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Map path to active category and article state
  const slug = currentPath.substring(1);
  let currentCategory: CategoryId = 'lifestyle';

  if (slug === 'rpg') currentCategory = 'rpg';
  else if (slug === 'esports') currentCategory = 'esports';
  else if (slug === 'indie') currentCategory = 'indie';
  else if (slug === 'casino') currentCategory = 'casino';
  else if (slug === 'lifestyle' || slug === '') currentCategory = 'lifestyle';
  else {
    const article = getArticleBySlug(slug);
    if (article) {
      currentCategory = article.category as CategoryId;
    }
  }

  // Update document title, description, og tags, and canonical tags based on route
  useEffect(() => {
    const slug = currentPath.substring(1);
    const article = getArticleBySlug(slug);

    if (article) {
      updateMetaTags(
        article.title,
        article.excerpt || `Read the complete analysis of "${article.title}" on the official Vortex Game portal.`,
        currentPath
      );
    } else {
      let title = 'Vortex Lifestyle & Tech';
      let description = 'Explore optimal cognitive flow, physical longevity, and high-performance ergonomics for modern digital athletes.';

      if (currentCategory === 'rpg') {
        title = 'RPG & Narratives | Narrative Design Analytics';
        description = 'Dive into deep environmental storytelling, player agency models, and character progression designs in classic and modern RPGs.';
      } else if (currentCategory === 'esports') {
        title = 'Competitive Esports | Biomechanics & Strategy';
        description = 'Analyze mouse control mechanics, neurobiology of motor learning, and macro communication discipline of high-performance esports rosters.';
      } else if (currentCategory === 'indie') {
        title = 'Indie Spotlight | Mechanical Innovation';
        description = 'Celebrate innovative solo-developer masterpieces, limited-palette pixel art constraints, and personal atmospheric narratives.';
      } else if (currentCategory === 'casino') {
        title = 'Winbox Casino Guides & News';
        description = 'Discover advanced game mechanics, VIP loyalty programs, and official security analyses of the leading Winbox platform in Malaysia.';
      }

      updateMetaTags(title, description, currentPath);
    }
  }, [currentPath, currentCategory]);

  const setCategoryAndPath = (cat: CategoryId) => {
    const path = cat === 'lifestyle' ? '/' : `/${cat}`;
    window.history.pushState(null, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const incrementExp = () => {
    setUserExp(prev => {
      const next = prev + 15;
      if (next >= 200) {
        setUserLevel(lvl => lvl + 1);
        return next - 200;
      }
      return next;
    });
  };

  return (
    <div id="gaming-hub-app" className="min-h-screen bg-[#020617] text-slate-300 flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-300">
      
      {/* Dynamic Navigation */}
      <Navbar currentCategory={currentCategory} setCategory={setCategoryAndPath} />

      {/* Mini Profile Status bar */}
      <div className="bg-slate-900 border-b border-slate-800 py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs font-mono font-semibold uppercase tracking-wider">
          <div className="flex items-center gap-2.5 text-slate-400">
            <User className="h-4 w-4 text-cyan-400" />
            <span>Profile: <span className="text-white font-bold">Player Guest</span></span>
            <span className="text-slate-750">|</span>
            <span className="flex items-center gap-1">
              <Award className="h-4 w-4 text-cyan-400" />
              Level {userLevel}
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex items-center gap-2 text-slate-400">
              <span>EXP:</span>
              <div className="h-2 w-28 rounded-full bg-slate-950 overflow-hidden relative">
                <div 
                  className="h-full bg-cyan-400 transition-all duration-300" 
                  style={{ width: `${(userExp / 200) * 100}%` }}
                ></div>
              </div>
              <span className="text-white font-bold">{userExp}/200</span>
            </div>
            <button 
              id="gain-exp-btn"
              onClick={incrementExp}
              className="px-3 py-1 rounded bg-slate-950 hover:bg-slate-800 text-cyan-400 border border-slate-800 hover:border-slate-700 text-[9px] font-bold uppercase tracking-widest transition-all"
            >
              Train Focus (+15)
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {currentCategory === 'lifestyle' && <LifestyleSection />}
            {currentCategory === 'rpg' && <CategoryDetail categoryId="rpg" />}
            {currentCategory === 'esports' && <CategoryDetail categoryId="esports" />}
            {currentCategory === 'indie' && <CategoryDetail categoryId="indie" />}
            {currentCategory === 'casino' && <CasinoCategory />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Strict Isolation Compliant Footer (No External Anchor Links) */}
      <footer className="border-t border-slate-800 bg-slate-900 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12 text-slate-400 text-xs font-mono font-semibold uppercase tracking-wider">
            
            {/* Core Info */}
            <div className="md:col-span-5 space-y-3.5 normal-case tracking-normal">
              <div className="flex items-center gap-2 text-white font-sans font-black uppercase tracking-tight text-sm">
                <span>Vortex Game</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400 font-sans">
                A highly structured digital platform exploring mechanical analysis of gaming culture, postural safety alignments, and artistic design constraints.
              </p>
            </div>

            {/* System Profile */}
            <div className="md:col-span-4 space-y-3">
              <span className="text-[10px] text-white font-bold uppercase tracking-widest block">System Profile</span>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span>Connection:</span>
                  <span className="text-cyan-400 font-bold">Online</span>
                </div>
                <div className="flex justify-between">
                  <span>External Outbound:</span>
                  <span className="text-cyan-400 font-bold">Active</span>
                </div>
                <div className="flex justify-between">
                  <span>Certification:</span>
                  <span className="text-white">Secure</span>
                </div>
              </div>
            </div>

            {/* Safety Disclaimer */}
            <div className="md:col-span-3 space-y-3 text-right md:text-left">
              <span className="text-[10px] text-white font-bold uppercase tracking-widest block">Deployment Notice</span>
              <div className="rounded border border-slate-800 bg-slate-950 p-3 text-[10px] text-slate-400 leading-relaxed text-left normal-case tracking-normal font-sans">
                All application elements are optimized and fully functional within our modern interactive framework.
              </div>
            </div>

          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
            <p>© 2026 Vortex Game. All rights reserved.</p>
            <div className="flex items-center gap-1.5 rounded-lg bg-slate-950 px-3 py-1.5 border border-slate-800">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <span>Vortex Game Active</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

