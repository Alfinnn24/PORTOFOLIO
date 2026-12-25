import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Layers, Cpu, Sparkles, Terminal, Database, 
  Smartphone, Bot, Globe, CheckCircle2, ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SkillsHologramOrbit() {
  const { lang, t } = useLanguage();
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div className="relative w-full py-12 sm:py-16 overflow-hidden">
      {/* Background Cyber Ambient Lights */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[850px] h-[550px] rounded-full pointer-events-none opacity-25 filter blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #38BDF8 0%, #7F1D1D 50%, transparent 70%)',
        }}
      />

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[10px] sm:text-xs font-semibold tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 mb-3 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          <Sparkles size={12} className="animate-spin text-cyan-400" />
          <span>HOLOGRAPHIC TECH STACK ECOSYSTEM</span>
        </div>
        <h3 className="font-display font-black text-2xl sm:text-4xl text-white tracking-wider uppercase mb-2">
          {lang === 'id' ? 'KEAHLIAN & ARSITEKTUR TEKNOLOGI' : 'SKILLS & TECH ARCHITECTURE'}
        </h3>
        <p className="text-xs sm:text-sm text-[#94A3B8]">
          {lang === 'id' 
            ? 'Representasi spasial ekosistem teknologi modern yang saya gunakan untuk merancang dan membangun produk digital.'
            : 'Spatial holographic representation of the modern technology ecosystem I use to craft digital experiences.'}
        </p>
      </div>

      {/* ========================================================
          CENTRAL STAGE: ALFIN2.JPEG + 5 FLOATING NEON GLASS CARDS
          ======================================================== */}
      <div className="relative max-w-6xl mx-auto px-4 min-h-[640px] sm:min-h-[720px] flex items-center justify-center">

        {/* 1. 3D GLOWING ORBIT ENERGY RINGS (SVG) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          {/* Outer Orbital Ring 1 */}
          <svg className="w-[340px] sm:w-[620px] lg:w-[780px] h-[340px] sm:h-[460px] lg:h-[520px] animate-spin" style={{ animationDuration: '40s' }} viewBox="0 0 800 500">
            <defs>
              <linearGradient id="orbitGlow1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#818CF8" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#E50914" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <ellipse 
              cx="400" cy="250" rx="360" ry="170" 
              fill="none" 
              stroke="url(#orbitGlow1)" 
              strokeWidth="2.5" 
              strokeDasharray="16 12"
              className="drop-shadow-[0_0_12px_rgba(56,189,248,0.7)]"
            />
          </svg>

          {/* Inner Counter-Orbital Ring 2 */}
          <svg className="absolute w-[300px] sm:w-[500px] lg:w-[640px] h-[300px] sm:h-[380px] lg:h-[420px] animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} viewBox="0 0 600 400">
            <defs>
              <linearGradient id="orbitGlow2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E50914" stopOpacity="0.7" />
                <stop offset="60%" stopColor="#A855F7" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <ellipse 
              cx="300" cy="200" rx="270" ry="120" 
              fill="none" 
              stroke="url(#orbitGlow2)" 
              strokeWidth="2" 
              strokeDasharray="8 8"
              className="drop-shadow-[0_0_15px_rgba(229,9,20,0.6)]"
            />
          </svg>
        </div>

        {/* 2. CENTRAL PORTRAIT: ALFIN2.JPEG */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Glowing Ambient Core Behind Alfin */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 rounded-full filter blur-[70px] opacity-60 pointer-events-none -z-10"
            style={{ background: 'radial-gradient(circle, #38BDF8 0%, #E50914 60%, transparent 80%)' }}
          />

          {/* Portrait Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-56 sm:w-72 lg:w-84 rounded-3xl overflow-hidden border-2 border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(56,189,248,0.3)] group"
          >
            {/* The Image alfin2.jpeg */}
            <img 
              src="/alfin2.jpeg" 
              alt="Moch Alfin Burhanudin Alqodri" 
              className="w-full h-auto object-cover object-center filter brightness-100 contrast-105 transition-transform duration-700 group-hover:scale-105"
            />

            {/* Bottom Gradient Fade */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

            {/* Cyan/Crimson Rim Light Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-[#E50914]/15 pointer-events-none" />

            {/* Verified Center Badge */}
            <div className="absolute bottom-3 inset-x-3 p-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="font-display font-bold text-xs text-white uppercase tracking-wider">
                  MOCH ALFIN B.
                </span>
              </div>
              <span className="font-mono text-[9px] text-cyan-300 font-semibold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/30">
                FULL STACK
              </span>
            </div>
          </motion.div>
        </div>

        {/* ======================================================
            3. 5 FLOATING NEON GLASS CARDS (EXACT POSITIONS & AESTHETIC)
            ====================================================== */}

        {/* ----------------------------------------------------
            CARD 1: TOP-LEFT — REACT & NEXT.JS (BLUE/CYAN NEON)
            (Replica of "Ps Photoshop" in reference)
            ---------------------------------------------------- */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.05, zIndex: 30 }}
          onMouseEnter={() => setActiveCard('react')}
          onMouseLeave={() => setActiveCard(null)}
          className="lg:absolute lg:top-8 lg:left-6 xl:left-12 w-64 sm:w-72 rounded-2xl p-4 bg-black/75 backdrop-blur-xl border border-cyan-400/80 shadow-[0_0_25px_rgba(34,211,238,0.45),inset_0_0_15px_rgba(34,211,238,0.15)] z-20 my-4 lg:my-0 cursor-pointer"
        >
          {/* Hologram Corner HUD */}
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-cyan-400/30">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 font-bold text-xs">
                ⚛
              </div>
              <div>
                <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">React & Next.js</h4>
                <span className="font-mono text-[9px] text-cyan-300">FRONTEND CORE</span>
              </div>
            </div>
            <span className="font-mono text-[9px] text-[#94A3B8]">v15.0</span>
          </div>

          <p className="text-[11px] text-[#CBD5E1] leading-relaxed mb-2.5">
            Modern component architecture, Server-Side Rendering (SSR), and 60fps reactive states.
          </p>

          {/* Interactive Micro UI widget (like Photoshop layers/sliders in reference) */}
          <div className="p-2 rounded-lg bg-cyan-950/30 border border-cyan-400/30 flex items-center justify-between font-mono text-[9px]">
            <span className="text-cyan-300">⚛ JSX Components</span>
            <span className="text-emerald-400 font-bold">100% READY</span>
          </div>
        </motion.div>

        {/* ----------------------------------------------------
            CARD 2: TOP-CENTER — UI/UX & CREATIVE CODE (GRADIENT NEON)
            (Replica of "Adobe Express" in reference)
            ---------------------------------------------------- */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          whileHover={{ scale: 1.05, zIndex: 30 }}
          onMouseEnter={() => setActiveCard('creative')}
          onMouseLeave={() => setActiveCard(null)}
          className="lg:absolute lg:-top-6 lg:left-1/2 lg:-translate-x-1/2 w-64 sm:w-72 rounded-2xl p-4 bg-black/80 backdrop-blur-xl border border-sky-400/90 shadow-[0_0_30px_rgba(56,189,248,0.5),inset_0_0_18px_rgba(251,146,60,0.2)] z-20 my-4 lg:my-0 cursor-pointer"
        >
          <div className="flex items-center gap-2.5 pb-2 mb-2 border-b border-sky-400/30">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-sky-500 via-indigo-500 to-amber-500 flex items-center justify-center text-white text-xs font-black shadow-md">
              ✦
            </div>
            <div>
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">Tailwind & GSAP</h4>
              <span className="font-mono text-[9px] text-sky-300">CREATIVE CODE</span>
            </div>
          </div>

          <p className="text-[11px] text-[#CBD5E1] leading-relaxed mb-2.5">
            All-in-one responsive utility styling, 3D WebGL motion, micro-interactions, and spatial glassmorphism.
          </p>

          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-white/10 text-[9px] font-mono text-white">Framer Motion</span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-[9px] font-mono text-white">Tailwind CSS</span>
            <span className="px-2 py-0.5 rounded bg-white/10 text-[9px] font-mono text-white">GSAP</span>
          </div>
        </motion.div>

        {/* ----------------------------------------------------
            CARD 3: TOP-RIGHT — AI MODELS & DEV ECOSYSTEM (CYAN NEON)
            (Replica of "AI Models" list in reference)
            ---------------------------------------------------- */}
        <motion.div
          animate={{ y: [0, -11, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          whileHover={{ scale: 1.05, zIndex: 30 }}
          onMouseEnter={() => setActiveCard('ai')}
          onMouseLeave={() => setActiveCard(null)}
          className="lg:absolute lg:top-8 lg:right-6 xl:right-12 w-64 sm:w-72 rounded-2xl p-4 bg-black/80 backdrop-blur-xl border border-cyan-400/80 shadow-[0_0_28px_rgba(34,211,238,0.45),inset_0_0_15px_rgba(34,211,238,0.15)] z-20 my-4 lg:my-0 cursor-pointer"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-cyan-400/30">
            <div className="flex items-center gap-2">
              <Bot size={15} className="text-cyan-400 animate-pulse" />
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">AI & Dev Models</h4>
            </div>
            <span className="font-mono text-[9px] text-cyan-300">INTELLIGENCE</span>
          </div>

          {/* List items with glowing icons matching reference */}
          <div className="flex flex-col gap-1.5 font-mono text-[10px]">
            <div className="flex items-center justify-between p-1.5 rounded-lg bg-white/5 hover:bg-white/10">
              <span className="flex items-center gap-2 text-white">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Claude 3.5 Sonnet
              </span>
              <span className="text-emerald-400 text-[8px]">PRIMARY</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded-lg bg-white/5 hover:bg-white/10">
              <span className="flex items-center gap-2 text-white">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                GPT-4o & Cursor
              </span>
              <span className="text-amber-400 text-[8px]">PRO</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded-lg bg-white/5 hover:bg-white/10">
              <span className="flex items-center gap-2 text-white">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                Gemini 2.5 Pro
              </span>
              <span className="text-cyan-400 text-[8px]">ACTIVE</span>
            </div>
          </div>
        </motion.div>

        {/* ----------------------------------------------------
            CARD 4: BOTTOM-LEFT — BACKEND & APIS (AMBER/ORANGE NEON)
            (Replica of "Ai Illustrator" in reference)
            ---------------------------------------------------- */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          whileHover={{ scale: 1.05, zIndex: 30 }}
          onMouseEnter={() => setActiveCard('backend')}
          onMouseLeave={() => setActiveCard(null)}
          className="lg:absolute lg:bottom-12 lg:left-8 xl:left-16 w-64 sm:w-72 rounded-2xl p-4 bg-black/80 backdrop-blur-xl border border-amber-500/80 shadow-[0_0_26px_rgba(245,158,11,0.45),inset_0_0_15px_rgba(245,158,11,0.15)] z-20 my-4 lg:my-0 cursor-pointer"
        >
          <div className="flex items-center gap-2.5 pb-2 mb-2 border-b border-amber-500/30">
            <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300 font-bold text-xs">
              <Database size={14} />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">Laravel & Node.js</h4>
              <span className="font-mono text-[9px] text-amber-400">BACKEND & API</span>
            </div>
          </div>

          <p className="text-[11px] text-[#CBD5E1] leading-relaxed mb-2.5">
            Scalable REST APIs, MySQL relational schemas, role-based authorization, and real-time sockets.
          </p>

          <div className="p-2 rounded-lg bg-amber-950/30 border border-amber-500/30 flex items-center justify-between font-mono text-[9px]">
            <span className="text-amber-300">⚡ REST Endpoints</span>
            <span className="text-white">MySQL • PHP</span>
          </div>
        </motion.div>

        {/* ----------------------------------------------------
            CARD 5: BOTTOM-RIGHT — MOBILE & IOT (PURPLE/MAGENTA NEON)
            (Replica of "CapCut" in reference)
            ---------------------------------------------------- */}
        <motion.div
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          whileHover={{ scale: 1.05, zIndex: 30 }}
          onMouseEnter={() => setActiveCard('mobile')}
          onMouseLeave={() => setActiveCard(null)}
          className="lg:absolute lg:bottom-12 lg:right-8 xl:right-16 w-64 sm:w-72 rounded-2xl p-4 bg-black/80 backdrop-blur-xl border border-purple-500/80 shadow-[0_0_28px_rgba(168,85,247,0.45),inset_0_0_15px_rgba(168,85,247,0.15)] z-20 my-4 lg:my-0 cursor-pointer"
        >
          <div className="flex items-center gap-2.5 pb-2 mb-2 border-b border-purple-500/30">
            <div className="w-7 h-7 rounded-lg bg-purple-500/20 border border-purple-400 flex items-center justify-center text-purple-300 font-bold text-xs">
              <Smartphone size={14} />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">Flutter & ESP32 IoT</h4>
              <span className="font-mono text-[9px] text-purple-400">MOBILE & HARDWARE</span>
            </div>
          </div>

          <p className="text-[11px] text-[#CBD5E1] leading-relaxed mb-2.5">
            Cross-platform Android & iOS development with Dart, paired with ESP32 microcontroller sensors.
          </p>

          <div className="p-2 rounded-lg bg-purple-950/30 border border-purple-500/30 flex items-center justify-between font-mono text-[9px]">
            <span className="text-purple-300">📡 Telemetry Stream</span>
            <span className="text-emerald-400 font-bold">ONLINE</span>
          </div>
        </motion.div>

      </div>

      {/* Bottom Slogan Typography (Matching "Let's Elevate Your BRAND IDENTITY" in reference) */}
      <div className="text-center mt-6 sm:mt-10 relative z-10">
        <span className="font-handwriting text-2xl sm:text-3xl text-white block mb-1">
          {lang === 'id' ? 'Membangun Masa Depan dengan' : "Let's Build Your"}
        </span>
        <h4 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-[#E50914] tracking-tight uppercase drop-shadow-[0_0_25px_rgba(56,189,248,0.5)]">
          DIGITAL IDENTITY
        </h4>
        <div className="flex items-center justify-center gap-2 mt-3 font-mono text-xs text-[#94A3B8]">
          <span>Malang/Probolinggo</span>
          <span>•</span>
          <span className="text-cyan-400">Politeknik Negeri Malang</span>
        </div>
      </div>
    </div>
  );
}
