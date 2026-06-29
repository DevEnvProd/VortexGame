import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Clock, 
  ArrowLeft, 
  CheckCircle, 
  Heart, 
  Sparkles, 
  Activity, 
  Cpu, 
  Plus, 
  Trash, 
  Zap,
  Shield,
  Monitor,
  MousePointer
} from 'lucide-react';
import { Article, GamingSetupItem } from '../types';
import { LIFESTYLE_ARTICLES, SETUP_ITEMS } from '../data';
import { slugify } from '../utils/router';

export default function LifestyleSection() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Sync state with URL path
  useEffect(() => {
    const syncWithRoute = () => {
      const slug = window.location.pathname.substring(1);
      if (slug === '' || slug === 'lifestyle') {
        setSelectedArticle(null);
      } else {
        const found = LIFESTYLE_ARTICLES.find(article => slugify(article.title) === slug);
        if (found) {
          setSelectedArticle(found);
        }
      }
    };

    syncWithRoute();
    window.addEventListener('popstate', syncWithRoute);
    return () => window.removeEventListener('popstate', syncWithRoute);
  }, []);

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    window.history.pushState(null, '', `/${slugify(article.title)}`);
    window.dispatchEvent(new Event('popstate'));
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
    window.history.pushState(null, '', '/');
    window.dispatchEvent(new Event('popstate'));
  };

  const [likedArticles, setLikedArticles] = useState<Record<string, boolean>>({});
  const [activeSetup, setActiveSetup] = useState<GamingSetupItem[]>([]);
  const [tab, setTab] = useState<'articles' | 'setup'>('articles');

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedArticles(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddSetupItem = (item: GamingSetupItem) => {
    if (!activeSetup.some(i => i.id === item.id)) {
      setActiveSetup(prev => [...prev, item]);
    }
  };

  const handleRemoveSetupItem = (id: string) => {
    setActiveSetup(prev => prev.filter(item => item.id !== id));
  };

  // Live Stats calculations
  const calculateErgonomicsScore = () => {
    let score = 40; // baseline
    activeSetup.forEach(item => {
      if (item.type === 'furniture') score += 25;
      if (item.type === 'hardware') score += 10;
      if (item.type === 'software') score += 5;
    });
    return Math.min(100, score);
  };

  const calculatePerformanceMultiplier = () => {
    let mult = 1.0;
    activeSetup.forEach(item => {
      if (item.type === 'hardware') mult += 0.25;
      if (item.type === 'software') mult += 0.15;
    });
    return parseFloat(mult.toFixed(2));
  };

  const currentErgoScore = calculateErgonomicsScore();
  const currentPerformance = calculatePerformanceMultiplier();

  return (
    <div id="lifestyle-section" className="space-y-12">
      {/* Immersive Lifestyle Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 p-8 md:p-12"
      >
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-cyan-500/10 to-transparent flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 border-4 border-cyan-400/10 rounded-full animate-pulse"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/40 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            Vortex Lifestyle Pillar
          </div>
          <h1 className="font-display text-4xl font-black text-white leading-[1.1] uppercase tracking-tight md:text-5xl lg:text-6xl">
            Redefining the <br />
            <span className="text-cyan-400">Digital Lifestyle</span>
          </h1>
          <p className="text-base text-slate-400 md:text-lg leading-relaxed max-w-2xl">
            Vortex Game is more than a platform; it is a curated hub for the modern enthusiast. From optimal cognitive flow to high-performance ergonomics, explore the alignment of body, hardware, and focus.
          </p>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex justify-center border-b border-slate-800">
        <div className="flex gap-8">
          <button
            id="tab-articles"
            onClick={() => setTab('articles')}
            className={`pb-4 text-xs font-bold tracking-widest uppercase border-b-2 transition-all ${
              tab === 'articles' 
                ? 'border-cyan-500 text-cyan-400' 
                : 'border-transparent text-slate-500 hover:text-white'
            }`}
          >
            Core Philosophy & Articles
          </button>
          <button
            id="tab-setup"
            onClick={() => setTab('setup')}
            className={`pb-4 text-xs font-bold tracking-widest uppercase border-b-2 transition-all ${
              tab === 'setup' 
                ? 'border-cyan-500 text-cyan-400' 
                : 'border-transparent text-slate-500 hover:text-white'
            }`}
          >
            Battle Station Ergonomics
          </button>
        </div>
      </div>

      {/* Content Switcher */}
      <div>
        <AnimatePresence mode="wait">
          {tab === 'articles' ? (
            <motion.div
              key="articles"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="grid gap-6 md:grid-cols-3"
            >
              {LIFESTYLE_ARTICLES.map((article) => {
                const isLiked = likedArticles[article.id];
                return (
                  <motion.div
                    key={article.id}
                    id={`article-card-${article.id}`}
                    whileHover={{ y: -4 }}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all hover:border-slate-700 hover:bg-slate-900/80 cursor-pointer"
                    onClick={() => handleArticleClick(article)}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">{article.publishedDate}</span>
                        <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs font-semibold">
                          <Clock className="h-3.5 w-3.5" />
                          {article.readTime}
                        </div>
                      </div>

                      <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight line-clamp-2 hover:text-cyan-400 transition-colors">
                        {article.title}
                      </h3>
                      
                      <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800/60">
                      <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest">Analyze Article</span>
                      <button
                        id={`like-btn-${article.id}`}
                        onClick={(e) => toggleLike(article.id, e)}
                        className={`rounded-lg p-2 transition-all ${
                          isLiked 
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                            : 'bg-slate-850 text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="setup"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="grid gap-8 lg:grid-cols-12"
            >
              {/* Hardware Selection Panel */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white">Equip Your Station</h2>
                  <p className="text-sm text-slate-400">Mount high-grade certified hardware nodes to build ultimate mechanical precision and postural comfort.</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {SETUP_ITEMS.map((item) => {
                    const isAdded = activeSetup.some(i => i.id === item.id);
                    return (
                      <div 
                        key={item.id}
                        id={`setup-item-${item.id}`}
                        className={`rounded-2xl border p-6 transition-all flex flex-col justify-between ${
                          isAdded 
                            ? 'border-cyan-500 bg-slate-900 shadow-[0_0_15px_rgba(34,211,238,0.04)]' 
                            : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="rounded bg-slate-950 px-2.5 py-0.5 text-[9px] font-bold text-cyan-400 uppercase tracking-widest font-mono">
                              {item.type}
                            </span>
                            <span className="font-mono text-xs text-amber-400 font-semibold">★ {item.rating}</span>
                          </div>
                          <h4 className="font-display font-bold text-white uppercase tracking-tight text-sm">{item.name}</h4>
                          <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{item.description}</p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-800/60 flex justify-end">
                          {isAdded ? (
                            <button
                              id={`remove-setup-${item.id}`}
                              onClick={() => handleRemoveSetupItem(item.id)}
                              className="flex items-center gap-1.5 rounded-lg bg-red-500/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all"
                            >
                              <Trash className="h-3.5 w-3.5" />
                              Dismount
                            </button>
                          ) : (
                            <button
                              id={`add-setup-${item.id}`}
                              onClick={() => handleAddSetupItem(item)}
                              className="flex items-center gap-1.5 rounded-lg bg-cyan-400 text-slate-950 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-300 transition-all"
                            >
                              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                              Equip Node
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Station Calibration Panel */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
                  <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white">
                      Station Blueprint
                    </h3>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-widest">[CALIBRATION]</span>
                  </div>

                  {/* Active Gear List */}
                  <div className="space-y-3 min-h-[120px]">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Mounted Components ({activeSetup.length})</span>
                    {activeSetup.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-6 text-center rounded-xl border border-dashed border-slate-800 bg-slate-950/20">
                        <Monitor className="h-8 w-8 text-slate-700 mb-2" />
                        <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">No nodes equipped.</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {activeSetup.map((item) => (
                          <div 
                            key={item.id} 
                            className="flex items-center justify-between rounded-xl bg-slate-950/80 p-3.5 border border-slate-800"
                          >
                            <div className="flex items-center gap-3">
                              <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></div>
                              <div>
                                <p className="text-xs font-bold text-white uppercase tracking-tight">{item.name}</p>
                                <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{item.type}</p>
                              </div>
                            </div>
                            <button 
                              id={`blueprint-remove-${item.id}`}
                              onClick={() => handleRemoveSetupItem(item.id)}
                              className="text-slate-500 hover:text-red-400 p-1 rounded transition-colors"
                            >
                              <Trash className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Calculated Health & Skill Indices */}
                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Station Diagnostics</span>
                    
                    {/* Ergonomics */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
                        <span className="text-slate-400">Ergonomics Factor</span>
                        <span className={`font-bold ${currentErgoScore > 70 ? 'text-cyan-400' : 'text-amber-400'}`}>
                          {currentErgoScore}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden">
                        <motion.div 
                          className="h-full bg-cyan-400"
                          initial={{ width: '40%' }}
                          animate={{ width: `${currentErgoScore}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>

                    {/* Reflex/Performance */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
                        <span className="text-slate-400">Performance Index</span>
                        <span className="font-bold text-cyan-400">x{currentPerformance}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden">
                        <motion.div 
                          className="h-full bg-cyan-400"
                          initial={{ width: '10%' }}
                          animate={{ width: `${(currentPerformance - 1.0) * 200 + 10}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Summary Rating Banner */}
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex gap-3 items-start">
                    <Shield className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Ergonomic Integrity</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                        {currentErgoScore < 60 
                          ? 'Stabilize your posture. Install hardware elements like the Lumbar chair to shield joints from visual play fatigue.' 
                          : 'Posture support vectors are optimal. High physical alignment protects visual system and wrists.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Article Detail Drawer Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseArticle}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-850 pb-4">
                <button
                  id="close-article-modal"
                  onClick={handleCloseArticle}
                  className="flex items-center gap-2 rounded-lg bg-slate-950 border border-slate-800 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-all"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Close Analysis
                </button>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <Clock className="h-3.5 w-3.5" />
                  {selectedArticle.readTime}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest font-mono">
                  {selectedArticle.category} Pillar
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-black text-white uppercase tracking-tight leading-none">
                  {selectedArticle.title}
                </h2>
                <p className="text-xs text-slate-500 font-mono">Published {selectedArticle.publishedDate}</p>
              </div>

              <div className="space-y-4 text-slate-300 leading-relaxed text-sm md:text-base font-sans">
                {selectedArticle.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                <p>Vortex Game Curator</p>
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-cyan-400"></span>
                  <span>Active Analysis</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

