import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Award, BadgeCheck, CalendarDays, Fingerprint, MoveHorizontal, Sparkles } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const applyCardDepth = (card, distance) => {
  const depth = Math.min(1, Math.abs(distance));
  card.style.setProperty('--cert-ry', `${distance * -16}deg`);
  card.style.setProperty('--cert-rx', `${depth * 2.5}deg`);
  card.style.setProperty('--cert-z', `${depth * -90}px`);
  card.style.setProperty('--cert-y', `${depth * 18}px`);
  card.style.setProperty('--cert-scale', `${1 - depth * 0.12}`);
  card.style.setProperty('--cert-opacity', `${1 - depth * 0.4}`);
  card.style.setProperty('--cert-glow', `${1 - depth}`);
};

const resetCardDepth = (card) => {
  card.style.setProperty('--cert-ry', '0deg');
  card.style.setProperty('--cert-rx', '0deg');
  card.style.setProperty('--cert-z', '0px');
  card.style.setProperty('--cert-y', '0px');
  card.style.setProperty('--cert-scale', '1');
  card.style.setProperty('--cert-opacity', '1');
  card.style.setProperty('--cert-glow', '1');
};

function CertificateCard({ certificate, index, verifiedLabel }) {
  return (
    <article
      data-cert-card
      className="cert-3d-card w-[84vw] shrink-0 snap-center sm:w-[400px] lg:w-[440px]"
    >
      <div
        className="cert-float-inner group relative h-full"
        style={{
          animationDelay: `${index * 0.55}s`,
          animationDuration: `${6.8 + (index % 3) * 0.8}s`,
        }}
      >
        <div className="cert-platform pointer-events-none absolute inset-x-10 -bottom-4 h-7 rounded-[50%] blur-2xl" />
        <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0D0D0F] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:border-[#DC2626]/50 hover:shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(220,38,38,0.2)] sm:p-7">
          <div className="cert-active-glow pointer-events-none absolute inset-0 rounded-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
            style={{ background: 'radial-gradient(circle, #DC2626 0%, transparent 70%)' }}
          />
          <div className="holo-scanline" />
          <div className="pointer-events-none absolute left-4 top-4 h-4 w-4 rounded-tl-lg border-l border-t border-[#DC2626]/25" />
          <div className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 rounded-br-lg border-b border-r border-[#DC2626]/25" />

          <div className="relative z-10 flex items-start justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC2626]/30 bg-[#DC2626]/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#EF4444]">
              <BadgeCheck size={11} />
              {certificate.badge}
            </span>
            <span className="font-display text-3xl font-black leading-none text-white/10">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="relative z-10 mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#DC2626]/40 bg-[#DC2626]/10 text-[#EF4444] shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <Award size={22} />
          </div>

          <div className="relative z-10 mt-4 flex-1">
            <h3 className="font-display text-lg font-bold leading-tight text-white sm:text-xl">
              {certificate.title}
            </h3>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#94A3B8] sm:text-xs">
              {certificate.issuer}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={12} className="text-[#DC2626]" />
                {certificate.date}
              </span>
              <span className="h-1 w-1 rounded-full bg-white/20" />
              <span className="inline-flex items-center gap-1.5">
                <Fingerprint size={12} className="text-[#DC2626]" />
                {certificate.credentialId}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {certificate.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[9px] text-[#F8FAFC]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-5 flex items-center justify-between border-t border-dashed border-white/10 pt-3 font-mono text-[9px] uppercase tracking-wider text-[#64748B]">
            <span>{verifiedLabel}</span>
            <span className="text-[#DC2626]">POLINEMA • TECH</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function CertificateHeader({ t, compact = false }) {
  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
        compact ? 'mb-5 sm:mb-6' : 'mb-8 sm:mb-10'
      }`}
    >
      <div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DC2626]/30 bg-[#DC2626]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#DC2626]">
          <Sparkles size={12} />
          <span>{t.certificates.tag}</span>
        </div>
        <h2 className="font-display text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl lg:text-4xl">
          {t.certificates.title}
        </h2>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
          {t.certificates.subtitle}
        </p>
      </div>

      <div className="flex flex-col items-start gap-2 sm:items-end">
        <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.25em] text-[#DC2626]/80">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
          </span>
          {t.certificates.floatingLabel}
        </span>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#64748B] sm:text-[11px]">
          <MoveHorizontal size={16} className="text-[#DC2626]" />
          <span>{t.certificates.scrollHint}</span>
        </div>
      </div>
    </div>
  );
}

export default function Certificates() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const railRef = useRef(null);
  const nativeTrackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0 });

  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  );
  const [viewportHeight, setViewportHeight] = useState(
    () => (typeof window !== 'undefined' ? window.innerHeight : 900)
  );
  const [travelDistance, setTravelDistance] = useState(0);
  const [progress, setProgress] = useState(0);

  const isPinned = isDesktop && !prefersReducedMotion;
  const sectionHeight = isPinned ? Math.round(viewportHeight + travelDistance * 1.2) : undefined;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const railX = useTransform(smoothProgress, (value) => -value * travelDistance);
  const backdropX = useTransform(smoothProgress, (value) => -value * travelDistance * 0.16);
  const gridX = useTransform(smoothProgress, (value) => -value * travelDistance * 0.32);
  const glowX = useTransform(smoothProgress, (value) => -value * travelDistance * 0.24);
  const pinnedProgressWidth = useTransform(
    smoothProgress,
    (value) => `${Math.max(6, Math.min(100, value * 100))}%`
  );

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(media.matches);
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const onResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!isPinned) return undefined;
    const rail = railRef.current;
    const stage = stageRef.current;
    if (!rail || !stage) return undefined;

    const measure = () => {
      setTravelDistance(Math.max(0, rail.scrollWidth - stage.clientWidth));
      setViewportHeight(window.innerHeight);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    observer.observe(stage);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isPinned]);

  useEffect(() => {
    if (!isPinned) return undefined;
    const rail = railRef.current;
    const stage = stageRef.current;
    if (!rail || !stage) return undefined;

    const update = (latest) => {
      const stageCenter = stage.clientWidth / 2;
      rail.querySelectorAll('[data-cert-card]').forEach((card) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2 + latest;
        const distance = clamp(
          (cardCenter - stageCenter) / Math.max(1, card.offsetWidth * 1.15),
          -1.35,
          1.35
        );
        applyCardDepth(card, distance);
      });
    };

    const unsubscribe = railX.on('change', update);
    const onResize = () => update(railX.get());
    update(railX.get());
    window.addEventListener('resize', onResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', onResize);
    };
  }, [isPinned, railX, travelDistance]);

  useEffect(() => {
    if (isPinned) return undefined;
    const el = nativeTrackRef.current;
    if (!el) return undefined;

    let frame = 0;

    const update = () => {
      frame = 0;
      const maxScroll = el.scrollWidth - el.clientWidth;
      setProgress(maxScroll > 0 ? Math.min(100, (el.scrollLeft / maxScroll) * 100) : 100);

      const cards = Array.from(el.querySelectorAll('[data-cert-card]'));
      if (!cards.length) return;

      if (prefersReducedMotion) {
        cards.forEach(resetCardDepth);
        return;
      }

      const centerInContent = el.scrollLeft + el.clientWidth / 2;
      cards.forEach((card) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = clamp(
          (cardCenter - centerInContent) / Math.max(1, card.offsetWidth * 1.15),
          -1.35,
          1.35
        );
        applyCardDepth(card, distance);
      });
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onWheel = (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const atStart = el.scrollLeft <= 1;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      const canScrollDown = event.deltaY > 0 && !atEnd;
      const canScrollUp = event.deltaY < 0 && !atStart;

      if (canScrollDown || canScrollUp) {
        event.preventDefault();
        el.scrollLeft += event.deltaY;
      }
    };

    el.addEventListener('scroll', scheduleUpdate, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener('scroll', scheduleUpdate);
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isPinned, prefersReducedMotion]);

  const scrollByCard = (direction) => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (isPinned) {
      const rail = railRef.current;
      if (!rail || travelDistance <= 0) return;
      const card = rail.querySelector('[data-cert-card]');
      if (!card) return;
      const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 20;
      const cardStep = card.offsetWidth + gap;
      const scrollStep = (cardStep / travelDistance) * travelDistance * 1.2;
      window.scrollBy({
        top: direction * scrollStep,
        behavior: reduced ? 'auto' : 'smooth',
      });
      return;
    }

    const el = nativeTrackRef.current;
    if (!el) return;
    const card = el.querySelector('[data-cert-card]');
    const gap = Number.parseFloat(window.getComputedStyle(el).columnGap) || 20;
    const amount = card ? card.offsetWidth + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * amount, behavior: reduced ? 'auto' : 'smooth' });
  };

  const handlePointerDown = (event) => {
    if (isPinned || event.pointerType === 'touch') return;
    const el = nativeTrackRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
    };
    el.setPointerCapture?.(event.pointerId);
    el.classList.add('cursor-grabbing');
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return;
    const el = nativeTrackRef.current;
    if (!el) return;
    const delta = event.clientX - dragRef.current.startX;
    el.scrollLeft = dragRef.current.startScroll - delta;
  };

  const endDrag = (event) => {
    const el = nativeTrackRef.current;
    dragRef.current.active = false;
    if (el) {
      el.classList.remove('cursor-grabbing');
      if (event?.pointerId !== undefined) el.releasePointerCapture?.(event.pointerId);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByCard(1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByCard(-1);
    }
  };

  const cards = certificatesData.map((certificate, index) => (
    <CertificateCard
      key={certificate.id}
      certificate={certificate}
      index={index}
      verifiedLabel={t.certificates.verified}
    />
  ));

  if (isPinned) {
    return (
      <section
        id="certificates"
        ref={sectionRef}
        style={{ height: sectionHeight ? `${sectionHeight}px` : undefined }}
        className="relative bg-[#080808]"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="section-divider absolute inset-x-0 top-0" />

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              style={{ x: backdropX }}
              className="absolute left-0 top-[12%] whitespace-nowrap font-display text-[15vw] font-black uppercase leading-none tracking-[0.06em] text-white/[0.025]"
            >
              CREDENTIALS • CERTIFIED • CREDENTIALS • CERTIFIED
            </motion.div>
            <motion.div
              style={{ x: gridX }}
              className="absolute -inset-x-1/2 inset-y-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:76px_76px]"
            />
            <motion.div
              style={{ x: glowX }}
              className="absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
            >
              <div
                className="h-full w-full rounded-full"
                style={{ background: 'radial-gradient(circle, #DC2626 0%, #7F1D1D 45%, transparent 70%)' }}
              />
            </motion.div>
            <div className="absolute left-[12%] top-[24%] h-2 w-2 rounded-full bg-[#DC2626] shadow-[0_0_18px_#DC2626]" />
            <div className="absolute right-[16%] top-[38%] h-1.5 w-1.5 rounded-full bg-[#F87171] shadow-[0_0_14px_#F87171]" />
            <div className="absolute inset-x-0 bottom-0 h-[360px] bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.14),transparent_65%)]" />
          </div>

          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-10 pt-24 sm:px-6 lg:px-12">
            <CertificateHeader t={t} compact />

            <div ref={stageRef} className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#080808] to-transparent sm:w-12" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#080808] to-transparent sm:w-12" />

              <motion.div
                ref={railRef}
                role="region"
                aria-roledescription="carousel"
                aria-label={t.certificates.title}
                tabIndex={0}
                onKeyDown={handleKeyDown}
                style={{ x: railX }}
                className="cert-3d-track flex w-max items-stretch gap-5 pb-12 pt-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/70"
              >
                {cards}
              </motion.div>
            </div>

            <div className="mx-auto mt-2 h-1 w-full max-w-md overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#7F1D1D] via-[#DC2626] to-[#F8FAFC] shadow-[0_0_12px_rgba(220,38,38,0.75)]"
                style={{ width: pinnedProgressWidth }}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="certificates" className="relative overflow-hidden bg-[#080808] py-16 sm:py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 filter blur-[130px]"
        style={{ background: 'radial-gradient(circle, #DC2626 0%, #7F1D1D 45%, transparent 70%)' }}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] overflow-hidden">
        <div className="cert-ambient-orb absolute left-[12%] top-[24%] h-2 w-2 rounded-full bg-[#DC2626] shadow-[0_0_18px_#DC2626]" />
        <div
          className="cert-ambient-orb absolute right-[16%] top-[38%] h-1.5 w-1.5 rounded-full bg-[#F87171] shadow-[0_0_14px_#F87171]"
          style={{ animationDelay: '1.8s' }}
        />
        <div className="absolute left-1/2 top-24 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#DC2626]/30 to-transparent" />
        <div className="absolute left-1/2 top-24 h-40 w-[90%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.14),transparent_65%)] blur-2xl" />
      </div>

      <div className="section-divider mb-12 sm:mb-16" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <CertificateHeader t={t} />

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#080808] to-transparent sm:w-12" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#080808] to-transparent sm:w-12" />

          <div
            ref={nativeTrackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label={t.certificates.title}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            className="cert-3d-track no-scrollbar relative flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto pb-16 pt-12 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/70 sm:gap-5"
          >
            {cards}
          </div>

          <div className="mx-auto mt-2 h-1 w-full max-w-md overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7F1D1D] via-[#DC2626] to-[#F8FAFC] shadow-[0_0_12px_rgba(220,38,38,0.75)] transition-[width] duration-150"
              style={{ width: `${Math.max(6, progress)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
