
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene } from './components/QuantumScene';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Menu,
  X,
  BookOpen,
  Target,
  Calendar,
  Users,
  ClipboardCheck,
  Rocket,
  Sparkles,
  Info,
  Lightbulb,
  Cpu,
  Globe,
  Milestone,
  Eye,
  MessageSquare,
  Presentation,
  CheckCircle2,
  Trophy,
  FileText,
  ChevronLeft
} from 'lucide-react';

type TabId = 'overview'
  | 'curriculum'
  | 'teacher'
  | 'student'
  | 'assessment'
  | 'week1' | 'week2' | 'week3' | 'week4' | 'week5' | 'week6' | 'week7' | 'week8';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

const TABS: Tab[] = [
  { id: 'overview', label: 'Overview', icon: <Info size={18} /> },
  { id: 'curriculum', label: 'Curriculum Guide', icon: <Calendar size={18} /> },
  { id: 'teacher', label: 'Teacher Guide', icon: <Users size={18} /> },
  { id: 'student', label: 'Student Guide', icon: <BookOpen size={18} /> },
  { id: 'assessment', label: 'Assessment', icon: <ClipboardCheck size={18} /> },
  { id: 'week1', label: 'Week 1 – Earth Science', icon: <Globe size={18} /> },
  { id: 'week2', label: 'Week 2 – The Moon', icon: <Sparkles size={18} /> },
  { id: 'week3', label: 'Week 3 – Space Rovers', icon: <Rocket size={18} /> },
  { id: 'week4', label: 'Week 4 – Mars Exploration', icon: <Target size={18} /> },
  { id: 'week5', label: 'Week 5 – Life in Space', icon: <Milestone size={18} /> },
  { id: 'week6', label: 'Week 6 – Stars', icon: <Eye size={18} /> },
  { id: 'week7', label: 'Week 7 – AI in Space', icon: <Cpu size={18} /> },
  { id: 'week8', label: 'Week 8 – Black Holes', icon: <MessageSquare size={18} /> },
];

const Typewriter = ({ text, delay = 20, className = "" }: { text: string, delay?: number, className?: string }) => {
  const [displayText, setDisplayText] = React.useState('');
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isTyping, setIsTyping] = React.useState(true);

  React.useEffect(() => {
    setDisplayText('');
    setCurrentIndex(0);
    setIsTyping(true);
  }, [text]);

  React.useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else {
      setIsTyping(false);
    }
  }, [currentIndex, delay, text]);

  return (
    <span className={className}>
      {displayText}
      {isTyping && <span className="animate-pulse ml-1">|</span>}
    </span>
  );
};

const WEEKLY_TABS = ['week1', 'week2', 'week3', 'week4', 'week5', 'week6', 'week7', 'week8'];

const VideoBackground = ({ src }: { src: string }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [fadeOpacity, setFadeOpacity] = React.useState(1);

  React.useEffect(() => {
    setFadeOpacity(1);
  }, [src]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const timeLeft = video.duration - video.currentTime;

      if (timeLeft <= 2 && timeLeft > 0) {
        setFadeOpacity(1 - (timeLeft / 2));
      } else if (video.currentTime <= 2) {
        setFadeOpacity(1 - (video.currentTime / 2));
      } else {
        setFadeOpacity(0);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-0 bg-black overflow-hidden pointer-events-none">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        onTimeUpdate={handleTimeUpdate}
        className="w-full h-full object-contain"
      />
      <div
        className="absolute inset-0 bg-black pointer-events-none"
        style={{ opacity: fadeOpacity }}
      />
      <div className="absolute inset-0 bg-[#000a14]/45 pointer-events-none" />
    </div>
  );
};

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12">
    {subtitle && (
      <div className="text-nobel-gold font-bold text-xs tracking-[0.2em] uppercase mb-3">
        <Typewriter text={subtitle} />
      </div>
    )}
    <h2 className="font-serif text-4xl md:text-5xl text-[#f0f4ff] leading-tight">
      {typeof children === 'string' ? <Typewriter text={children} /> : children}
    </h2>
    <div className="w-20 h-1 bg-nobel-gold mt-6 opacity-60"></div>
  </div>
);

const Card = ({ title, children, icon: Icon, color = 'bg-[#111827]', onClick }: { title: string, children: React.ReactNode, icon?: any, color?: string, onClick?: () => void }) => (
  <div
    onClick={onClick}
    className={`${color} p-8 rounded-2xl border border-[#00d4ff]/15 shadow-sm transition-all duration-300 group ${onClick ? 'cursor-pointer hover:shadow-md hover:border-nobel-gold/30 hover:scale-[1.01]' : ''}`}
  >
    {Icon && <div className="mb-6 p-3 bg-[#0d1117] rounded-xl w-fit group-hover:bg-nobel-gold group-hover:text-white transition-colors duration-300"><Icon size={24} /></div>}
    <h3 className="font-serif text-2xl text-[#f0f4ff] mb-4">{title}</h3>
    <div className="text-[#8892a4] leading-relaxed font-light">{children}</div>
  </div>
);

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0d1117]/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-[#111827] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-[#00d4ff]/15"
        >
          <div className="p-8 md:p-12">
            <div className="flex justify-between items-start mb-8">
              <h3 className="font-serif text-3xl md:text-4xl text-[#f0f4ff]">{title}</h3>
              <button onClick={onClose} className="p-2 hover:bg-[#0d1117] rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="text-[#8892a4] text-lg leading-relaxed font-light">
              {children}
            </div>
            <div className="mt-12 flex justify-end">
              <button onClick={onClose} className="px-8 py-3 bg-nobel-gold text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-nobel-gold/90 transition-all">
                Close Mission Brief
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const Accordion = ({ title, children, isOpen, onClick, icon: Icon }: { title: string, children: React.ReactNode, isOpen: boolean, onClick: () => void, icon?: any }) => (
  <div className={`border border-[#00d4ff]/15 rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-[#111827] shadow-md border-nobel-gold/30' : 'bg-[#111827] hover:bg-[#111827]'}`}>
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-6 text-left"
    >
      <div className="flex items-center gap-4">
        {Icon && <div className={`p-2 rounded-lg transition-colors ${isOpen ? 'bg-nobel-gold text-white' : 'bg-[#111827] text-[#8892a4]'}`}><Icon size={20} /></div>}
        <h4 className="font-serif text-xl text-[#f0f4ff]">{title}</h4>
      </div>
      <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-nobel-gold' : 'text-[#8892a4]'}`}>
        <ArrowRight size={20} className="rotate-90" />
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <div className="p-6 pt-0 border-t border-[#00d4ff]/10 bg-[#111827]/50">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

// ── Web Audio helper ──────────────────────────────────────────────────────────
function playTone(freq: number, type: OscillatorType = 'sine', dur = 0.25, vol = 0.3) {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  } catch { }
}
function playSuccess() { [440, 554, 659, 880].forEach((f, i) => setTimeout(() => playTone(f, 'sine', 0.3), i * 80)); }
function playClick() { playTone(600, 'square', 0.1, 0.2); }
function playPop() { playTone(300, 'sine', 0.15, 0.25); }

// ── Mini-Game Modal Shell ─────────────────────────────────────────────────────
const MiniGameModal = ({ isOpen, onClose, title, revealText, won, gameSlot }: {
  isOpen: boolean; onClose: () => void; title: string; revealText: string; won: boolean; gameSlot: React.ReactNode;
}) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} className="absolute inset-0 bg-[#0d1117]/70 backdrop-blur-sm" />
        <motion.div initial={{ opacity: 0, scale: 0.88, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.88, y: 24 }}
          className="relative bg-[#111827] w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-[#00d4ff]/15 flex flex-col md:flex-row" style={{ minHeight: '460px' }}>
          <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 hover:bg-[#0d1117] rounded-full transition-colors"><X size={22} /></button>
          {/* Left – game */}
          <div className="flex-1 bg-[#0a0e1a] flex flex-col items-center justify-center p-8 border-r border-[#00d4ff]/10 min-h-[300px]">
            {gameSlot}
          </div>
          {/* Right – details */}
          <div className="flex-1 flex flex-col justify-center p-10">
            <div className="text-nobel-gold font-bold text-xs tracking-[0.2em] uppercase mb-3">Mission Brief</div>
            <h3 className="font-serif text-3xl text-[#f0f4ff] mb-6">{title}</h3>
            <AnimatePresence>
              {won ? (
                <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-[#8892a4] text-base leading-relaxed font-light">
                  {revealText}
                </motion.p>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col gap-3">
                  <div className="w-full h-3 bg-[#0d1117] rounded-full overflow-hidden"><div className="h-full w-1/4 bg-nobel-gold/30 rounded-full animate-pulse" /></div>
                  <p className="text-[#8892a4] text-sm italic">Complete the challenge to unlock the full mission brief…</p>
                </motion.div>
              )}
            </AnimatePresence>
            {won && (
              <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                onClick={onClose} className="mt-8 self-start px-7 py-3 bg-nobel-gold text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-nobel-gold/90 transition-all">
                Close Mission Brief
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

// ── Game 1: Bullseye Shooter ──────────────────────────────────────────────────
const BullseyeGame = ({ onWin }: { onWin: () => void }) => {
  const [arrows, setArrows] = React.useState<{ x: number, y: number, id: number }[]>([]);
  const [stars, setStars] = React.useState<{ x: number, y: number, id: number }[]>([]);
  const [won, setWon] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const idRef = React.useRef(0);
  const handleShoot = (e: React.MouseEvent | React.TouchEvent) => {
    if (won) return;
    const rect = ref.current!.getBoundingClientRect();
    const cx = rect.left + rect.width / 2; const cy = rect.top + rect.height / 2;
    const px = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const py = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    const id = idRef.current++;
    setArrows(a => [...a, { x: px - rect.left, y: py - rect.top, id }]);
    const dist = Math.hypot(px - cx, py - cy);
    if (dist < 36) {
      playSuccess();
      const newStars = Array.from({ length: 8 }, (_, i) => ({ x: 50 + 40 * Math.cos(i * Math.PI / 4), y: 50 + 40 * Math.sin(i * Math.PI / 4), id: idRef.current++ }));
      setStars(newStars); setWon(true); setTimeout(onWin, 600);
    } else { playTone(220, 'sawtooth', 0.15); }
  };
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <p className="text-[#8892a4] text-xs text-center">Hit the bullseye! Point your mouse and left-click to shoot.</p>
      <div ref={ref} onClick={handleShoot} onTouchStart={handleShoot}
        className="relative w-48 h-48 cursor-crosshair select-none" style={{ touchAction: 'none' }}>
        {[80, 60, 40, 20].map((s, i) => (
          <div key={i} className="absolute rounded-full border-2 border-[#8892a4]/30" style={{
            background: ['#fff', '#f5f5dc', '#00d4ff', '#8B0000'][i],
            width: s * 2, height: s * 2, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: won ? 0.6 : 1
          }} />
        ))}
        {arrows.map(a => (
          <motion.div key={a.id} initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }}
            className="absolute w-2 h-2 bg-[#0d1117] rounded-full -translate-x-1 -translate-y-1 pointer-events-none"
            style={{ left: a.x, top: a.y }} />
        ))}
        {stars.map(s => (
          <motion.div key={s.id} initial={{ scale: 0, opacity: 1 }} animate={{ scale: 1.5, opacity: 0 }} transition={{ duration: 0.6 }}
            className="absolute text-nobel-gold text-lg pointer-events-none" style={{ left: `${s.x}%`, top: `${s.y}%` }}>★</motion.div>
        ))}
        {won && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 flex items-center justify-center text-3xl pointer-events-none">🎯</motion.div>}
      </div>
    </div>
  );
};

// ── Game 2: Rocket Launch ─────────────────────────────────────────────────────
const RocketGame = ({ onWin }: { onWin: () => void }) => {
  const [launched, setLaunched] = React.useState(false);
  const [won, setWon] = React.useState(false);
  const launch = () => {
    if (launched) return;
    setLaunched(true);
    playTone(120, 'sawtooth', 1.2, 0.4);
    setTimeout(() => { playSuccess(); setWon(true); setTimeout(onWin, 500); }, 1400);
  };
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <p className="text-[#8892a4] text-xs text-center">Launch the rocket! Click the ignition button to blast off.</p>
      <div className="relative h-48 w-32 flex flex-col items-center justify-end overflow-hidden">
        <motion.div animate={launched ? { y: -240, opacity: 0 } : { y: 0, opacity: 1 }} transition={{ duration: 1.4, ease: 'easeIn' }}
          className="relative flex flex-col items-center z-10">
          <div className="text-5xl">🚀</div>
          {launched && (
            <motion.div initial={{ scaleY: 0, opacity: 1 }} animate={{ scaleY: [1, 1.8, 0.6, 2], opacity: [1, 1, 0.8, 0] }} transition={{ duration: 1.4 }}
              className="absolute top-12 text-2xl origin-top">🔥</motion.div>
          )}
        </motion.div>
        {launched && Array.from({ length: 6 }).map((_, i) => (
          <motion.div key={i} initial={{ y: 0, x: 0, opacity: 1 }} animate={{ y: 60 + i * 10, x: (i % 2 === 0 ? -1 : 1) * 20, opacity: 0 }} transition={{ duration: 0.8 + i * 0.1, delay: i * 0.05 }}
            className="absolute bottom-0 text-sm pointer-events-none">⭐</motion.div>
        ))}
        <div className="absolute bottom-0 w-full h-3 bg-[#0d1117] rounded" />
      </div>
      <button onClick={launch} disabled={launched}
        className={`px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-widest transition-all ${launched ? 'bg-[#0d1117] text-[#8892a4] cursor-not-allowed' : 'bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-red-200'}`}>
        {won ? 'Launched! 🚀' : launched ? 'Launching…' : '🔥 Ignition'}
      </button>
    </div>
  );
};

// ── Game 3: Calendar Flip ─────────────────────────────────────────────────────
const CalendarFlipGame = ({ onWin }: { onWin: () => void }) => {
  const [flipped, setFlipped] = React.useState(0);
  const total = 8;
  const flip = () => {
    if (flipped >= total) return;
    playPop();
    const next = flipped + 1;
    setFlipped(next);
    if (next === total) { setTimeout(() => { playSuccess(); setTimeout(onWin, 400); }, 200); }
  };
  const weeks = ['Earth', 'Moon', 'Rovers', 'Mars', 'Life', 'Stars', 'AI', 'Spacetime'];
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <p className="text-[#8892a4] text-xs text-center">Flip through the 8 weeks! Click each page to reveal the journey.</p>
      <div className="relative w-36 h-44 cursor-pointer select-none" onClick={flip} style={{ perspective: '600px' }}>
        {Array.from({ length: total - flipped }).map((_, i) => {
          const stackIdx = (total - flipped) - 1 - i;
          return (
            <motion.div key={total - stackIdx}
              initial={false}
              animate={i === (total - flipped - 1) ? { rotateX: 0 } : {}}
              className="absolute inset-0 rounded-xl border border-[#00d4ff]/15 shadow-sm flex flex-col items-center justify-center"
              style={{
                background: `hsl(${40 + stackIdx * 8},60%,${95 - stackIdx * 2}%)`,
                transformOrigin: 'top center',
                zIndex: total - stackIdx,
                top: stackIdx * 2,
                left: stackIdx * 2,
                bottom: stackIdx * 2,
              }}>
              <div className="text-3xl font-serif font-bold text-nobel-gold">0{total - stackIdx}</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#8892a4] mt-1">{weeks[total - stackIdx - 1]}</div>
            </motion.div>
          );
        })}
        {flipped === total && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 flex items-center justify-center text-4xl">🗓️</motion.div>
        )}
      </div>
      <div className="flex gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className={`w-3 h-3 rounded-full transition-all ${i < flipped ? 'bg-nobel-gold' : 'bg-[#0d1117]'}`} />
        ))}
      </div>
      <p className="text-xs text-[#8892a4]">{flipped}/{total} weeks flipped</p>
    </div>
  );
};

// ── Game 4: Block Stack ───────────────────────────────────────────────────────
const BlockStackGame = ({ onWin }: { onWin: () => void }) => {
  const labels = ['Inquiry', 'Technology', 'Communication', 'Innovation'];
  const colors = ['#00d4ff', '#8B6914', '#D4B07A', '#A0793A'];
  const [caught, setCaught] = React.useState<number[]>([]);
  const [active, setActive] = React.useState(0);
  const [pos, setPos] = React.useState(0);
  const won = caught.length === labels.length;
  React.useEffect(() => {
    if (won || active >= labels.length) return;
    let dir = 1; let p = 0;
    const iv = setInterval(() => {
      p += dir * 4;
      if (p > 100) dir = -1;
      if (p < 0) dir = 1;
      setPos(p);
    }, 30);
    return () => clearInterval(iv);
  }, [active, won]);
  const catchBlock = () => {
    if (active >= labels.length || won) return;
    playClick();
    setCaught(c => [...c, active]);
    const next = active + 1;
    setActive(next);
    if (next === labels.length) { setTimeout(() => { playSuccess(); setTimeout(onWin, 500); }, 150); }
  };
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <p className="text-[#8892a4] text-xs text-center">Stack the blocks! Click each block as it moves to catch it.</p>
      <div className="relative w-full h-44 flex flex-col-reverse items-center justify-start overflow-hidden">
        {caught.map((idx, si) => (
          <motion.div key={idx} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="w-28 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold tracking-widest uppercase shadow-md mb-0.5"
            style={{ background: colors[idx] }}>
            {labels[idx]}
          </motion.div>
        ))}
        {!won && active < labels.length && (
          <motion.div animate={{ x: `${pos - 50}%` }} transition={{ duration: 0 }} onClick={catchBlock}
            className="absolute top-2 w-28 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold tracking-widest uppercase cursor-pointer shadow-md"
            style={{ background: colors[active] }}>
            {labels[active]}
          </motion.div>
        )}
        {won && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-0 text-2xl">🏆</motion.div>}
      </div>
      {!won && active < labels.length && (
        <button onClick={catchBlock} className="px-5 py-2 bg-[#0d1117] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-stone-700 transition-all">
          Catch!
        </button>
      )}
    </div>
  );
};

// ── Game 5: Circuit Connector ─────────────────────────────────────────────────
const CircuitGame = ({ onWin }: { onWin: () => void }) => {
  type Pt = { x: number, y: number };
  const nodes: Pt[] = [{ x: 40, y: 80 }, { x: 160, y: 30 }, { x: 160, y: 130 }];
  const [lines, setLines] = React.useState<{ a: number, b: number }[]>([]);
  const [dragging, setDragging] = React.useState<number | null>(null);
  const [cursor, setCursor] = React.useState<Pt>({ x: 0, y: 0 });
  const [lit, setLit] = React.useState(false);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const needed = [[0, 1], [0, 2], [1, 2]];
  const connected = (a: number, b: number) => lines.some(l => (l.a === a && l.b === b) || (l.a === b && l.b === a));
  const allDone = needed.every(([a, b]) => connected(a, b));

  const getSVGPt = (e: React.MouseEvent | React.TouchEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    const cx = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const cy = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    return { x: cx - r.left, y: cy - r.top };
  };
  const onNodeDown = (i: number, e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault(); if (allDone) return;
    setDragging(i); setCursor(getSVGPt(e));
  };
  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragging === null) return; e.preventDefault(); setCursor(getSVGPt(e));
  };
  const onUp = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragging === null) return;
    const pt = getSVGPt(e);
    const target = nodes.findIndex((n, i) => i !== dragging && Math.hypot(n.x - pt.x, n.y - pt.y) < 24);
    if (target >= 0 && !connected(dragging, target)) {
      playClick();
      const newLines = [...lines, { a: dragging, b: target }];
      setLines(newLines);
      const allNowDone = needed.every(([a, b]) => newLines.some(l => (l.a === a && l.b === b) || (l.a === b && l.b === a)));
      if (allNowDone) { setTimeout(() => { setLit(true); playSuccess(); setTimeout(onWin, 600); }, 100); }
    }
    setDragging(null);
  };
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <p className="text-[#8892a4] text-xs text-center">Connect the circuit! Drag from one node to another to link them.</p>
      <svg ref={svgRef} width="200" height="160" className="cursor-crosshair select-none touch-none"
        onMouseMove={onMove} onMouseUp={onUp} onTouchMove={onMove} onTouchEnd={onUp}>
        {/* existing lines */}
        {lines.map((l, i) => (
          <line key={i} x1={nodes[l.a].x} y1={nodes[l.a].y} x2={nodes[l.b].x} y2={nodes[l.b].y}
            stroke={lit ? '#00d4ff' : '#1a1a1a'} strokeWidth="3" strokeLinecap="round"
            style={{ filter: lit ? 'drop-shadow(0 0 6px #00d4ff)' : undefined }} />
        ))}
        {/* drag line */}
        {dragging !== null && (
          <line x1={nodes[dragging].x} y1={nodes[dragging].y} x2={cursor.x} y2={cursor.y}
            stroke="#00d4ff" strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" />
        )}
        {/* nodes */}
        {nodes.map((n, i) => (
          <g key={i} onMouseDown={e => onNodeDown(i, e)} onTouchStart={e => onNodeDown(i, e)}>
            <circle cx={n.x} cy={n.y} r="18" fill={lit ? '#00d4ff' : 'white'} stroke={lit ? '#00d4ff' : '#1a1a1a'} strokeWidth="2.5"
              style={{ filter: lit ? 'drop-shadow(0 0 8px #00d4ff)' : undefined, cursor: 'grab' }} />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="11" fill={lit ? 'white' : '#1a1a1a'} fontWeight="bold">{i + 1}</text>
          </g>
        ))}
      </svg>
      {allDone && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-nobel-gold font-bold tracking-widest uppercase">Circuit Complete! ⚡</motion.p>}
    </div>
  );
};

const WEEK_DATA: Record<string, any> = {
  '1': {
    title: 'Earth Science',
    video: 'videos/earth.mp4',
    shortDesc: 'Analyzing planetary systems and environmental stability.',
    bigQuestion: 'How can we sustain life on a closed-loop system like Earth or a space station?',
    spaceSkill: 'System Equilibrium Mapping',
    detail: 'Students investigate Earth as a delicate ecosystem. They explore the feedback loops that maintain atmospheric balance and water cycles, translating these concepts into requirements for artificial life-support systems.',
    activities: {
      'Monday': { activity: 'Planetary Systems Analysis', output: 'System Map' },
      'Tuesday': { activity: 'Closed-Loop Research', output: 'Equilibrium Report' },
      'Wednesday': { activity: 'Life Support Simulation', output: 'Oxygen/CO2 Calculation' },
      'Thursday': { activity: 'Ecosystem Digital Build', output: 'Virtual Biome' },
      'Friday': { activity: 'Sustainability Presentation', output: 'Final Narrative' }
    }
  },
  '2': {
    title: 'The Moon',
    video: 'videos/moon.mp4',
    shortDesc: 'Investigating lunar geography and orbital mechanics.',
    bigQuestion: 'What are the geological and physical requirements for a permanent lunar base?',
    spaceSkill: 'Lunar Trajectory Calculation',
    detail: 'This module covers the Moon’s formation, its geological composition (regolith), and the physics of lunar orbits. Students design a hypothetical base considering extreme temperatures and solar radiation.',
    activities: {
      'Monday': { activity: 'Lunar Geology Study', output: 'Regolith Analysis' },
      'Tuesday': { activity: 'Mapping Shackleton Crater', output: 'Topographic Map' },
      'Wednesday': { activity: 'Orbital Transfer Maneuvers', output: 'Delta-V Worksheet' },
      'Thursday': { activity: '3D Habitat Modeling', output: 'Base Design' },
      'Friday': { activity: 'Lunar Colonization Pitch', output: 'Final Presentation' }
    }
  },
  '3': {
    title: 'Space Rovers',
    video: 'videos/rover.mp4',
    shortDesc: 'Deconstructing the engineering and logic of robotic surface explorers.',
    bigQuestion: 'How can autonomous logic systems overcome extreme environmental obstacles on other planets?',
    spaceSkill: 'Algorithmic Pathfinding',
    detail: 'Students dive into the world of robotics and sensor fusion. They learn how rovers like Perseverance use LIDAR and cameras to navigate Mars without real-time human control.',
    activities: {
      'Monday': { activity: 'Rover Components Anatomy', output: 'Hardware Diagram' },
      'Tuesday': { activity: 'Sensor Logic Synthesis', output: 'Decision Tree' },
      'Wednesday': { activity: 'Pathfinding Code Lab', output: 'Navigation Algorithm' },
      'Thursday': { activity: 'Rover Simulation Run', output: 'Test Flight Video' },
      'Friday': { activity: 'Robotic Mission Briefing', output: 'Final Presentation' }
    }
  },
  '4': {
    title: 'Mars Exploration',
    video: 'videos/marsexplore.mp4',
    shortDesc: 'Navigating the logistics and survival challenges of the Red Planet.',
    bigQuestion: 'What are the primary engineering hurdles for human survival on Mars?',
    spaceSkill: 'Habitat Resource Management',
    detail: 'Mars presents a hostile environment. Students study the Martian atmosphere, soil toxicity, and the logistical nightmare of a 7-month journey.',
    activities: {
      'Monday': { activity: 'Martian Environment Survey', output: 'Atmospheric Log' },
      'Tuesday': { activity: 'ISRU Technology Research', output: 'Resource Plan' },
      'Wednesday': { activity: 'Radiation Shielding Math', output: 'Shielding Calc' },
      'Thursday': { activity: 'Mars Base Visualizer', output: 'AI Image/Video' },
      'Friday': { activity: 'Mars Survival Strategy', output: 'Final Presentation' }
    }
  },
  '5': {
    title: 'Life in Space',
    video: 'videos/lifespace.mp4',
    shortDesc: 'Examining biological requirements for long-duration space habitation.',
    bigQuestion: 'How does microgravity affect biological systems over extended periods?',
    spaceSkill: 'Biological Life Support Integration',
    detail: 'Focusing on human physiology, students learn about muscle atrophy, bone density loss, and the psychology of isolation in deep space.',
    activities: {
      'Monday': { activity: 'Physiological Impact Study', output: 'Body System Map' },
      'Tuesday': { activity: 'Hydroponics & Nutrition', output: 'Space Diet Plan' },
      'Wednesday': { activity: 'Centrifugal Gravity Design', output: 'Spin Calc' },
      'Thursday': { activity: 'Life Support Interface', output: 'UX Design Mockup' },
      'Friday': { activity: 'Human Factors Report', output: 'Final Presentation' }
    }
  },
  '6': {
    title: 'Stars',
    video: 'videos/stars.mp4',
    shortDesc: 'Understanding stellar evolution and nuclear astrophysics.',
    bigQuestion: 'How do stellar life cycles influence the chemical composition of the universe?',
    spaceSkill: 'Spectral Analysis',
    detail: 'From Nebulae to Supernovae, students track the life of a star. They learn how nuclear fusion creates the elements necessary for life.',
    activities: {
      'Monday': { activity: 'H-R Diagram Workshop', output: 'Star Classification' },
      'Tuesday': { activity: 'Nucleosynthesis Research', output: 'Element Origin Map' },
      'Wednesday': { activity: 'Spectroscopy Lab', output: 'Chemical Signature' },
      'Thursday': { activity: 'Stellar Evolution Video', output: 'Animation/Edit' },
      'Friday': { activity: 'The Cosmic Connection', output: 'Final Presentation' }
    }
  },
  '7': {
    title: 'AI in Space',
    video: 'videos/aispace.mp4',
    shortDesc: 'Exploring machine learning applications in autonomous space missions.',
    bigQuestion: 'To what extent can AI replace human decision-making in deep space exploration?',
    spaceSkill: 'Neural Network Training Logic',
    detail: 'AI is critical for deep space. Students explore how machine learning helps process vast amounts of data from telescopes and manages autonomous spacecraft.',
    activities: {
      'Monday': { activity: 'AI Fundamentals for Space', output: 'Logic Flowchart' },
      'Tuesday': { activity: 'Data Processing Workshop', output: 'Pattern Recognition' },
      'Wednesday': { activity: 'Autonomous Navigation AI', output: 'Neural Logic Map' },
      'Thursday': { activity: 'AI-Generated Space Art', output: 'Technical Artifact' },
      'Friday': { activity: 'AI Ethics in Discovery', output: 'Final Presentation' }
    }
  },
  '8': {
    title: 'Spacetime',
    video: 'videos/blackhole.mp4',
    shortDesc: 'Physics-based investigation into spacetime curvature: Black Holes vs. Wormholes.',
    bigQuestion: 'How do extreme gravitational fields warp our understanding of time and space?',
    spaceSkill: 'Relativistic Vector Mapping',
    detail: 'The final week explores General Relativity. Students visualize the fabric of spacetime and the extreme physics of black holes.',
    activities: {
      'Monday': { activity: 'General Relativity Intro', output: 'Spacetime Model' },
      'Tuesday': { activity: 'Black Hole Event Horizons', output: 'Physics Report' },
      'Wednesday': { activity: 'Time Dilation Math', output: 'Time Calc' },
      'Thursday': { activity: 'Visualizing Singularity', output: 'CGI/Visual Tool' },
      'Friday': { activity: 'Grand Unified Theory', output: 'Final Presentation' }
    }
  }
};

const MOON_TEACHER_GUIDE = {
  title: "Week 2: The Moon — Teacher's Guide",
  materials: ["Notebook", "Pencil", "Pen", "Computer", "Internet"],
  days: [
    {
      day: "Monday",
      theme: "Study Skills and Questioning",
      activities: ["Study Skills PPT & Video", "Moon Introduction Video", "Vocabulary Watercolor (Satellites, Moon, etc.)"],
      outputs: ["Quick Note Taking Exercise", "Vocabulary Section of Notebook"],
      hour1: "Students watch a video on quick note-taking and apply it to a short PPT and video about the Moon.",
      hour2: "Students begin their watercolor vocabulary section, illustrating key terms like 'Satellite' and 'Regolith'.",
      links: [
        { label: "Quick Note taking skills", url: "https://www.youtube.com/watch?v=8trrhJBKEfo" },
        { label: "View PPT", url: "https://www.canva.com/design/DAGac6rMEVY/ro4azTZQl9nxzjUMCdmTJw/edit" },
        { label: "Watch Video", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Interactive Quiz", url: "https://ahaslides.com/JMOMD" },
        { label: "Manual Quiz", url: "https://docs.google.com/document/d/141Qdy4M-j-zjIRnqFE3qjowIVa1AMYob6HRvW9lfAB4/edit" },
        { label: "Conundrum video", url: "https://www.youtube.com/watch?v=riXop2EySiA" },
        { label: "Chocolate conundrum (2/4 students)", url: "https://www.youtube.com/watch?v=o_P1Qrzy1pQ" },
        { label: "Conundrum video (3 students)", url: "https://www.youtube.com/watch?v=HRwmYoORRWE" },
        { label: "Open Worksheet 1B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Ensure vocabulary sketches are completed."
    },
    {
      day: "Tuesday",
      theme: "Orienteering & Digital Research",
      activities: ["Orienteering Lesson (Mapping the Moon)", "Digital Research Guide", "Lunar Topography Research"],
      outputs: ["Worksheet 2A (Orienteering Map)", "Worksheet 2B (Research Worksheet)"],
      hour1: "Students watch orienteering videos and map out Shackleton Crater using topographical references.",
      hour2: "Introduction to 'Researching like a Pro'. Students start investigating lunar resource distribution (ice, minerals).",
      links: [
        { label: "Orienteering video (The Map)", url: "https://www.youtube.com/watch?v=m60XVsGOchk" },
        { label: "Orienteering video (Planning The Route)", url: "https://www.youtube.com/watch?v=2Qp6tgN9ppM" },
        { label: "Worksheet 2A", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Worksheet 2B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Research guide", url: "https://kids.nationalgeographic.com/homework-help/article/how-to-research-like-a-pro" }
      ],
      homework: "Finish the preliminary research log for Shackleton Crater."
    },
    {
      day: "Wednesday",
      theme: "Engineering & Trajectories",
      activities: ["Space Shuttle Mechanics Video", "Orbital Delta-V Worksheet", "Trajectory Quiz"],
      outputs: ["Quiz 3A", "Worksheet 3B (Delta-V Calculations)"],
      hour1: "Deconstructing the engineering of lunar transit. Students watch a video on Space Shuttle logistics.",
      hour2: "Mathematical application: calculating simple trajectories and understanding orbital mechanics for a moon base.",
      links: [
        { label: "Space Shuttle video", url: "https://www.youtube.com/watch?v=cFBRawYov00" },
        { label: "Take Quiz 3A", url: "https://docs.google.com/document/d/141Qdy4M-j-zjIRnqFE3qjowIVa1AMYob6HRvW9lfAB4/edit" },
        { label: "AHA Slides Quiz", url: "https://ahaslides.com/JMOMD" },
        { label: "Open Worksheet 3B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Finalize Delta-V calculations for Friday's presentation."
    },
    {
      day: "Thursday",
      theme: "Technical Production",
      activities: ["Mind Mapping for Presentations", "AI Visual Synthesis", "Digital Habitat Build"],
      outputs: ["Habitat Mockup", "Draft Slideshow"],
      hour1: "Students use mind-mapping techniques to organize their Friday pitch. Introduction to AI image generators.",
      hour2: "Digital asset creation: students build a visual representation of their lunar base using Canva or Freepik.",
      links: [
        { label: "Mind Mapping tutorial", url: "https://www.youtube.com/watch?v=xCyjFipytRE" },
        { label: "Freepik AI", url: "https://www.freepik.com/ai/image-generator" },
        { label: "Canva", url: "https://www.canva.com" }
      ],
      homework: "Prepare final speech notes for the Moon Base pitch."
    },
    {
      day: "Friday",
      theme: "Mission Summit & Communication",
      activities: ["Peer Review Rehearsals", "Lunar Base Final Pitch", "Grading & Feedback"],
      outputs: ["Final Graded Presentation", "Peer Review Sheet"],
      hour1: "Final rehearsals. Students review the grading rubric and provide constructive feedback to one another.",
      hour2: "The Summit: Students present their permanent lunar base designs to the Mission Commanders.",
      links: [
        { label: "Grading rubric", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ]
    }
  ]
};

const MARS_TEACHER_GUIDE = {
  title: "Week 4: Mars Exploration — Teacher's Guide",
  materials: ["Notebook", "Pencil", "Pen", "Computer", "Internet"],
  days: [
    {
      day: "Monday",
      theme: "Study Skills and Questioning",
      activities: ["Central Theme Learning + Conundrums"],
      outputs: ["Short quiz + Big Question worksheet"],
      hour1: "Introduction to the class flow. Introduction to Color Coding and Iconization: Orange (Facts), Purple (Data/Numbers), Red (Questions). Activity: NASA Space Place Mars study.",
      hour2: "What is a conundrum? Brainstorming activity with chocolate conundrum (2, 3, or 4 students). Presentations via Quicktime.",
      links: [
        { label: "Watch Video (Topic)", url: "https://spaceplace.nasa.gov/mars/" },
        { label: "Open Worksheet (Highlighting)", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Watch Video (Conundrum)", url: "https://www.youtube.com/watch?v=riXop2EySiA" },
        { label: "Read Article (Recap)", url: "https://example.com/conundrum-recap" },
        { label: "Watch Video (2/4 students)", url: "https://www.youtube.com/watch?v=o_P1Qrzy1pQ" },
        { label: "Watch Video (3 students)", url: "https://www.youtube.com/watch?v=HRwmYoORRWE" },
        { label: "Open Worksheet 1B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Provide 5 words with meanings related to your conundrum."
    },
    {
      day: "Tuesday",
      theme: "Orienteering and Research",
      activities: ["Orienteering/Mapping + Research"],
      outputs: ["Problem-solving map worksheet + Research findings"],
      hour1: "Orienteering - The Map and Planning The Route. Filling out the map and presenting via Quicktime.",
      hour2: "Mars video. Explanation of research using Google, AI, and Wikipedia. Researching like a Pro guide.",
      links: [
        { label: "Watch Video (Map)", url: "https://www.youtube.com/watch?v=m60XVsGOchk" },
        { label: "Watch Video (Route)", url: "https://www.youtube.com/watch?v=2Qp6tgN9ppM" },
        { label: "Open Worksheet 2A", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Watch Video (Mars)", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Researching like a Pro", url: "https://kids.nationalgeographic.com/homework-help/article/how-to-research-like-a-pro" },
        { label: "Open Worksheet 2B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Would you go to Mars? Why or why not?"
    },
    {
      day: "Wednesday",
      theme: "Space and Problem Solving",
      activities: ["Space Exploration + Solution to the Problem"],
      outputs: ["Short quiz + Worksheet connecting space skills to problem"],
      hour1: "Puzzle finder. Space Skill: Terraforming. Discussion while playing videos. Quiz and Canva exercise.",
      hour2: "Space Skill: Terraforming. How to fill out the form. Connecting space skills to solve the problem.",
      links: [
        { label: "Open Puzzle Maker", url: "https://www.discoveryeducation.com/free-puzzlemaker/" },
        { label: "Watch Video (Terraforming)", url: "https://www.youtube.com/watch?v=G-O3Zp93uH8" },
        { label: "Watch Video (Exploration)", url: "https://www.youtube.com/watch?v=D8pnmwOXhoY" },
        { label: "Take Quiz", url: "https://ahaslides.com/JMOMD" },
        { label: "Open Worksheet 3B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      terraformingCard: {
        title: "How to Terraform Mars?",
        steps: [
          "Install a magnetic shield in a Lagrangian orbit which generates a magnetic field similar to Earth so the Martian atmosphere stays protected.",
          "Increase the temperature by introducing greenhouse gases (like ammonia, methane, etc) in its atmosphere.",
          "Construct biodomes that will employ oxygen producing bacteria."
        ],
        note: "This process can take roughly 100,000 years or more but is feasible using current technology."
      },
      homework: "What is the meaning of TERRA? Explain well."
    },
    {
      day: "Thursday",
      theme: "Tech and Production",
      activities: ["Tech Skills (Scratch Coding) + Content Creation"],
      outputs: ["Practical output demonstrating learned tech skills"],
      hour1: "Hands-on tutorial for SCRATCH CODING. Create an account and demonstrate tools. Make a rover navigating Mars.",
      hour2: "Create a program demonstrating your problem and solution.",
      links: [
        { label: "Open Scratch", url: "https://scratch.mit.edu/" }
      ],
      homework: "Finalize your presentation program — make sure everything is perfect."
    },
    {
      day: "Friday",
      theme: "Presentation and Speech Communication",
      activities: ["Prep & Presentation Practice + Final Presentation"],
      outputs: ["Mock presentation (Hour 1) + Graded final presentation (Hour 2)"],
      hour1: "Finalize the program. Script writing tutorial. Mock presentation with open forum.",
      hour2: "Final presentation with invited teachers. Grading and updating space race scoring.",
      links: [],
      homework: "Choose an article about Space Rovers and report your findings"
    }
  ]
};

const ROVER_TEACHER_GUIDE = {
  title: "Week 3: Space Rovers — Teacher's Guide",
  materials: ["Notebook", "Pencil", "Pen", "Computer", "Internet"],
  days: [
    {
      day: "Monday",
      theme: "Study Skills and Questioning",
      activities: ["Central Theme Learning + Conundrums"],
      outputs: ["Short quiz + Big Question worksheet"],
      hour1: "Introduction to class flow. Intro to MEMORY PALACE: How to Build a Memory Palace. Video about Space Rovers. The Topic is SPACE ROVERS: NASA Rover Basics.",
      hour2: "What is a conundrum? Brainstorming activity. Worksheet 1B. Presentations via Quicktime.",
      links: [
        { label: "How to Build a Memory Palace", url: "https://www.youtube.com/watch?v=p9IOVjWsh7o" },
        { label: "Watch Video (Rovers)", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "NASA Rover Basics", url: "https://spaceplace.nasa.gov/mars-rovers/" },
        { label: "Open Activity Sheet", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Watch Video (Conundrum)", url: "https://www.youtube.com/watch?v=riXop2EySiA" },
        { label: "Read Article (Recap)", url: "https://example.com/conundrum-recap" },
        { label: "Watch Video (Brainstorming)", url: "https://www.youtube.com/watch?v=o_P1Qrzy1pQ" },
        { label: "Open Worksheet 1B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Provide 5 words with meanings related to your conundrum or topic."
    },
    {
      day: "Tuesday",
      theme: "Orienteering and Research",
      activities: ["Orienteering/Mapping + Research"],
      outputs: ["Problem-solving map worksheet + Research findings"],
      hour1: "Check homework. Discussion on Space Rovers. Orienteering - The Map and Planning The Route. Filling out the map.",
      hour2: "Explanation of research. Researching material guide. 3D Model exploration: Perseverance, Spirit, and Opportunity. Choose a rover and defend it.",
      links: [
        { label: "Watch Video (Rovers)", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Knowledge Check", url: "https://ahaslides.com/JMOMD" },
        { label: "Watch Video (Map)", url: "https://www.youtube.com/watch?v=m60XVsGOchk" },
        { label: "Watch Video (Route)", url: "https://www.youtube.com/watch?v=2Qp6tgN9ppM" },
        { label: "Open Worksheet 2A", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "How to Research Like a Pro", url: "https://kids.nationalgeographic.com/homework-help/article/how-to-research-like-a-pro" },
        { label: "Open Worksheet 2B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "View 3D Model (Perseverance)", url: "https://mars.nasa.gov/raw_images/perseverance/" },
        { label: "View 3D Model (Spirit/Opportunity)", url: "https://mars.nasa.gov/mer/multimedia/3d-models/" }
      ],
      homework: "List down the 3 most important rover parts and their purpose."
    },
    {
      day: "Wednesday",
      theme: "Space and Problem Solving",
      activities: ["Space Exploration + Solution to the Problem"],
      outputs: ["Short quiz + Worksheet connecting space skills to problem"],
      hour1: "Prototyping video. Space Skill - Building a Rover. Design your Space Rover activity. NASA Rover Basics.",
      hour2: "Space Skill: Building A Rover. How to fill out the form. Connecting space skills to solve the problem.",
      links: [
        { label: "Watch Video (Prototyping)", url: "https://www.youtube.com/watch?v=cFBRawYov00" },
        { label: "Watch Video (Building a Rover)", url: "https://www.youtube.com/watch?v=D8pnmwOXhoY" },
        { label: "Open Activity", url: "https://spaceplace.nasa.gov/mars-rovers/" },
        { label: "Open Worksheet 3B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      roverMaterialsCard: {
        title: "Materials Needed to Build a Rover",
        items: [
          "Square cardboard sheet (rover body)",
          "Ruler (to measure dimensions)",
          "Sharp pencil (to create axel holes)",
          "Paper clip (to create the axel hook)",
          "Wheels (plastic bottle caps or similar)",
          "Straw (for the front axel)",
          "Rubber bands (for elastic energy and securing parts)",
          "Tape (to secure wheels and axel hooks)",
          "Scissors (to cut slits in the front)"
        ]
      },
      homework: "Essay — Which is your favorite rover? Why?"
    },
    {
      day: "Thursday",
      theme: "Tech and Production",
      activities: ["Tech Skills (Tinkercad) + Content Creation"],
      outputs: ["Practical output demonstrating learned tech skills"],
      hour1: "Hands-on tutorial for Tinkercad. Create account and demonstrate tools for rover design.",
      hour2: "Create a space rover discussing your problem and solution. Teach us how to use Tinkercad video recording.",
      links: [
        { label: "Open Tinkercad", url: "https://www.tinkercad.com/" }
      ],
      homework: "Use Tinkercad and make a snowman or a car."
    },
    {
      day: "Friday",
      theme: "Presentation and Speech Communication",
      activities: ["Prep & Presentation Practice + Final Presentation"],
      outputs: ["Mock presentation (Hour 1) + Graded final presentation (Hour 2)"],
      hour1: "Explain presentation, rubric, and space race scoring. Make a quick PPT. Practice and prep.",
      hour2: "Final presentation with invited teachers. Grading and updating space race scoring.",
      links: [],
      homework: "Choose an article about extraterrestrials and report your findings next week"
    }
  ]
};

const LIFE_TEACHER_GUIDE = {
  title: "Week 5: Life in Space — Teacher's Guide",
  materials: ["Notebook", "Pencil", "Pen", "Computer", "Internet"],
  days: [
    {
      day: "Monday",
      theme: "Study Skills and Questioning",
      activities: ["Central Theme Learning + Conundrums"],
      outputs: ["Short quiz + Big Question worksheet"],
      hour1: "Introduction to class flow. Intro to PARAPHRASING. Read aloud synonyms list. Paraphrasing Activity. Videos about Life in Space and aliens.",
      hour2: "What is a conundrum? Brainstorming activity. Debate. Worksheet 1B. Presentations via Quicktime.",
      links: [
        { label: "Watch Video (Paraphrasing)", url: "https://www.youtube.com/watch?v=oiM0x0ApVL8" },
        { label: "Open List (Synonyms)", url: "https://www.thesaurus.com/" },
        { label: "Open Activity (Paraphrasing)", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Watch Video (Life in Space)", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Watch Video (Aliens)", url: "https://www.youtube.com/watch?v=riXop2EySiA" },
        { label: "Read Article (Recap)", url: "https://example.com/conundrum-recap" },
        { label: "Watch Video (Brainstorming)", url: "https://www.youtube.com/watch?v=o_P1Qrzy1pQ" },
        { label: "Open Worksheet 1B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      paraphrasingCard: {
        title: "Paraphrasing Example",
        original: "The boy cleaned his room because his friend is coming over on Saturday.",
        synonyms: "The kid organized his bedroom because his pal is visiting on the weekend.",
        structure: "The kid's pal is visiting on the weekend, so he organized his bedroom.",
        further: "On the weekend, the kid's pal is visiting, so he organized his bedroom."
      },
      homework: "Provide 5 words with meanings related to your conundrum or topic."
    },
    {
      day: "Tuesday",
      theme: "Orienteering and Research",
      activities: ["Orienteering/Mapping + Research"],
      outputs: ["Problem-solving map worksheet + Research findings"],
      hour1: "Check homework. Orienteering - The Map and Planning The Route. Explore Space on Google Maps. Size of Space video. Imagine Alien Life video. Space Creatures Activity.",
      hour2: "Explanation of research. Researching material guide. Slide resource. Discussion on presentations.",
      links: [
        { label: "Watch Video (Map)", url: "https://www.youtube.com/watch?v=m60XVsGOchk" },
        { label: "Watch Video (Route)", url: "https://www.youtube.com/watch?v=2Qp6tgN9ppM" },
        { label: "Open Google Maps Space", url: "https://www.google.com/maps/space/earth" },
        { label: "Watch Video (Size of Space)", url: "https://www.youtube.com/watch?v=i93Z7zljQ7I" },
        { label: "Open Worksheet 2A", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Watch Video (Alien Life)", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Open Worksheet 2B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Research 'Oumuamua' and explain your understanding."
    },
    {
      day: "Wednesday",
      theme: "Space and Problem Solving",
      activities: ["Space Exploration + Solution to the Problem"],
      outputs: ["Short quiz + Worksheet connecting space skills to problem"],
      hour1: "Constellation reading video. NASA Constellations. The 88 Constellations article. Create and describe five constellation cards. Use Google AI Live Studio.",
      hour2: "Demonstrate and explain constellation cards. Connecting space skills to solve the problem.",
      links: [
        { label: "Watch Video (Constellations)", url: "https://www.youtube.com/watch?v=1sZ15O567rc" },
        { label: "NASA Constellations", url: "https://spaceplace.nasa.gov/constellations/" },
        { label: "Read Article (88 Constellations)", url: "https://www.space.com/15722-constellations.html" },
        { label: "Open AI Studio", url: "https://aistudio.google.com/" },
        { label: "Open Worksheet 3B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Essay — Which is your favorite constellation? Why?"
    },
    {
      day: "Thursday",
      theme: "Tech and Production",
      activities: ["Tech Skills (Stop Motion Animation) + Content Creation"],
      outputs: ["Practical output demonstrating learned tech skills"],
      hour1: "Hands-on tutorial for STOP MOTION ANIMATION. Cloud Stop Motion. Prepare materials and demonstrate tools.",
      hour2: "Create a Stop Motion Animation showing your problem and solution. Explain use of the tool video recording.",
      links: [
        { label: "Watch Video (Stop Motion)", url: "https://www.youtube.com/watch?v=_Sre_AIsi9Y" },
        { label: "More Examples", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Cloud Stop Motion", url: "https://cloudstopmotion.com/" }
      ],
      homework: "Finalize your presentation. How is Stop Motion animation useful for students? Write 2 paragraphs."
    },
    {
      day: "Friday",
      theme: "Defense and Speech Communication",
      activities: ["Prep & Presentation Practice + Final Presentation"],
      outputs: ["Mock presentation (Hour 1) + Graded final presentation (Hour 2)"],
      hour1: "Explain presentation, rubric, and space race scoring. Make a PPT. Mock defense and prep.",
      hour2: "Final presentation with invited teachers. Grading and updating space race scoring.",
      links: [],
      homework: "Choose an article about the STARS and report your findings next week"
    }
  ]
};

const STARS_TEACHER_GUIDE = {
  title: "Week 6: Stars — Teacher's Guide",
  materials: ["Notebook", "Pencil", "Pen", "Computer", "Internet"],
  days: [
    {
      day: "Monday",
      theme: "Study Skills and Questioning",
      activities: ["Central Theme Learning + Conundrums"],
      outputs: ["Short quiz + Big Question worksheet"],
      hour1: "Homework checking. Introduction to class flow. Intro to: Proofreading. Proofreading Activity. Videos about STARS and where they are. Group Quiz.",
      hour2: "What is a conundrum? Brainstorming activity. Stars color video. Worksheet 1B. Presentations via Quicktime.",
      links: [
        { label: "Watch Video (Proofreading)", url: "https://www.youtube.com/watch?v=oiM0x0ApVL8" },
        { label: "Open Activity (Proofreading)", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Watch Video (Stars)", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Read Article (Where are Stars?)", url: "https://spaceplace.nasa.gov/stars/" },
        { label: "Take Quiz", url: "https://ahaslides.com/JMOMD" },
        { label: "Watch Video (Conundrum)", url: "https://www.youtube.com/watch?v=riXop2EySiA" },
        { label: "Read Article (Recap)", url: "https://example.com/conundrum-recap" },
        { label: "Watch Video (Brainstorming)", url: "https://www.youtube.com/watch?v=o_P1Qrzy1pQ" },
        { label: "Watch Video (Stars Color)", url: "https://www.youtube.com/watch?v=D8pnmwOXhoY" },
        { label: "Open Worksheet 1B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Provide 5 words with meanings related to your conundrum or topic."
    },
    {
      day: "Tuesday",
      theme: "Orienteering and Research",
      activities: ["Orienteering/Mapping + Research"],
      outputs: ["Problem-solving map worksheet + Research findings"],
      hour1: "Check homework. Orienteering - The Map and Planning The Route. Size of Stars video. Worksheet 2A. Notes for quiz video. Genius Game on Canva.",
      hour2: "Explanation of research. Researching material guide. Quiz together. Worksheet 2B. Genius Part 2 impromptu.",
      links: [
        { label: "Watch Video (Map)", url: "https://www.youtube.com/watch?v=m60XVsGOchk" },
        { label: "Watch Video (Route)", url: "https://www.youtube.com/watch?v=2Qp6tgN9ppM" },
        { label: "Watch Video (Size of Stars)", url: "https://www.youtube.com/watch?v=i93Z7zljQ7I" },
        { label: "Open Worksheet 2A", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Watch Video (Notes for Quiz)", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "Open Canva (Genius Game)", url: "https://www.canva.com/" },
        { label: "How to Research Like a Pro", url: "https://kids.nationalgeographic.com/homework-help/article/how-to-research-like-a-pro" },
        { label: "Take Quiz", url: "https://ahaslides.com/JMOMD" },
        { label: "Open Worksheet 2B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Expository — How does a star die? Explain it well."
    },
    {
      day: "Wednesday",
      theme: "Space and Problem Solving",
      activities: ["Space Exploration + Solution to the Problem"],
      outputs: ["Short quiz + Worksheet connecting space skills to problem"],
      hour1: "What is Harvard Spectral Classification? Star Classification Sheet. Photos of Stars on Canva.",
      hour2: "Space Skill: Star Classification. My Own Star activity. Video recording about your star. Connecting space skills to solve the problem.",
      links: [
        { label: "Wikipedia Stellar Classification", url: "https://en.wikipedia.org/wiki/Stellar_classification" },
        { label: "Open Sheet (Star Classification)", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Open Canva (Photos of Stars)", url: "https://www.canva.com/" },
        { label: "Open Activity (My Own Star)", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Open Worksheet 3B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      stellarTable: {
        title: "Stellar Classification (Main-Sequence)",
        headers: ["Class", "Color", "Temp (C°)", "Hydrogen", "Size (Solar R)", "% of All"],
        rows: [
          ["O", "Blue", ">30,000", "Weak", ">6.6", "~0.00003%"],
          ["B", "Blue-White", "9,700-30,000", "Medium", "1.8-6.6", "0.13%"],
          ["A", "White", "7,200-9,700", "Strong", "1.4-1.8", "0.6%"],
          ["F", "Yellow-White", "5,700-7,200", "Medium", "1.1-1.4", "3%"],
          ["G", "Yellow", "4,900-5,700", "Weak", "0.9-1.1", "7.6%"],
          ["K", "Orange", "3,400-4,900", "Very Weak", "0.7-0.9", "12.1%"],
          ["M", "Red", "2,100-3,400", "Very Weak", "<0.7", "76.5%"]
        ]
      },
      homework: "Essay — Which is your favorite star? Why?"
    },
    {
      day: "Thursday",
      theme: "Tech and Production",
      activities: ["Tech Skills (Google Sites Website Creation) + Content Creation"],
      outputs: ["Practical output demonstrating learned tech skills"],
      hour1: "Hands-on tutorial for GOOGLE SITES WEBSITE CREATION. Create account and demonstrate tools.",
      hour2: "Create a WEBSITE showing your problem and solution. Explain use of Google Sites video recording.",
      links: [
        { label: "Open Google Sites", url: "https://sites.google.com/" }
      ],
      homework: "Finalize your website — make sure everything is perfect. List down 5 websites for kids that are useful and give their purpose."
    },
    {
      day: "Friday",
      theme: "Presentation and Speech Communication",
      activities: ["Prep & Presentation Practice + Final Presentation"],
      outputs: ["Mock presentation (Hour 1) + Graded final presentation (Hour 2)"],
      hour1: "Explain presentation, rubric, and space race scoring. Writing of short script tutorial. Memorization.",
      hour2: "Final presentation with invited teachers. Grading and updating space race scoring.",
      links: [],
      homework: "Read any website article about Artificial Intelligence and report your findings next week. Provide the title, site, and summary."
    }
  ]
};

const WEEK_DATA = {
  '1': { /* ... */ },
  '2': { /* ... */ },
  '3': { /* ... */ },
  '4': { /* ... */ },
  '5': { /* ... */ },
  '6': { /* ... */ },
  '7': {
    title: 'AI in Space',
    video: 'videos/aispace.mp4',
    shortDesc: 'Exploring machine learning applications in autonomous space missions.',
    bigQuestion: 'To what extent can AI replace human decision-making in deep space exploration?',
    spaceSkill: 'Data Analysis & Visualization',
    detail: 'AI is critical for deep space. Students explore how machine learning helps process vast amounts of data from telescopes and manages autonomous spacecraft.',
    activities: {
      'Monday': { activity: 'AI Fundamentals for Space', output: 'Logic Flowchart' },
      'Tuesday': { activity: 'Data Processing Workshop', output: 'Pattern Recognition' },
      'Wednesday': { activity: 'Autonomous Navigation AI', output: 'Neural Logic Map' },
      'Thursday': { activity: 'AI-Generated Space Art', output: 'Technical Artifact' },
      'Friday': { activity: 'AI Ethics in Discovery', output: 'Final Presentation' }
    }
  },
  '8': {
    title: 'Spacetime',
    video: 'videos/blackhole.mp4',
    shortDesc: 'Physics-based investigation into spacetime curvature: Black Holes vs. Wormholes.',
    bigQuestion: 'How do extreme gravitational fields warp our understanding of time and space?',
    spaceSkill: 'Relativistic Vector Mapping',
    detail: 'The final week explores General Relativity. Students visualize the fabric of spacetime and the extreme physics of black holes.',
    activities: {
      'Monday': { activity: 'General Relativity Intro', output: 'Spacetime Model' },
      'Tuesday': { activity: 'Black Hole Event Horizons', output: 'Physics Report' },
      'Wednesday': { activity: 'Time Dilation Math', output: 'Time Calc' },
      'Thursday': { activity: 'Visualizing Singularity', output: 'CGI/Visual Tool' },
      'Friday': { activity: 'Grand Unified Theory', output: 'Final Presentation' }
    }
  }
};

const AI_TEACHER_GUIDE = {
  title: "Week 7: AI in Space — Teacher's Guide",
  materials: ["Notebook", "Pencil", "Pen", "Computer", "Internet"],
  days: [
    {
      day: "Monday",
      theme: "Study Skills and Questioning",
      activities: ["Central Theme Learning + Conundrums"],
      outputs: ["Short quiz + Big Question worksheet"],
      hour1: "Homework checking. Intro to: Algorithms. Algorithms video. Flow chart demonstration. Algorithm Activity. Video about AI. AI Material Lesson: AI for Kids. Group Quiz.",
      hour2: "What is a conundrum? Brainstorming activity. Another AI Lesson. Worksheet 1B. Presentations via Quicktime.",
      links: [
        { label: "Algorithms video", url: "https://www.youtube.com/watch?v=oiM0x0ApVL8" },
        { label: "Algorithm Activity", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Video about AI", url: "https://www.youtube.com/watch?v=6AviDjR9mmo" },
        { label: "AI for Kids", url: "https://example.com/ai-kids" },
        { label: "Take Quiz", url: "https://ahaslides.com/JMOMD" },
        { label: "Watch Video (Conundrum)", url: "https://www.youtube.com/watch?v=riXop2EySiA" },
        { label: "Open Worksheet 1B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      aiVocabCard: {
        title: "AI Vocabulary",
        items: [
          { term: "Algorithm", def: "A step-by-step set of instructions to solve a problem or perform a task." },
          { term: "Artificial Intelligence", def: "The simulation of human intelligence by machines, especially computer systems." },
          { term: "Neural Network", def: "A computer system modeled on the human brain and nervous system." },
          { term: "Machine Learning", def: "The use and development of computer systems that are able to learn and adapt without following explicit instructions." }
        ]
      },
      homework: "Provide 5 words with meanings related to your conundrum or topic."
    },
    {
      day: "Tuesday",
      theme: "Orienteering and Research",
      activities: ["Orienteering/Mapping + Research"],
      outputs: ["Problem-solving map worksheet + Research findings"],
      hour1: "Orienteering - The Map and Planning The Route. Future of AI video. Worksheet 2A. Notes for quiz video. Genius Game on Canva.",
      hour2: "Explanation of research. Researching material guide. Quiz together. Worksheet 2B. Genius Part 2 impromptu.",
      links: [
        { label: "Watch Video (Map)", url: "https://www.youtube.com/watch?v=m60XVsGOchk" },
        { label: "Watch Video (Route)", url: "https://www.youtube.com/watch?v=2Qp6tgN9ppM" },
        { label: "Watch Video (Future of AI)", url: "https://www.youtube.com/watch?v=i93Z7zljQ7I" },
        { label: "Open Worksheet 2A", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" },
        { label: "Open Canva (Genius Game)", url: "https://www.canva.com/" },
        { label: "Take Quiz", url: "https://ahaslides.com/JMOMD" }
      ],
      homework: "Expository — How does AI learn? Explain it well."
    },
    {
      day: "Wednesday",
      theme: "Space and Problem Solving",
      activities: ["Space Exploration + Solution to the Problem"],
      outputs: ["Short quiz + Worksheet connecting space skills to problem"],
      hour1: "How can AI help in Space exploration? Discussion. Photos of AI in Space on Canva. My Own AI tool activity.",
      hour2: "Space Skill: AI in Space. NASA AI in Space article. Video recording about your tool. Worksheet 3B.",
      links: [
        { label: "NASA AI in Space", url: "https://www.nasa.gov/feature/goddard/2023/nasa-is-using-ai-to-explore-the-universe" },
        { label: "Open Worksheet 3B", url: "https://docs.google.com/document/d/1qkXIv0Ik-8PQ04V-ask9ACKneNyshm2iPAba2vnrXaU/edit" }
      ],
      homework: "Essay — Which is your favorite AI tool? Why?"
    },
    {
      day: "Thursday",
      theme: "Tech and Production",
      activities: ["Tech Skills (AI Presentation Tools) + Content Creation"],
      outputs: ["Practical output demonstrating learned tech skills"],
      hour1: "Hands-on tutorial for AI PRESENTATION TOOLS (e.g. Gamma or Canva AI). Create account.",
      hour2: "Create a PRESENTATION showing your problem and solution using AI. Explain use of the tool.",
      links: [
        { label: "Open Gamma", url: "https://gamma.app/" },
        { label: "Open Canva", url: "https://www.canva.com/" }
      ],
      homework: "Finalize your presentation. How is AI presentation software useful?"
    },
    {
      day: "Friday",
      theme: "Presentation and Speech Communication",
      activities: ["Prep & Presentation Practice + Final Presentation"],
      outputs: ["Mock presentation (Hour 1) + Graded final presentation (Hour 2)"],
      hour1: "Mock defense and prep. Students practice their final pitches.",
      hour2: "Final presentation with invited teachers. Grading and updating space race scoring.",
      links: [],
      homework: "Final week next week! Get ready for the Black Holes mission."
    }
  ]
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [modalContent, setModalContent] = useState<{ title: string, content: React.ReactNode } | null>(null);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [miniGame, setMiniGame] = useState<string | null>(null);
  const [wonGames, setWonGames] = useState<Record<string, boolean>>({});
  const [showMoonTeacherGuide, setShowMoonTeacherGuide] = useState(false);
  const [showMarsTeacherGuide, setShowMarsTeacherGuide] = useState(false);
  const [showRoverTeacherGuide, setShowRoverTeacherGuide] = useState(false);
  const [showLifeTeacherGuide, setShowLifeTeacherGuide] = useState(false);
  const [showStarsTeacherGuide, setShowStarsTeacherGuide] = useState(false);
  const [showAITeacherGuide, setShowAITeacherGuide] = useState(false);
  const winGame = (id: string) => setWonGames(prev => ({ ...prev, [id]: true }));

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      /* ... (omitted overview, curriculum, teacher, student, assessment for brevity, assuming standard implementation) ... */
      case 'week7':
        if (showAITeacherGuide) {
          const guide = AI_TEACHER_GUIDE;
          return (
            <div className="relative min-h-screen">
              <VideoBackground src={WEEK_DATA['7'].video} />
              <div className="relative z-10 space-y-8">
                <button onClick={() => setShowAITeacherGuide(false)} className="flex items-center gap-2 text-nobel-gold font-bold text-sm tracking-widest uppercase hover:gap-3 transition-all mb-8">
                  <ChevronLeft size={20} /> Back to AI in Space
                </button>
                <div className="p-12 bg-[#111827]/40 backdrop-blur-md rounded-3xl border border-[#00d4ff]/15 shadow-sm relative overflow-hidden">
                  <SectionTitle subtitle="Mission Preparation">{guide.title}</SectionTitle>
                </div>
                <div className="p-8 bg-[#111827] rounded-2xl border border-[#00d4ff]/15">
                  <h4 className="font-serif text-2xl mb-6">Materials Needed</h4>
                  <div className="flex flex-wrap gap-3">{guide.materials.map((item, i) => <span key={i} className="px-4 py-2 bg-[#0a0e1a] border border-[#00d4ff]/10 rounded-xl text-[#8892a4] text-sm">{item}</span>)}</div>
                </div>
                <div className="space-y-4">
                  {guide.days.map((d, i) => (
                    <Accordion key={i} title={`${d.day}: ${d.theme}`} isOpen={expandedItems[`tg-ai-day-${i}`]} onClick={() => toggleExpand(`tg-ai-day-${i}`)} icon={Calendar}>
                      <div className={`space-y-6 py-4 ${expandedItems[`tg-ai-day-${i}`] ? 'border-l-2 border-nobel-gold pl-6 -ml-6' : ''}`}>
                        <div>
                          <h5 className="text-xs font-bold tracking-widest uppercase text-nobel-gold mb-3">Activities & Outputs</h5>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {[...d.activities, ...d.outputs].map((item, j) => <li key={j} className="flex items-center gap-2 text-sm text-[#8892a4]"><div className="w-1.5 h-1.5 rounded-full bg-nobel-gold/40" /> {item}</li>)}
                          </ul>
                        </div>
                        {d.aiVocabCard && (
                          <div className="p-8 bg-[#0a0e1a] rounded-2xl border border-nobel-gold/30 shadow-lg my-6">
                            <h4 className="font-serif text-2xl text-[#f0f4ff]">{d.aiVocabCard.title}</h4>
                            {d.aiVocabCard.items.map((item, idx) => <div key={idx} className="my-2"><div className="text-nobel-gold font-bold">{item.term}</div><div className="text-sm text-[#8892a4]">{item.def}</div></div>)}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-3">
                          {d.links.map((link, j) => <a key={j} href={link.url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 border border-nobel-gold/30 rounded-lg text-nobel-gold text-xs font-bold uppercase tracking-widest">{link.label}</a>)}
                        </div>
                      </div>
                    </Accordion>
                  ))}
                </div>
              </div>
            </div>
          );
        }
        return <ModulePage data={WEEK_DATA['7']} weekNum="7" onOpenTG={() => setShowAITeacherGuide(true)} />;
      case 'week8':
        return <ModulePage data={WEEK_DATA['8']} weekNum="8" />;
      default: return null;
    }
  };
  return (
    /* ... rest of App structure ... */
    <div className="min-h-screen bg-[#0a0e1a] text-[#f0f4ff] font-sans">
      <main className="flex-grow max-w-4xl min-h-screen relative">{renderContent()}</main>
    </div>
  );
                    <div className="absolute top-0 right-0 p-8 text-6xl font-serif text-[#f0f4ff] opacity-10 select-none">TG</div>
                    <div className="relative z-10">
                        <SectionTitle subtitle="Mission Preparation">{guide.title}</SectionTitle>
                    </div>
                </div>

                <div className="p-8 bg-[#111827] rounded-2xl border border-[#00d4ff]/15">
                    <h4 className="font-serif text-2xl mb-6">Materials Needed</h4>
                    <div className="flex flex-wrap gap-3">
                        {guide.materials.map((item, i) => (
                            <span key={i} className="px-4 py-2 bg-[#0a0e1a] border border-[#00d4ff]/10 rounded-xl text-[#8892a4] text-sm">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    {guide.days.map((d, i) => (
                        <Accordion 
                            key={i}
                            title={`${d.day}: ${d.theme}`}
                            isOpen={expandedItems[`tg-ai-day-${i}`]}
                            onClick={() => toggleExpand(`tg-ai-day-${i}`)}
                            icon={Calendar}
                        >
                            <div className={`space-y-6 py-4 ${expandedItems[`tg-ai-day-${i}`] ? 'border-l-2 border-nobel-gold pl-6 -ml-6' : ''}`}>
                                <div>
                                    <h5 className="text-xs font-bold tracking-widest uppercase text-nobel-gold mb-3">Activities & Outputs</h5>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        {[...d.activities, ...d.outputs].map((item, j) => (
                                            <li key={j} className="flex items-center gap-2 text-sm text-[#8892a4]">
                                                <div className="w-1.5 h-1.5 rounded-full bg-nobel-gold/40" /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {(d as any).aiVocabCard && (
                                  <div className="p-8 bg-[#0a0e1a] rounded-2xl border border-nobel-gold/30 shadow-lg my-6">
                                    <div className="flex items-center gap-3 mb-6">
                                      <div className="p-2 bg-nobel-gold/10 rounded-lg"><Sparkles size={20} className="text-nobel-gold" /></div>
                                      <h4 className="font-serif text-2xl text-[#f0f4ff]">{(d as any).aiVocabCard.title}</h4>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                      {(d as any).aiVocabCard.items.map((item: any, index: number) => (
                                        <div key={index} className="space-y-1">
                                          <div className="text-sm font-bold text-nobel-gold uppercase tracking-wider">{item.term}</div>
                                          <div className="text-sm text-[#8892a4] leading-relaxed">{item.def}</div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-4 bg-[#0a0e1a]/50 rounded-xl border border-white/5">
                                        <div className="text-[10px] font-bold text-nobel-gold uppercase mb-2">Hour 1 Breakdown</div>
                                        <p className="text-sm text-[#8892a4] leading-relaxed">{d.hour1}</p>
                                    </div>
                                    <div className="p-4 bg-[#0a0e1a]/50 rounded-xl border border-white/5">
                                        <div className="text-[10px] font-bold text-nobel-gold uppercase mb-2">Hour 2 Breakdown</div>
                                        <p className="text-sm text-[#8892a4] leading-relaxed">{d.hour2}</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {d.links.map((link, j) => (
                                        <a 
                                            key={j} 
                                            href={link.url} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="px-4 py-2 border border-nobel-gold/30 rounded-lg text-nobel-gold text-xs font-bold uppercase tracking-widest hover:bg-nobel-gold hover:text-white transition-all flex items-center gap-2"
                                        >
                                            <ArrowRight size={12} /> {link.label}
                                        </a>
                                    ))}
                                </div>

                                {d.homework && (
                                    <div className="pt-4 border-t border-white/5">
                                        <p className="text-sm text-[#8892a4]/70 italic">
                                            <span className="font-bold not-italic text-nobel-gold/50 mr-2">HOMEWORK:</span>
                                            {d.homework}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </Accordion>
                    ))}
                </div>
              </div >
            </div >
          );
        }
return <ModulePage data={WEEK_DATA['7']} weekNum="7" setShowAITG={setShowAITeacherGuide} />;
      case 'week8':
return <ModulePage data={WEEK_DATA['8']} weekNum="8" />;
      default:
return null;
    }
  };

return (
  <div className="min-h-screen bg-[#0a0e1a] text-[#f0f4ff] selection:bg-nobel-gold selection:text-white font-sans">

    {/* Background Blobs */}
    {!WEEKLY_TABS.includes(activeTab) && (
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden h-screen w-full">
        <HeroScene />
        <div className="absolute inset-0 bg-[#0a0e1a]/80 backdrop-blur-[2px]"></div>
      </div>
    )}

    {/* Navigation Top Bar (Mobile Only) */}
    <nav className={`fixed top-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${scrolled ? 'bg-[#0a0e1a]/90 shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center text-[#f0f4ff]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xl">E</div>
          <span className="font-serif font-bold text-lg tracking-wide glow-text">EDUSPACE</span>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 bg-[#111827] rounded-lg shadow-sm border border-[#00d4ff]/10">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>

    {/* Mobile Sidebar Overlay */}
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="fixed inset-0 z-[60] bg-[#0a0e1a] p-6 pt-24 overflow-y-auto"
        >
          <div className="flex flex-col gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all text-left ${activeTab === tab.id ? 'bg-[#00d4ff]/10 text-[#00d4ff] border-l-4 border-[#00d4ff]' : 'text-[#8892a4] hover:bg-[#0d1117]/5'}`}
              >
                {tab.icon}
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>

    <div className="relative z-10 container mx-auto px-6 pt-32 md:pt-16 pb-24 flex gap-12">

      {/* Sticky Desktop Sidebar */}
      <aside className="hidden md:block w-72 flex-shrink-0 h-[calc(100vh-8rem)] sticky top-16 overflow-y-auto pr-4 scrollbar-hide z-30 bg-[#050814]/50 backdrop-blur-[12px] rounded-2xl p-4 border border-white/5 shadow-2xl">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-2xl shadow-sm pb-1">E</div>
            <h1 className="font-serif font-bold text-2xl text-[#f0f4ff] tracking-tight glow-text">EDUSPACE</h1>
          </div>
          <div className="text-[#8892a4] text-[10px] tracking-[0.2em] uppercase font-bold pl-1">Curriculum Guide 2026</div>
        </div>

        <nav className="flex flex-col gap-1.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex items-center justify-between group p-3 rounded-xl transition-all duration-300 text-left ${activeTab === tab.id ? 'bg-[#00d4ff]/10 text-[#00d4ff] shadow-[0_0_20px_rgba(0,212,255,0.1)] border-l-4 border-[#00d4ff] lg:scale-[1.02]' : 'text-[#8892a4] hover:text-[#f0f4ff] hover:bg-[#00d4ff]/5'}`}
            >
              <div className="flex items-center gap-3">
                <span className={`transition-colors duration-300 ${activeTab === tab.id ? 'text-[#00d4ff]' : 'text-[#8892a4] group-hover:text-[#00d4ff]'}`}>{tab.icon}</span>
                <span className={`text-sm font-semibold tracking-wide transition-all ${activeTab === tab.id ? 'translate-x-1' : ''}`}>{tab.label}</span>
              </div>
              {activeTab === tab.id && <ArrowRight size={14} className="text-[#00d4ff]" />}
            </button>
          ))}
        </nav>

        <div className="mt-12 p-6 bg-[#111827] rounded-2xl border border-[#00d4ff]/15 shadow-sm">
          <div className="text-[10px] font-bold tracking-widest text-[#8892a4] uppercase mb-3">Next Simulation</div>
          <div className="text-[#f0f4ff] font-serif text-lg mb-1 italic">Friday Summit</div>
          <div className="text-[#8892a4] text-xs">Mission Launch @ 09:00</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow max-w-4xl min-h-screen relative">
        {/* Header Section */}
        {activeTab === 'overview' && (
          <div className="mb-16">
            <div className="inline-block mb-3 px-3 py-1 bg-nobel-gold text-white text-[10px] tracking-[0.2em] uppercase font-bold rounded">
              Comprehensive Guide
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#f0f4ff] leading-[1.05] mb-8">
              EduSpace Class:<br />
              <span className="italic font-normal text-[#8892a4] text-3xl md:text-4xl">Modern Curriculum for Future Students</span>
            </h1>
          </div>
        )}

        <div className="content-render">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="mt-32 pt-12 border-t border-[#00d4ff]/15 flex flex-col md:flex-row justify-between items-center gap-8 text-[#8892a4] text-sm">
          <div>© 2026 EDUSPACE Educational Technologies</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-nobel-gold transition-colors">Safety Protocols</a>
            <a href="#" className="hover:text-nobel-gold transition-colors">Resources</a>
            <a href="#" className="hover:text-nobel-gold transition-colors">Contact</a>
          </div>
        </footer>
      </main>
    </div>

    <Modal
      isOpen={modalContent !== null}
      onClose={() => setModalContent(null)}
      title={modalContent?.title || ''}
    >
      {modalContent?.content}
    </Modal>

    {/* ── 5 Mini-Game Modals ── */}
    <MiniGameModal isOpen={miniGame === 'mission'} onClose={() => setMiniGame(null)}
      title="Our Mission" won={!!wonGames['mission']}
      revealText="Transform passive learners into active investigators through rigorous exploration of space science and technology using a Constructivist approach. We believe students should not just consume information — they should build it."
      gameSlot={<BullseyeGame key={miniGame === 'mission' ? 'open' : 'closed'} onWin={() => winGame('mission')} />} />

    <MiniGameModal isOpen={miniGame === 'audience'} onClose={() => setMiniGame(null)}
      title="Target Audience" won={!!wonGames['audience']}
      revealText="Designed specifically for Grades 4–5 students. Focuses on cognitive development, collaborative problem solving, and bridging foundational science with creative technical production. Students become cadets on a mission."
      gameSlot={<RocketGame key={miniGame === 'audience' ? 'open' : 'closed'} onWin={() => winGame('audience')} />} />

    <MiniGameModal isOpen={miniGame === 'duration'} onClose={() => setMiniGame(null)}
      title="Duration" won={!!wonGames['duration']}
      revealText="8 weeks of spiral progression — each week introduces a more complex layer of the cosmic environment, building on the previous week. From Earth Science to Black Holes, every week unlocks a new frontier."
      gameSlot={<CalendarFlipGame key={miniGame === 'duration' ? 'open' : 'closed'} onWin={() => winGame('duration')} />} />

    <MiniGameModal isOpen={miniGame === 'philosophy'} onClose={() => setMiniGame(null)}
      title="Learning Philosophy" won={!!wonGames['philosophy']}
      revealText="Constructivist learning — students do not merely consume information but actively build their own knowledge base. Moving from surface-level facts to deep synthesis-level understanding, each student constructs meaning through doing, not watching."
      gameSlot={<BlockStackGame key={miniGame === 'philosophy' ? 'open' : 'closed'} onWin={() => winGame('philosophy')} />} />

    <MiniGameModal isOpen={miniGame === 'innovation'} onClose={() => setMiniGame(null)}
      title="Innovation Lab" won={!!wonGames['innovation']}
      revealText="Students apply scientific theory to solve complex hypothetical and real-world engineering challenges. Each Friday, cadets present a tech-driven solution — a 3D model, video, or digital poster — proving that innovation is not just imagined, it is built."
      gameSlot={<CircuitGame key={miniGame === 'innovation' ? 'open' : 'closed'} onWin={() => winGame('innovation')} />} />
  </div>
);
};

export default App;
