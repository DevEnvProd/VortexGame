import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coins, 
  Shield, 
  Search, 
  Calendar, 
  Clock, 
  ArrowLeft, 
  ExternalLink, 
  TrendingUp, 
  Calculator, 
  HelpCircle,
  Award,
  BookOpen,
  Filter,
  CheckCircle,
  ChevronRight
} from 'lucide-react';
import { CASINO_ARTICLES } from '../casinoArticles';
import { Article } from '../types';
import { slugify } from '../utils/router';

export default function CasinoCategory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Sync state with URL path
  useEffect(() => {
    const syncWithRoute = () => {
      const slug = window.location.pathname.substring(1);
      if (slug === 'casino') {
        setSelectedArticle(null);
      } else {
        const found = CASINO_ARTICLES.find(article => slugify(article.title) === slug);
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
    window.history.pushState(null, '', '/casino');
    window.dispatchEvent(new Event('popstate'));
  };

  // Interactive Bonus Calculator State
  const [depositAmount, setDepositAmount] = useState<number>(100);
  const [gameType, setGameType] = useState<'slots' | 'live' | 'sports'>('slots');
  const bonusMultiplier = 1.0; // 100% Match
  const turnoverRequirements = {
    slots: 15,
    live: 25,
    sports: 18,
  };

  const calculatedBonus = depositAmount * bonusMultiplier;
  const totalWalletValue = depositAmount + calculatedBonus;
  const requiredTurnover = totalWalletValue * turnoverRequirements[gameType];

  // Filter and sort articles
  const processedArticles = useMemo(() => {
    let result = [...CASINO_ARTICLES];

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        article =>
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.content.some(paragraph => paragraph.toLowerCase().includes(query))
      );
    }

    // Since our dates are formatted as "June 3, 2026", we can parse them or use simple index-based sorting 
    // because they are already declared in chronological order in the array.
    if (sortOrder === 'oldest') {
      return result;
    } else {
      return result.reverse();
    }
  }, [searchQuery, sortOrder]);

  // Featured Article (always the newest one from the initial list, which is the 26th article dated June 29)
  const featuredArticle = CASINO_ARTICLES[CASINO_ARTICLES.length - 1];

  // Helper to replace links in text
  const renderParagraphWithLinks = (text: string) => {
    const parts = text.split(/(winbox666\.com|winbox666\.online)/gi);
    return (
      <>
        {parts.map((part, index) => {
          const lowerPart = part.toLowerCase();
          if (lowerPart === 'winbox666.com') {
            return (
              <a
                key={index}
                href="https://winbox666.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 font-bold border-b border-dashed border-cyan-400/40 hover:border-cyan-300/80 transition-all font-mono inline-block mx-0.5"
              >
                winbox
              </a>
            );
          } else if (lowerPart === 'winbox666.online') {
            return (
              <a
                key={index}
                href="https://winbox666.online"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 font-bold border-b border-dashed border-cyan-400/40 hover:border-cyan-300/80 transition-all font-mono inline-block mx-0.5"
              >
                winbox666
              </a>
            );
          }
          return part;
        })}
      </>
    );
  };

  return (
    <div id="casino-category-root" className="space-y-10">
      
      <AnimatePresence mode="wait">
        {!selectedArticle ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-10"
          >
            {/* Elegant Hero Header Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 md:p-12">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-cyan-500/10 to-transparent pointer-events-none"></div>
              <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10 max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/40 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
                  <Coins className="h-4 w-4 animate-spin-slow" />
                  Premium Winbox News Portal
                </div>
                
                <h1 className="font-display text-4xl font-black text-white leading-[1.1] uppercase tracking-tight md:text-5xl">
                  Winbox Intelligence & <br />
                  <span className="text-cyan-400">Tactical Strategy</span>
                </h1>
                
                <p className="text-base text-slate-450 leading-relaxed max-w-2xl font-sans">
                  Welcome to the ultimate analytical sandbox for Winbox platform features, mobile app guidance, 
                  and gaming strategies. Access direct verification files, fair-play metrics, and strategic layouts.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a 
                    href="https://winbox666.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-5 py-2.5 font-sans font-bold text-sm tracking-tight transition-all active:scale-95 shadow-lg shadow-cyan-500/10"
                  >
                    <span>Visit Winbox Official</span>
                    <ExternalLink className="h-4 w-4 stroke-[2.5]" />
                  </a>
                  <a 
                    href="https://winbox666.online" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950 hover:bg-slate-900 text-slate-350 px-5 py-2.5 font-sans font-semibold text-sm transition-all"
                  >
                    <span>Alternative Server</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Interactive Tool: Winbox Bonus & Turnover Calculator */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
                    <Calculator className="h-4 w-4" />
                    <span>Interactive Sandbox Utility</span>
                  </div>
                  <h3 className="font-display text-xl font-black text-white uppercase tracking-tight">
                    Winbox Bonus & Turnover Calculator
                  </h3>
                  <p className="text-xs text-slate-400">
                    Calculate your 100% Welcome Bonus turnover requirements based on game categories.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                  <Shield className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Fair Play Math Verified</span>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-12">
                {/* Inputs */}
                <div className="md:col-span-6 space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider font-bold block">
                      Initial Deposit Amount (MYR)
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm font-semibold">MYR</span>
                      <input 
                        type="number"
                        min="10"
                        max="50000"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(Number(e.target.value))}
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 pl-14 text-sm text-white font-mono font-bold focus:outline-none focus:border-cyan-500 transition-all"
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>Min: MYR 10</span>
                      <span>Max: MYR 50,000</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-wider font-bold block">
                      Target Game Category
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['slots', 'live', 'sports'] as const).map((type) => (
                        <button
                          key={type}
                          onClick={() => setGameType(type)}
                          className={`py-2 px-3 rounded-lg border text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                            gameType === type
                              ? 'bg-cyan-500/10 border-cyan-500/60 text-cyan-400'
                              : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800'
                          }`}
                        >
                          {type} ({turnoverRequirements[type]}x)
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Outputs */}
                <div className="md:col-span-6 rounded-xl bg-slate-950 border border-slate-850 p-5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Deposit:</span>
                      <span className="text-white font-bold">MYR {depositAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">100% Welcome Bonus:</span>
                      <span className="text-cyan-400 font-bold">+MYR {calculatedBonus.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono border-b border-slate-850 pb-2">
                      <span className="text-slate-400">Total Account Capital:</span>
                      <span className="text-white font-black">MYR {totalWalletValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="text-xs font-mono text-slate-400">Required Turnover:</span>
                      <div className="text-right">
                        <span className="text-lg text-cyan-400 font-mono font-black">
                          MYR {requiredTurnover.toLocaleString()}
                        </span>
                        <span className="block text-[9px] font-mono text-slate-500 uppercase">
                          ({turnoverRequirements[gameType]}x Turnover)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-850 text-[10px] text-slate-400 flex items-start gap-2 leading-relaxed normal-case">
                    <CheckCircle className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>
                      Earn this deposit match instantly. Sign up through the official portal at{' '}
                      <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline font-bold">winbox</a>.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Article Spotlights */}
            <div className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-12 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4.5 w-4.5 text-cyan-400" />
                    <h2 className="font-display text-lg font-black text-white uppercase tracking-tight">
                      Featured Scoop
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                    June 2026 Release
                  </span>
                </div>

                <div 
                  onClick={() => handleArticleClick(featuredArticle)}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8 cursor-pointer hover:border-slate-750 transition-all duration-350"
                >
                  <div className="absolute right-0 bottom-0 top-0 w-1/4 bg-gradient-to-l from-cyan-500/5 to-transparent pointer-events-none group-hover:from-cyan-500/10 transition-all duration-350"></div>
                  
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-md text-cyan-400 border border-slate-850 font-bold">
                        <Award className="h-3.5 w-3.5" />
                        LATEST RELEASE
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {featuredArticle.publishedDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {featuredArticle.readTime}
                      </span>
                    </div>

                    <h3 className="font-display text-xl md:text-2xl font-black text-white group-hover:text-cyan-300 transition-colors uppercase tracking-tight max-w-3xl">
                      {featuredArticle.title}
                    </h3>

                    <p className="text-xs md:text-sm text-slate-405 leading-relaxed max-w-4xl">
                      {featuredArticle.excerpt}
                    </p>

                    <div className="pt-2 flex items-center gap-1 text-xs font-mono text-cyan-400 font-bold group-hover:gap-2 transition-all">
                      <span>Read Complete Article</span>
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Filter and News Catalog Grid */}
            <div className="space-y-6">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4.5 w-4.5 text-cyan-400" />
                  <h2 className="font-display text-lg font-black text-white uppercase tracking-tight">
                    News Database ({processedArticles.length})
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  {/* Search */}
                  <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input 
                      type="text"
                      placeholder="Search articles..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 p-2 pl-9 text-xs text-white focus:outline-none focus:border-cyan-500 transition-all placeholder:text-slate-500"
                    />
                  </div>

                  {/* Sort Toggle */}
                  <button
                    onClick={() => setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest')}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-850 px-3 py-2 text-xs font-mono font-bold text-slate-350 tracking-wide transition-all uppercase"
                  >
                    <Filter className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{sortOrder === 'newest' ? 'Newest' : 'Oldest'} First</span>
                  </button>
                </div>
              </div>

              {processedArticles.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-850 bg-slate-950/20 p-12 text-center space-y-3">
                  <p className="text-sm text-slate-500 font-mono">No articles match your search parameters.</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-cyan-400 underline font-mono hover:text-cyan-300 font-bold"
                  >
                    Reset Query
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {processedArticles.map((article) => {
                    const isLatest = article.id === featuredArticle.id;
                    return (
                      <motion.div
                        key={article.id}
                        layout
                        onClick={() => handleArticleClick(article)}
                        className={`group relative overflow-hidden rounded-xl border p-5 cursor-pointer flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all duration-300 ${
                          isLatest ? 'border-cyan-500/30 bg-cyan-950/5' : 'border-slate-850 bg-slate-900'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {article.publishedDate}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {article.readTime}
                            </span>
                          </div>

                          <h4 className="font-display text-sm font-black text-white group-hover:text-cyan-350 transition-colors line-clamp-2 uppercase tracking-tight">
                            {article.title}
                          </h4>

                          <p className="text-xs text-slate-405 line-clamp-3 leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-850 flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 group-hover:text-cyan-400 transition-colors">
                          <span>Review Article</span>
                          <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          /* Reader Screen */
          <motion.div
            key="reader"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {/* Back controls */}
            <button
              onClick={handleCloseArticle}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-850 text-slate-300 px-4 py-2 font-mono text-xs uppercase tracking-widest font-bold transition-all active:scale-95"
            >
              <ArrowLeft className="h-4 w-4 text-cyan-400" />
              <span>Back to Database</span>
            </button>

            {/* Article container */}
            <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-10 space-y-8">
              {/* Header */}
              <div className="space-y-4 border-b border-slate-800 pb-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                  <span className="bg-slate-950 px-2.5 py-1 rounded border border-slate-850 text-cyan-400 font-bold">
                    WINBOX INTEL
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                    Published: {selectedArticle.publishedDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-cyan-500" />
                    {selectedArticle.readTime}
                  </span>
                </div>

                <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight leading-tight">
                  {selectedArticle.title}
                </h1>

                <p className="text-sm text-slate-350 leading-relaxed font-semibold italic border-l-2 border-cyan-400 pl-4 bg-slate-950/40 py-2.5 rounded-r">
                  {selectedArticle.excerpt}
                </p>
              </div>

              {/* Body Content */}
              <div className="space-y-6 text-sm text-slate-300 leading-relaxed font-sans">
                {selectedArticle.content.map((paragraph, idx) => (
                  <p key={idx} className="indent-0">
                    {renderParagraphWithLinks(paragraph)}
                  </p>
                ))}
              </div>

              {/* Navigation verification footer */}
              <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Shield className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                  <span>Verified Backlink Integration</span>
                </div>
                <div className="flex gap-4">
                  <a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    winbox
                  </a>
                  <a href="https://winbox666.online" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    winbox666
                  </a>
                </div>
              </div>
            </article>

            {/* Bottom next suggestion or read other articles */}
            <div className="flex justify-between items-center bg-slate-950/40 p-4 rounded-xl border border-slate-850">
              <span className="text-xs text-slate-500 font-mono">CONTINUE EXPLORING:</span>
              <button
                onClick={() => {
                  // Get index and move to next
                  const currentIndex = CASINO_ARTICLES.findIndex(a => a.id === selectedArticle.id);
                  const nextIndex = (currentIndex + 1) % CASINO_ARTICLES.length;
                  handleArticleClick(CASINO_ARTICLES[nextIndex]);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300"
              >
                <span>Read Next Article</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
