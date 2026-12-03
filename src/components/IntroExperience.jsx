import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const EASE = [0.16, 1, 0.3, 1];

export default function IntroExperience({ onComplete }) {
  const { lang } = useLanguage();
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem('portfolio_intro_seen_v1', '1');
    } catch (_) {}
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      finish();
      return undefined;
    }

    const timer = setTimeout(finish, 5200);
    return () => clearTimeout(timer);
  }, [finish]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-label="Portfolio intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: 0.7, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(220,38,38,0.22) 0%, rgba(127,29,29,0.12) 35%, transparent 70%)',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 75%)',
        }}
      />

      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.1, ease: EASE }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#050505] origin-top z-30 pointer-events-none"
      />
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.1, ease: EASE }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#050505] origin-bottom z-30 pointer-events-none"
      />

      <div className="absolute inset-x-0 top-0 z-50 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6 font-mono text-[10px] sm:text-xs tracking-[0.3em] text-[#94A3B8]">
        <span className="text-[#DC2626]">PORTFOLIO EXPERIENCE // 2026</span>
        <button
          onClick={finish}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold tracking-widest text-white transition-colors hover:border-[#DC2626]/60 hover:bg-[#DC2626]/10"
        >
          <SkipForward size={12} />
          <span>{lang === 'id' ? 'LEWATI' : 'SKIP'}</span>
        </button>
      </div>

      <div className="relative flex h-full w-full items-center justify-center px-3 sm:px-6">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(18px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
            className="select-none text-center font-condensed font-black uppercase leading-[0.85] tracking-[0.06em] text-[#881337]"
            style={{
              fontSize: 'clamp(54px, 13.5vw, 230px)',
              textShadow: '0 0 80px rgba(185,28,28,0.4)',
            }}
          >
            PORTFOLIO
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 44, scale: 0.93, filter: 'blur(18px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.6, delay: 0.65, ease: EASE }}
          className="relative z-10 w-full max-w-[230px] sm:max-w-[300px] md:max-w-[360px]"
        >
          <div
            className="relative overflow-hidden rounded-t-[26px] border border-white/10 bg-[#0A0A0A] shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(220,38,38,0.25)]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
            }}
          >
            <img
              src="/alfin.jpg"
              alt="Moch Alfin Burhanudin Alqodri"
              draggable={false}
              className="h-auto w-full object-cover object-top"
              style={{ maxHeight: '62vh' }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
              style={{ background: 'linear-gradient(180deg, transparent 0%, #050505 100%)' }}
            />
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 0.7, 0], scaleX: 1 }}
              transition={{ duration: 1.4, delay: 1.1, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-1/2 h-px origin-left bg-gradient-to-r from-transparent via-[#EF4444] to-transparent"
            />
          </div>
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2">
          <motion.h1
            initial={{ opacity: 0, scale: 0.96, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 1.35, ease: EASE }}
            className="select-none text-center font-condensed font-black uppercase leading-[0.85] tracking-[0.06em]"
            style={{
              fontSize: 'clamp(54px, 13.5vw, 230px)',
              WebkitTextStroke: '1.5px rgba(239,68,68,0.7)',
              color: 'rgba(220,38,38,0.12)',
              mixBlendMode: 'screen',
            }}
          >
            PORTFOLIO
          </motion.h1>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.9, ease: EASE }}
        className="absolute inset-x-0 bottom-6 sm:bottom-8 z-40 flex flex-col items-center gap-4 px-4"
      >
        <div className="text-center">
          <p className="font-condensed text-lg sm:text-2xl font-black uppercase tracking-[0.2em] text-white">
            Moch Alfin Burhanudin
          </p>
          <p className="font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.35em] text-[#DC2626]">
            Full Stack Developer • Creative Coder
          </p>
        </div>

        <div className="w-full max-w-xs">
          <div className="h-px w-full overflow-hidden bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4.2, delay: 0.5, ease: 'linear' }}
              className="h-full origin-left bg-gradient-to-r from-[#7F1D1D] via-[#DC2626] to-[#F8FAFC]"
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-[#64748B]">
            <span>Initializing experience</span>
            <span className="text-[#DC2626]">Loading</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
