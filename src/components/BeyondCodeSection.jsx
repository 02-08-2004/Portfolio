import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { chapters as CHAPTERS } from '../data.js';

const TOTAL = CHAPTERS.length;

function ChapterIllustration({ index }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className="w-24 h-24 sm:w-28 sm:h-28 text-ink/25 shrink-0 select-none"
    >
      <circle cx="70" cy="70" r="56" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
      <circle cx="70" cy="70" r="44" stroke="#6347d1" strokeOpacity="0.16" strokeDasharray="3 5" strokeWidth="1" />

      {index === 0 && (
        <>
          <line x1="42" y1="42" x2="98" y2="98" stroke="currentColor" strokeWidth="1.2" />
          <line x1="98" y1="42" x2="42" y2="98" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="8" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="2.6" fill="#6347d1" fillOpacity="0.85" />
        </>
      )}

      {index === 1 && (
        <>
          <rect x="44" y="44" width="34" height="34" rx="5" stroke="currentColor" strokeWidth="1.2" />
          <rect x="62" y="62" width="34" height="34" rx="5" stroke="currentColor" strokeWidth="1.2" fill="#ffffff" />
          <line x1="70" y1="74" x2="88" y2="74" stroke="currentColor" strokeWidth="1.1" />
          <line x1="70" y1="82" x2="82" y2="82" stroke="#6347d1" strokeOpacity="0.85" strokeWidth="1.3" />
        </>
      )}

      {index === 2 && (
        <>
          <polygon points="70,38 98,88 42,88" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="70" cy="38" r="4.5" fill="#ffffff" stroke="#6347d1" strokeOpacity="0.9" strokeWidth="1.3" />
          <circle cx="98" cy="88" r="4.5" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="42" cy="88" r="4.5" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="71" r="2.5" fill="currentColor" fillOpacity="0.45" />
        </>
      )}

      {index === 3 && (
        <>
          <rect x="40" y="44" width="60" height="52" rx="7" stroke="currentColor" strokeWidth="1.2" />
          <line x1="40" y1="58" x2="100" y2="58" stroke="currentColor" strokeWidth="1" />
          <line x1="62" y1="58" x2="62" y2="96" stroke="currentColor" strokeWidth="1" />
          <circle cx="48" cy="51" r="2.2" fill="#6347d1" fillOpacity="0.85" />
          <circle cx="55" cy="51" r="2" fill="#c76b50" fillOpacity="0.7" />
        </>
      )}

      {index === 4 && (
        <>
          <ellipse cx="70" cy="70" rx="38" ry="18" transform="rotate(-30 70 70)" stroke="currentColor" strokeWidth="1.1" />
          <ellipse cx="70" cy="70" rx="38" ry="18" transform="rotate(30 70 70)" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M70 55C71 64 76 69 85 70C76 71 71 76 70 85C69 76 64 71 55 70C64 69 69 64 70 55Z"
            fill="#6347d1"
            fillOpacity="0.7"
          />
        </>
      )}

      {index === 5 && (
        <>
          <circle cx="70" cy="70" r="28" stroke="currentColor" strokeDasharray="3 4" strokeWidth="1.1" />
          <line x1="70" y1="42" x2="70" y2="98" stroke="currentColor" strokeWidth="1.1" />
          <line x1="42" y1="70" x2="98" y2="70" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="70" cy="70" r="7" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="42" r="3" fill="#6347d1" fillOpacity="0.85" />
          <circle cx="98" cy="70" r="3" fill="#c76b50" fillOpacity="0.75" />
        </>
      )}

      {index === 6 && (
        <>
          <circle cx="70" cy="70" r="34" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <line x1="46" y1="46" x2="94" y2="94" stroke="currentColor" strokeWidth="1.2" />
          <line x1="94" y1="46" x2="46" y2="94" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="9" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="3" fill="#6347d1" fillOpacity="0.85" />
        </>
      )}
    </svg>
  );
}

function getCircularOffset(index, active) {
  let diff = index - active;
  if (diff > TOTAL / 2) diff -= TOTAL;
  if (diff < -TOTAL / 2) diff += TOTAL;
  return diff;
}

export default function BeyondCodeSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % TOTAL);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + TOTAL) % TOTAL);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5200);
    return () => clearInterval(id);
  }, [paused, next]);

  const handleDragEnd = (_e, info) => {
    if (info.offset.x < -55) next();
    else if (info.offset.x > 55) prev();
  };

  return (
    <section
      id="beyond"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-sand/45 border-y border-ink/5 scroll-mt-16 py-14 sm:py-16 overflow-hidden"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-80 h-80 rounded-full bg-accent/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-amberwarm/[0.06] blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        {/* Compact Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-9 sm:mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/85 px-4 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.24em] text-accent shadow-sm">
            My Journey
          </span>
          <h2 className="mt-3.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
            BEYOND CODE
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-ink/60 max-w-md mx-auto">
            Interactive chapters of what I build, explore, and keep learning.
          </p>
        </motion.div>

        {/* 3D Coverflow / Editorial Deck Stage */}
        <div
          className="relative mx-auto max-w-5xl h-[330px] sm:h-[310px] flex items-center justify-center"
          role="region"
          aria-roledescription="carousel"
          aria-label="Beyond Code journey chapters"
        >
          {CHAPTERS.map((chapter, index) => {
            const offset = getCircularOffset(index, active);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            if (!isVisible) return null;

            const xPercent = offset * 54;
            const scale = isCenter ? 1 : 0.86;
            const rotateY = offset * -8;
            const opacity = isCenter ? 1 : 0.52;
            const zIndex = isCenter ? 30 : 15;

            return (
              <motion.article
                key={chapter.num}
                initial={false}
                animate={{
                  x: `${xPercent}%`,
                  scale,
                  opacity,
                  zIndex,
                  rotateY,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 28,
                }}
                drag={isCenter ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={isCenter ? handleDragEnd : undefined}
                onClick={() => {
                  if (!isCenter) setActive(index);
                }}
                style={{ perspective: 1200 }}
                className={`absolute w-[92%] sm:w-[68%] md:w-[64%] rounded-[28px] border p-6 sm:p-8 select-none transition-shadow ${
                  isCenter
                    ? 'bg-white border-ink/10 shadow-[0_24px_60px_-18px_rgba(27,24,38,0.18)] cursor-grab active:cursor-grabbing'
                    : 'bg-white/80 border-ink/8 shadow-soft cursor-pointer hover:opacity-80 hidden sm:block'
                }`}
              >
                {/* Top Accent Hairline on Active Card */}
                {isCenter && (
                  <div className="absolute top-0 inset-x-8 h-[3px] rounded-b-full bg-gradient-to-r from-accent via-violet-400 to-amberwarm" />
                )}

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-ink leading-none">
                      {chapter.num}
                    </span>
                    <span className="text-xs font-mono font-semibold text-ink/35">
                      / 0{TOTAL}
                    </span>
                  </div>
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-accent/10 text-accent">
                    {chapter.category}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-6">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight text-ink">
                      {chapter.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/65">
                      {chapter.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {chapter.tags.map((tag) => (
                        <span key={tag} className="tag text-[11px] font-semibold text-ink/75">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="hidden md:flex items-center justify-center">
                    <ChapterIllustration index={index} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Sleek Carousel Controls + Chapter Selector Bar */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous chapter"
            className="w-10 h-10 rounded-full border border-ink/15 bg-white text-ink grid place-items-center shadow-sm hover:bg-ink hover:text-white transition"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-1.5 bg-white/85 border border-ink/10 rounded-full px-2.5 py-1.5 shadow-sm">
            {CHAPTERS.map((ch, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Go to chapter ${ch.num}: ${ch.title}`}
                  className={`h-7 rounded-full font-mono text-[11px] font-semibold transition-all ${
                    isCurrent
                      ? 'px-3 bg-accent text-white shadow-sm'
                      : 'w-7 text-ink/50 hover:text-ink hover:bg-cream'
                  }`}
                >
                  {ch.num}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next chapter"
            className="w-10 h-10 rounded-full border border-ink/15 bg-white text-ink grid place-items-center shadow-sm hover:bg-ink hover:text-white transition"
          >
            <ChevronRight size={18} />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume auto-advance' : 'Pause auto-advance'}
            title={paused ? 'Resume auto-advance' : 'Pause auto-advance'}
            className="w-9 h-9 rounded-full border border-ink/10 bg-white/80 text-ink/60 grid place-items-center hover:text-accent transition"
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-center text-xs font-mono text-ink/45 mt-3"
          >
            Chapter {CHAPTERS[active].num} · {CHAPTERS[active].title} — drag card or click side cards
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}
