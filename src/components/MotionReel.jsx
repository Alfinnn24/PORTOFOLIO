import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Film, Pause, Play, Radio, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

const SCENE_DURATION = 3400;

export default function MotionReel() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);

  const scenes = projectsData.slice(0, 5);
  const scene = scenes[sceneIndex];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(isVisible && !manualPause);
  }, [isVisible, manualPause, prefersReducedMotion]);

  useEffect(() => {
    if (!isPlaying || scenes.length < 2) return undefined;
    const id = window.setInterval(() => {
      setSceneIndex((index) => (index + 1) % scenes.length);
    }, SCENE_DURATION);
    return () => window.clearInterval(id);
  }, [isPlaying, scenes.length]);

  const togglePlayback = () => {
    if (isPlaying) {
      setManualPause(true);
      setIsPlaying(false);
      return;
    }
    setManualPause(false);
    setIsPlaying(true);
  };

  const selectScene = (index) => {
    setSceneIndex(index);
    setManualPause(false);
    setIsPlaying(true);
  };

  return (
    <section
      id="reel"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080808] py-16 sm:py-24"
      aria-labelledby="reel-title"
    >
      <div className="section-divider mb-12 sm:mb-16" />

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #DC2626 0%, #450A0A 48%, transparent 72%)' }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-1/3 overflow-hidden">
        <span className="block whitespace-nowrap text-center font-display text-[18vw] font-black uppercase leading-none tracking-[0.08em] text-white/[0.025]">
          SHOWREEL
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DC2626]/30 bg-[#DC2626]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#DC2626]">
              <Film size={12} />
              <span>{t.reel.badge}</span>
            </div>
            <h2
              id="reel-title"
              className="font-display text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl lg:text-4xl"
            >
              {t.reel.title}
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
              {t.reel.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
            <Sparkles size={14} className="text-[#DC2626]" />
            <span>{t.reel.live}</span>
            <span className="h-1 w-1 rounded-full bg-[#DC2626]" />
            <span>00:{String(sceneIndex + 1).padStart(2, '0')}</span>
            <span className="text-white/20">/</span>
            <span>00:{String(scenes.length).padStart(2, '0')}</span>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(220,38,38,0.12)] sm:rounded-[2rem]">
          <div className="relative aspect-video min-h-[260px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={scene.id}
                src={scene.image}
                alt={scene.fullTitle}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover object-center"
                decoding="async"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/20" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(220,38,38,0.16),transparent_55%)]" />
            <div className="reel-scanline pointer-events-none absolute inset-x-0 h-24" />

            <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.65)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.65)_1px,transparent_1px)] [background-size:56px_56px]" />

            <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 sm:p-6">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 backdrop-blur-md">
                <span className={`h-2 w-2 rounded-full ${isPlaying ? 'bg-[#DC2626] animate-pulse' : 'bg-[#64748B]'}`} />
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80">
                  {isPlaying ? 'REC' : 'PAUSED'}
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
                <Radio size={11} className="text-[#DC2626]" />
                <span>CODE MOTION</span>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#EF4444]">
                    <span>{t.reel.sceneLabel} {String(sceneIndex + 1).padStart(2, '0')}</span>
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                    <span className="text-white/60">{scene.category}</span>
                  </div>
                  <h3 className="font-display text-2xl font-black uppercase leading-none tracking-wide text-white sm:text-4xl">
                    {scene.title}
                  </h3>
                  <p className="mt-2 max-w-lg truncate font-mono text-[10px] text-[#94A3B8] sm:text-xs">
                    {scene.techStack.join(' • ')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPlaying ? t.reel.pause : t.reel.play}
                    aria-pressed={isPlaying}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-[#DC2626]/60 hover:bg-[#DC2626]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/70"
                  >
                    {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                    <span>{isPlaying ? t.reel.pause : t.reel.play}</span>
                  </button>
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DC2626]/40 bg-[#DC2626]/15 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#DC2626] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/70"
                  >
                    <span className="hidden sm:inline">{t.reel.cta}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex flex-1 items-center gap-1.5">
                  {scenes.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectScene(index)}
                      aria-label={t.reel.scenes[index]}
                      className={`h-1 flex-1 overflow-hidden rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/70 ${
                        index === sceneIndex ? 'bg-white/20' : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      {index === sceneIndex && (
                        <motion.span
                          key={`${item.id}-${isPlaying}`}
                          initial={{ width: '0%' }}
                          animate={{ width: isPlaying ? '100%' : '35%' }}
                          transition={{ duration: isPlaying ? SCENE_DURATION / 1000 : 0.2, ease: 'linear' }}
                          className="block h-full rounded-full bg-gradient-to-r from-[#7F1D1D] via-[#DC2626] to-white"
                        />
                      )}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748B]">
                  {prefersReducedMotion ? t.reel.reduced : t.reel.live}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
