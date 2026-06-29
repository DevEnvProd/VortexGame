import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Swords, 
  Sparkles, 
  Zap, 
  Clock, 
  RotateCcw, 
  Award, 
  Check, 
  BookOpen, 
  ChevronRight,
  TrendingUp,
  Brain,
  Sliders,
  Play
} from 'lucide-react';
import { CategoryId, Article } from '../types';
import { CATEGORY_ARTICLES } from '../data';
import { slugify } from '../utils/router';

interface CategoryDetailProps {
  categoryId: 'rpg' | 'esports' | 'indie';
}

export default function CategoryDetail({ categoryId }: CategoryDetailProps) {
  const articles = CATEGORY_ARTICLES[categoryId] || [];
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Sync state with URL path
  useEffect(() => {
    const syncWithRoute = () => {
      const slug = window.location.pathname.substring(1);
      if (slug === categoryId) {
        setSelectedArticle(null);
      } else {
        const found = articles.find(article => slugify(article.title) === slug);
        if (found) {
          setSelectedArticle(found);
        }
      }
    };

    syncWithRoute();
    window.addEventListener('popstate', syncWithRoute);
    return () => window.removeEventListener('popstate', syncWithRoute);
  }, [categoryId, articles]);

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    window.history.pushState(null, '', `/${slugify(article.title)}`);
    window.dispatchEvent(new Event('popstate'));
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
    window.history.pushState(null, '', `/${categoryId}`);
    window.dispatchEvent(new Event('popstate'));
  };

  // RPG Interactive State - Moral Quest Simulator
  const [rpgKarma, setRpgKarma] = useState({ light: 50, dark: 50, shadow: 20 });
  const [activeQuestStep, setActiveQuestStep] = useState(0);
  const [questChoiceHistory, setQuestChoiceHistory] = useState<string[]>([]);

  // Esports Interactive State - Millisecond Reaction Trainer
  const [reflexState, setReflexState] = useState<'idle' | 'waiting' | 'ready' | 'clicked' | 'too_early'>('idle');
  const [startTime, setStartTime] = useState<number>(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [reactionAttempts, setReactionAttempts] = useState<number[]>([]);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

  // Indie State - Creative Pitch Generator
  const [pitchTheme, setPitchTheme] = useState('Grief & Acceptance');
  const [pitchMechanic, setPitchMechanic] = useState('Time-reversal step counts');
  const [pitchPalette, setPitchPalette] = useState('Warm Amber & Sepia');
  const [pitchGenerated, setPitchGenerated] = useState(false);

  // Reset states when category switches
  useEffect(() => {
    setSelectedArticle(null);
    setReflexState('idle');
    setReactionTime(null);
    setReactionAttempts([]);
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId]);

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [timeoutId]);

  // RPG Quests Data
  const RPG_QUESTS = [
    {
      prompt: 'A sentient artificial core controlling a deep-ocean biosphere is degrading. If you shut it down, the local aquatic ecosystem will adapt naturally, but the colony above will lose its infinite energy supply. What is your call?',
      choices: [
        { text: 'Override and deactivate the core. Nature must reclaim its balance.', light: 30, dark: 0, shadow: 10, label: 'Conservationist' },
        { text: 'Force-patch the core. The colony’s industrial survival overrides all.', light: 0, dark: 35, shadow: 10, label: 'Colonial Priority' },
        { text: 'Extract its raw core data to build a secondary generator later, leaving both to struggle in the short-term.', light: 10, dark: 10, shadow: 35, label: 'Opportunistic' }
      ]
    },
    {
      prompt: 'You discover that the ancient sorcerer who sealed the apocalyptic rift was actually an exiled royal who stole the energy from common peasants. The common folk want to tear down his legacy monument.',
      choices: [
        { text: 'Sustain the monument. True or false, the myth keeps the peace.', light: 25, dark: 10, shadow: 10, label: 'Statism' },
        { text: 'Support the peasants and dismantle the stone, revealing the dark truth.', light: 35, dark: 0, shadow: 15, label: 'Anarchy & Truth' },
        { text: 'Quietly blackmail the living descendants of the royal house using the scrolls.', light: 0, dark: 30, shadow: 35, label: 'Sly Extortion' }
      ]
    }
  ];

  const handleRpgChoice = (choice: typeof RPG_QUESTS[0]['choices'][0]) => {
    setRpgKarma(prev => ({
      light: Math.min(100, prev.light + choice.light),
      dark: Math.min(100, prev.dark + choice.dark),
      shadow: Math.min(100, prev.shadow + choice.shadow)
    }));
    setQuestChoiceHistory(prev => [...prev, choice.label]);
    if (activeQuestStep < RPG_QUESTS.length - 1) {
      setActiveQuestStep(prev => prev + 1);
    } else {
      setActiveQuestStep(-1); // Complete
    }
  };

  const resetRpgQuest = () => {
    setRpgKarma({ light: 50, dark: 50, shadow: 20 });
    setActiveQuestStep(0);
    setQuestChoiceHistory([]);
  };

  // Esports Click Reaction Speed Logic
  const startReflexTest = () => {
    setReflexState('waiting');
    setReactionTime(null);
    const delay = Math.random() * 2500 + 1500; // 1.5s to 4s
    const id = setTimeout(() => {
      setReflexState('ready');
      setStartTime(Date.now());
    }, delay);
    setTimeoutId(id);
  };

  const triggerReflexClick = () => {
    if (reflexState === 'waiting') {
      if (timeoutId) clearTimeout(timeoutId);
      setReflexState('too_early');
    } else if (reflexState === 'ready') {
      const duration = Date.now() - startTime;
      setReactionTime(duration);
      setReactionAttempts(prev => [...prev, duration]);
      setReflexState('clicked');
    }
  };

  const averageReflex = reactionAttempts.length > 0 
    ? Math.round(reactionAttempts.reduce((a, b) => a + b, 0) / reactionAttempts.length)
    : null;

  const getReflexRank = (ms: number) => {
    if (ms < 170) return 'Godlike: Esports Professional';
    if (ms < 210) return 'Elite: High-Tier Ranked';
    if (ms < 260) return 'Capable: Average Competitive Player';
    return 'Casual: Room for Optimization';
  };

  // Indie Pitch Generator Logic
  const THEMES = [
    'Overcoming loneliness in a cosmic lighthouse',
    'The memories of an old antique camera',
    'Deciphering an alien language before the sun sets',
    'A village where sound is completely outlawed',
    'Navigating high school through mental telepathy',
    'The brief life of a spark in a cold forest'
  ];
  const MECHANICS = [
    'Time moves only when your character blinks',
    'Combining visual shadows to form solid bridges',
    'No health bar; your weight dictates your movement speed',
    'Drawing runes on screen to control thermal drafts',
    'A gravity-shifting grapple hook tied to your heartbeat',
    'A language puzzle where words are physical items in your bag'
  ];
  const PALETTES = [
    'Cyberpunk Neon Cyan & Crimson',
    'Monochromatic Charcoal & Slate',
    'Pastel Watercolor & Soft Lavenders',
    'Muted Gameboy Emerald & Olive',
    'Chalk-board Monochrome White & Gray',
    'High-contrast Solarized Gold & Indigo'
  ];

  const rollPitch = () => {
    const t = THEMES[Math.floor(Math.random() * THEMES.length)];
    const m = MECHANICS[Math.floor(Math.random() * MECHANICS.length)];
    const p = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    setPitchTheme(t);
    setPitchMechanic(m);
    setPitchPalette(p);
    setPitchGenerated(true);
  };

  return (
    <div id={`category-${categoryId}`} className="space-y-12">
      {/* Category Thematic Header */}
      <div className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-4">
          <div className="rounded-xl p-3 bg-slate-900 border border-slate-700 text-cyan-400">
            {categoryId === 'rpg' && <Compass className="h-7 w-7" />}
            {categoryId === 'esports' && <Swords className="h-7 w-7" />}
            {categoryId === 'indie' && <Sparkles className="h-7 w-7" />}
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">Curated Pillar</span>
            <h1 className="font-display text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
              {categoryId === 'rpg' ? 'RPG & Interactive Narratives' : categoryId === 'esports' ? 'Tactical & Competitive Esports' : 'Alternative Indie Creations'}
            </h1>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Column: Curated Articles */}
        <div className="space-y-6 lg:col-span-7">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-4 w-4 text-cyan-400" />
            <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">Featured Technical Analyses</h2>
          </div>

          <div className="space-y-4">
            {articles.map(article => (
              <div 
                key={article.id}
                id={`cat-article-${article.id}`}
                onClick={() => handleArticleClick(article)}
                className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold">{article.publishedDate}</span>
                    <span className="h-1 w-1 rounded-full bg-slate-700"></span>
                    <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-widest">{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white uppercase tracking-tight group-hover:text-cyan-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-800/60 flex justify-end text-[10px] font-bold uppercase tracking-widest text-cyan-400 group-hover:text-cyan-300 items-center gap-1 transition-colors">
                  Analyze Methodology <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Unique Interactive Feature */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-6">
            
            {/* RPG FEATURE: Moral Choice Sim */}
            {categoryId === 'rpg' && (
              <div className="space-y-6">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                    <Sliders className="h-4 w-4 text-cyan-400" />
                    Moral Divergence Sim
                  </h3>
                  <span className="font-mono text-[9px] font-bold bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-slate-800 uppercase tracking-widest">
                    RPG Matrix
                  </span>
                </div>

                {activeQuestStep >= 0 ? (
                  <div className="space-y-4">
                    <div className="rounded-xl bg-slate-950 p-4.5 border border-slate-800">
                      <p className="font-mono text-[9px] font-bold text-cyan-400 uppercase tracking-widest mb-1.5">Quest Node {activeQuestStep + 1}</p>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {RPG_QUESTS[activeQuestStep].prompt}
                      </p>
                    </div>

                    <div className="space-y-2">
                      {RPG_QUESTS[activeQuestStep].choices.map((choice, idx) => (
                        <button
                          key={idx}
                          id={`rpg-choice-${idx}`}
                          onClick={() => handleRpgChoice(choice)}
                          className="w-full text-left p-4.5 rounded-xl border border-slate-800 bg-slate-950/40 hover:border-cyan-500 hover:bg-slate-950 text-xs text-slate-300 transition-all font-sans leading-relaxed"
                        >
                          {choice.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    <Award className="h-10 w-10 text-cyan-400 mx-auto animate-bounce" />
                    <div>
                      <h4 className="font-display font-bold text-white uppercase tracking-tight text-sm">Calibration Complete</h4>
                      <p className="text-xs text-slate-400 mt-1">Your alignment profile has stabilized based on interactive moral inputs.</p>
                    </div>

                    {/* Choice History Tags */}
                    <div className="flex flex-wrap gap-1.5 justify-center py-2">
                      {questChoiceHistory.map((label, i) => (
                        <span key={i} className="text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-950 border border-slate-800 px-2.5 py-1 rounded text-slate-300">
                          {label}
                        </span>
                      ))}
                    </div>

                    <button
                      id="reset-rpg-quest"
                      onClick={resetRpgQuest}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-all"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Re-calibrate Simulator
                    </button>
                  </div>
                )}

                {/* Karma Alignment Stats */}
                <div className="space-y-3 pt-4 border-t border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Character Vector Profile</span>
                  
                  {/* Light */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      <span>Altruism (Light Vector)</span>
                      <span className="text-cyan-400 font-bold">{rpgKarma.light} / 100</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden">
                      <div className="h-full bg-cyan-400" style={{ width: `${rpgKarma.light}%` }}></div>
                    </div>
                  </div>

                  {/* Dark */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      <span>Pragmatism (Dark Vector)</span>
                      <span className="text-cyan-400 font-bold">{rpgKarma.dark} / 100</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden">
                      <div className="h-full bg-cyan-400 opacity-60" style={{ width: `${rpgKarma.dark}%` }}></div>
                    </div>
                  </div>

                  {/* Shadow */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      <span>Chaos Index (Shadow Vector)</span>
                      <span className="text-cyan-400 font-bold">{rpgKarma.shadow} / 100</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden">
                      <div className="h-full bg-cyan-400 opacity-30" style={{ width: `${rpgKarma.shadow}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ESPORTS FEATURE: Reflex Aim / Clicker Minigame */}
            {categoryId === 'esports' && (
              <div className="space-y-6">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                    <Brain className="h-4 w-4 text-cyan-400" />
                    Neuro-Reflex Calibrator
                  </h3>
                  <span className="font-mono text-[9px] font-bold bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-slate-800 uppercase tracking-widest">
                    Precision
                  </span>
                </div>

                {/* Click Stage */}
                <div 
                  id="reflex-stage"
                  onClick={triggerReflexClick}
                  className={`relative rounded-2xl h-48 flex flex-col items-center justify-center cursor-pointer border transition-all text-center p-4 overflow-hidden select-none ${
                    reflexState === 'idle' 
                      ? 'border-slate-850 bg-slate-950 hover:border-slate-700' 
                      : reflexState === 'waiting'
                      ? 'border-cyan-500/30 bg-slate-950 cursor-not-allowed'
                      : reflexState === 'ready'
                      ? 'border-cyan-400 bg-cyan-400/20 shadow-[0_0_20px_rgba(34,211,238,0.1)]'
                      : reflexState === 'clicked'
                      ? 'border-slate-800 bg-slate-950'
                      : 'border-red-500/30 bg-slate-950'
                  }`}
                >
                  {reflexState === 'idle' && (
                    <div className="space-y-3 pointer-events-none">
                      <div className="mx-auto rounded-xl bg-slate-900 p-2.5 border border-slate-800 w-fit">
                        <Play className="h-5 w-5 text-cyan-400 ml-0.5" />
                      </div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">Test Reaction Latency</p>
                      <p className="text-[10px] text-slate-400 max-w-xs leading-normal">Wait for the card to turn CYAN, then tap instantly!</p>
                      <button 
                        id="start-reflex-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          startReflexTest();
                        }}
                        className="mt-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-[10px] uppercase tracking-widest px-4 py-2 rounded-lg transition-all"
                      >
                        Initialize test
                      </button>
                    </div>
                  )}

                  {reflexState === 'waiting' && (
                    <div className="space-y-1 pointer-events-none">
                      <div className="h-3 w-3 rounded-full bg-cyan-400 animate-ping mx-auto mb-3"></div>
                      <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest font-mono">STAND BY...</p>
                      <p className="text-[10px] text-slate-400 font-mono">Do not click until the visual card flashes cyan.</p>
                    </div>
                  )}

                  {reflexState === 'ready' && (
                    <div className="space-y-1 pointer-events-none animate-pulse">
                      <p className="text-base font-black text-cyan-400 uppercase tracking-widest font-mono">CLICK NOW!</p>
                    </div>
                  )}

                  {reflexState === 'clicked' && (
                    <div className="space-y-2 pointer-events-none">
                      <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Response Registered</p>
                      <h4 className="font-display font-black text-3xl text-white font-mono">{reactionTime} ms</h4>
                      <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">
                        {reactionTime ? getReflexRank(reactionTime) : ''}
                      </p>
                      <button 
                        id="restart-reflex-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          startReflexTest();
                        }}
                        className="mt-2 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold uppercase tracking-widest text-[9px] px-3 py-1.5 rounded-lg border border-slate-800"
                      >
                        Test Again
                      </button>
                    </div>
                  )}

                  {reflexState === 'too_early' && (
                    <div className="space-y-2 pointer-events-none">
                      <p className="text-xs font-bold text-red-400 uppercase tracking-widest font-mono">Invalid Trigger</p>
                      <p className="text-[10px] text-slate-450 font-mono">You tapped before target reached cyan.</p>
                      <button 
                        id="reset-early-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          startReflexTest();
                        }}
                        className="mt-2 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold uppercase tracking-widest text-[9px] px-3 py-1.5 rounded-lg border border-slate-800"
                      >
                        Reset Trigger
                      </button>
                    </div>
                  )}
                </div>

                {/* Score Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                  <div className="rounded-xl bg-slate-950 p-3.5 border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Attempts logged</p>
                    <p className="font-display font-bold text-lg text-white mt-0.5">{reactionAttempts.length}</p>
                  </div>
                  <div className="rounded-xl bg-slate-950 p-3.5 border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Average Latency</p>
                    <p className="font-display font-bold text-lg text-cyan-400 mt-0.5">
                      {averageReflex ? `${averageReflex} ms` : '—'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* INDIE FEATURE: Art pitch constraint builder */}
            {categoryId === 'indie' && (
              <div className="space-y-6">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-cyan-400" />
                    Artistic Pitch Draftsman
                  </h3>
                  <span className="font-mono text-[9px] font-bold bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-slate-800 uppercase tracking-widest">
                    Constraint Generator
                  </span>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Indie masterworks thrive within limitations. Generate visual, narrative, and mechanical presets to pitch your next micro-creation.
                  </p>

                  <div className="space-y-4 rounded-xl bg-slate-950 p-5 border border-slate-850">
                    {/* Theme */}
                    <div>
                      <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Atmospheric Theme</p>
                      <p className="text-xs font-bold text-cyan-400 mt-1 leading-relaxed uppercase tracking-wide">{pitchTheme}</p>
                    </div>

                    {/* Mechanic */}
                    <div>
                      <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Core Gameplay Restriction</p>
                      <p className="text-xs font-bold text-white mt-1 leading-relaxed">{pitchMechanic}</p>
                    </div>

                    {/* Palette */}
                    <div>
                      <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Color Restrictions</p>
                      <p className="text-xs font-bold text-slate-300 mt-1 leading-relaxed font-mono text-[11px]">{pitchPalette}</p>
                    </div>
                  </div>

                  <button
                    id="roll-pitch-btn"
                    onClick={rollPitch}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-950 transition-all font-mono"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Roll Artistic Restraints
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseArticle}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-850 pb-4">
                <button
                  id="close-reader-modal"
                  onClick={handleCloseArticle}
                  className="flex items-center gap-2 rounded-lg bg-slate-950 border border-slate-800 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-all"
                >
                  <Compass className="h-3.5 w-3.5" />
                  Close Analysis
                </button>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <Clock className="h-3.5 w-3.5" />
                  {selectedArticle.readTime}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest font-mono">
                  {selectedArticle.category.toUpperCase()} SEGMENT
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-black text-white uppercase tracking-tight leading-none">
                  {selectedArticle.title}
                </h2>
                <p className="text-xs text-slate-500 font-mono">Dated {selectedArticle.publishedDate}</p>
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

