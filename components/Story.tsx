'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { chapters, hero, shell, type Chapter } from '@/lib/content';
import { nav, sceneState } from '@/lib/store';
import { Pill } from './ui';
import { ChapterVisual } from './visuals';

const NO_NOTES = 'Poznámky prezentátora nie sú súčasťou verejnej verzie.';

const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false });

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Backdrop: generated gradients, one per act (no third-party photos).
// Act 1 intro + agenda + history (0-2) · Act 2 AI + reality (3-4) · Act 3 Bob (5-6) · Act 4 under the hood + serious (7-8) · Act 5 future + join (9-11)
const BACKDROPS = [
  'radial-gradient(circle at 20% 20%, #1d4fd8 0%, transparent 55%), radial-gradient(circle at 85% 80%, #0b1f4d 0%, transparent 60%)',
  'radial-gradient(circle at 80% 20%, #0f766e 0%, transparent 55%), radial-gradient(circle at 15% 85%, #1e1b4b 0%, transparent 60%)',
  'radial-gradient(circle at 25% 25%, #2563eb 0%, transparent 55%), radial-gradient(circle at 80% 85%, #134e4a 0%, transparent 60%)',
  'radial-gradient(circle at 80% 20%, #9a3412 0%, transparent 50%), radial-gradient(circle at 20% 85%, #3b0764 0%, transparent 60%)',
  'radial-gradient(circle at 50% 15%, #6d28d9 0%, transparent 55%), radial-gradient(circle at 50% 95%, #0e7490 0%, transparent 60%)',
];

function backdropIndex(active: number) {
  if (active <= 2) return 0;
  if (active <= 4) return 1;
  if (active <= 6) return 2;
  if (active <= 8) return 3;
  return 4;
}

// Bob mascot (artwork from the IBM workshop deck) sits behind the opening: hero, intro, agenda.
// Position and strength per state; fades out once the history chapter starts.
function bobPose(active: number) {
  if (active < 0) return { opacity: 0.38, x: '30vw', y: '-6vh', scale: 1, rotate: -4 };
  if (active === 0) return { opacity: 0.22, x: '-36vw', y: '-4vh', scale: 0.9, rotate: 3 };
  if (active === 1) return { opacity: 0.22, x: '37vw', y: '-4vh', scale: 0.9, rotate: -3 };
  return { opacity: 0, x: '36vw', y: '40vh', scale: 0.8, rotate: 0 };
}

function ChapterSection({ chapter, index }: { chapter: Chapter; index: number }) {
  const flip = index % 2 === 1;

  if (chapter.wide) {
    return (
      <section
        id={chapter.id}
        data-chapter={index}
        aria-labelledby={`${chapter.id}-title`}
        className="relative mx-auto flex min-h-screen max-w-[1360px] flex-col justify-center px-6 py-24 md:px-10"
      >
        <div data-reveal="text" className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Pill color={chapter.accent}>{chapter.pill}</Pill>
          <h2
            id={`${chapter.id}-title`}
            className="mt-4 text-[clamp(1.7rem,3vw,2.7rem)] font-semibold leading-[1.12] tracking-tight"
          >
            {chapter.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-slate-300">{chapter.body}</p>
          <p className="mono mt-2 text-[0.7rem] font-medium uppercase tracking-widest" style={{ color: chapter.accent }}>
            {chapter.tag}
          </p>
        </div>
        <div
          data-reveal="visual"
          className={`mx-auto mt-6 w-full ${chapter.narrow ? 'max-w-[920px]' : 'max-w-[1240px]'}`}
          style={{ transformOrigin: '50% 50%' }}
        >
          <ChapterVisual chapter={chapter} />
        </div>
      </section>
    );
  }

  return (
    <section
      id={chapter.id}
      data-chapter={index}
      aria-labelledby={`${chapter.id}-title`}
      className="relative mx-auto flex min-h-screen max-w-[1320px] items-center px-6 py-28 md:px-10"
    >
      <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className={flip ? 'lg:order-2' : ''} data-reveal="text">
          <Pill color={chapter.accent}>{chapter.pill}</Pill>
          <h2
            id={`${chapter.id}-title`}
            className="mt-5 text-[clamp(1.9rem,3.4vw,3.1rem)] font-semibold leading-[1.1] tracking-tight"
          >
            {chapter.title}
          </h2>
          <p className="mt-5 max-w-[34rem] text-[1.08rem] leading-relaxed text-slate-300">{chapter.body}</p>
          <p className="mono mt-6 text-[0.72rem] uppercase tracking-widest" style={{ color: chapter.accent }}>
            {chapter.tag}
          </p>
        </div>
        <div className={flip ? 'lg:order-1' : ''} data-reveal="visual" style={{ transformOrigin: '50% 50%' }}>
          <ChapterVisual chapter={chapter} />
        </div>
      </div>
    </section>
  );
}

export default function Story() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [active, setActive] = useState(-1);
  const [notesOpen, setNotesOpen] = useState(false);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    setCalm(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Scroll orchestration: Lenis drives ScrollTrigger; GSAP owns zoom/reveal choreography.
  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;

    if (!calm) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    nav.scrollTo = (target) => {
      if (lenisRef.current) lenisRef.current.scrollTo(target as string, { offset: -10, duration: 1.4 });
      else if (typeof target === 'string') document.querySelector(target)?.scrollIntoView({ behavior: 'auto' });
      else window.scrollTo(0, target);
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          sceneState.progress = self.progress;
        },
      });

      // Hero: pinned zoom-through.
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: '+=110%',
          scrub: calm ? false : 0.6,
          pin: !calm,
          onUpdate: (self) => {
            sceneState.hero = self.progress;
          },
        },
      });
      if (!calm) {
        heroTl
          .to('#hero-copy', { scale: 1.9, opacity: 0, filter: 'blur(10px)', ease: 'power2.in' }, 0)
          .to('#hero-cue', { opacity: 0, y: 30 }, 0);
      }

      gsap.utils.toArray<HTMLElement>('[data-chapter]').forEach((el) => {
        const i = Number(el.dataset.chapter);
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (self.isActive) {
              sceneState.active = i;
              sceneState.accent = chapters[i].accent;
              setActive(i);
            }
          },
        });
        if (calm) return;
        const text = el.querySelector('[data-reveal="text"]');
        const visual = el.querySelector('[data-reveal="visual"]');
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.from(text, {
          x: 60 * dir,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
        });
        gsap.fromTo(
          visual,
          { scale: 0.86, opacity: 0.2, y: 60 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 30%', scrub: 0.6 },
          },
        );
        gsap.to(visual, {
          scale: 0.96,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'bottom 45%', end: 'bottom 5%', scrub: 0.6, immediateRender: false },
        });
      });

      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: '+=110%',
        onToggle: (self) => {
          if (self.isActive) {
            sceneState.active = -1;
            sceneState.accent = '#3a86ff';
            setActive(-1);
          }
        },
      });
    }, root);

    return () => {
      ctx.revert();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [calm]);

  // Keyboard: N notes, M calm mode, arrows step chapters.
  const step = useCallback(
    (dir: 1 | -1) => {
      const target = Math.min(chapters.length - 1, Math.max(0, active + dir));
      nav.scrollTo(`#${chapters[target].id}`);
    },
    [active],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && ['INPUT', 'TEXTAREA'].includes(t.tagName)) return;
      if (e.key === 'n' || e.key === 'N') setNotesOpen((o) => !o);
      else if (e.key === 'm' || e.key === 'M') setCalm((c) => !c);
      else if (e.key === 'Escape') setNotesOpen(false);
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') step(1);
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const current = active >= 0 ? chapters[active] : null;

  return (
    <div ref={root} className="relative">
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-teal focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to story
      </a>

      {/* Generated gradient backdrop: switches with the act */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {BACKDROPS.map((bg, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
            style={{ backgroundImage: bg, opacity: i === backdropIndex(active) ? 0.75 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-[#060b18]/70" />
      </div>

      {/* Bob in the background for the opening act */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 flex items-end justify-center overflow-hidden">
        <motion.img
          src={asset('/bob.png')}
          alt=""
          className="h-[72vh] w-auto max-w-none select-none"
          initial={false}
          animate={bobPose(active)}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
        />
      </div>

      {!calm && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
          <Scene3D />
        </div>
      )}

      <header className="glass fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-4 border-b border-white/10 px-5 md:px-8">
        <div className="flex items-center gap-3">
          <span className="mono rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-[0.72rem] font-medium tracking-wider text-teal">
            {shell.brand}
          </span>
          <span className="hidden text-sm font-semibold md:inline">{shell.title}</span>
        </div>

        <nav aria-label="Chapters" className="hidden items-center gap-1.5 lg:flex">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => nav.scrollTo(`#${c.id}`)}
              aria-label={c.rail}
              aria-current={i === active}
              title={c.rail}
              className="group relative grid h-6 w-6 cursor-pointer place-items-center"
            >
              <motion.span
                className="block rounded-full"
                animate={{
                  width: i === active ? 22 : 7,
                  height: 7,
                  background: i <= active ? c.accent : 'rgba(255,255,255,0.22)',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="mono hidden min-w-24 text-right text-[0.7rem] uppercase tracking-wider text-muted xl:inline">
            {current ? current.rail : 'Start'}
          </span>
          <button
            type="button"
            onClick={() => setCalm((c) => !c)}
            aria-pressed={calm}
            title="Calm mode (M)"
            className="cursor-pointer rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:border-cyan"
          >
            {calm ? 'Calm: on' : 'Calm: off'}
          </button>
          <button
            type="button"
            onClick={() => setNotesOpen((o) => !o)}
            aria-expanded={notesOpen}
            title="Poznámky prezentátora (N)"
            className="cursor-pointer rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:border-cyan"
          >
            Poznámky
          </button>
        </div>
      </header>

      <div className="fixed left-0 right-0 top-16 z-50 h-[3px] bg-white/5" aria-hidden>
        <div
          className="h-full origin-left bg-gradient-to-r from-blue via-cyan to-teal transition-transform duration-300"
          style={{ transform: `scaleX(${(active + 1) / chapters.length})` }}
        />
      </div>

      <main id="story" className="relative z-10">
        <section id="hero" className="relative flex h-screen items-center justify-center overflow-hidden px-6">
          <div id="hero-copy" className="mx-auto max-w-5xl text-center">
            <Pill color="#82b1ff">{hero.pill}</Pill>
            <h1 className="mt-6 bg-gradient-to-br from-white via-[#cfe2fe] to-cyan bg-clip-text text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[1.05] tracking-tight text-transparent">
              {hero.title}
              <span className="mt-2 block text-[0.38em] font-light text-slate-200">{hero.subtitle}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[1.1rem] text-slate-300">{hero.body}</p>
          </div>
          <div id="hero-cue" className="mono absolute bottom-10 flex flex-col items-center gap-2 text-xs text-muted">
            <span>{hero.cue}</span>
            <motion.span animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
              ↓
            </motion.span>
          </div>
        </section>

        {chapters.map((c, i) => (
          <ChapterSection key={c.id} chapter={c} index={i} />
        ))}

        <footer className="mono relative z-10 pb-16 pt-6 text-center text-xs text-dim">
          {shell.footer}
          <br />
          {shell.footerNote}
        </footer>
      </main>

      {/* Presenter notes drawer (Slovak). Never part of the slides. */}
      <AnimatePresence>
        {notesOpen && (
          <motion.aside
            role="complementary"
            aria-label="Poznámky prezentátora"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            className="glass fixed bottom-0 right-0 top-16 z-[60] w-full max-w-md overflow-y-auto border-l border-white/10 p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="mono text-xs uppercase tracking-widest text-teal">Poznámky prezentátora</p>
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                className="cursor-pointer rounded-md border border-white/15 px-2.5 py-1 text-xs"
              >
                Zavrieť (Esc)
              </button>
            </div>
            {current ? (
              <>
                <p className="text-lg font-semibold">{current.title}</p>
                <p className="mt-3 leading-relaxed text-slate-200">{current.notes || NO_NOTES}</p>
                {current.ask && (
                  <div className="mt-5 rounded-xl border border-teal/30 bg-teal/10 p-3">
                    <p className="mono text-[0.65rem] uppercase tracking-wider text-teal">Otázka pre publikum</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-100">{current.ask}</p>
                  </div>
                )}
              </>
            ) : (
              <>
                <p className="text-lg font-semibold">{hero.title}</p>
                <p className="mt-3 leading-relaxed text-slate-200">{hero.notes || NO_NOTES}</p>
              </>
            )}
            <p className="mono mt-8 text-[0.68rem] uppercase tracking-wider text-dim">
              N poznámky · M pokojný režim · ← → kapitoly
            </p>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
