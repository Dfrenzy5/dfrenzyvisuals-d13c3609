import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  INFIDELITY_EPISODES,
  isEpisodeLive,
  nextEpisodeIndex,
  type InfidelityEpisode,
} from "@/data/infidelity-episodes";
import { useNow } from "@/lib/use-now";

const SLIDE_MS = 6000;
const SWIPE_PX = 45;

/**
 * Homepage premiere carousel for INFIDELITY UNLIMITED.
 * One banner at a time; slides every 6 seconds, pauses on hover, focus and touch,
 * swipes on phones, and opens on the next episode still to premiere. Each banner
 * switches from "Premieres …" to "Now streaming" once its premiere time has passed.
 */
export function InfidelityPremiereCarousel() {
  const episodes = INFIDELITY_EPISODES;
  const count = episodes.length;
  const now = useNow();

  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const startedOnNext = useRef(false);

  // Open on the next episode still to premiere, once the real time is known.
  useEffect(() => {
    if (now === null || startedOnNext.current) return;
    startedOnNext.current = true;
    setIndex(nextEpisodeIndex(now));
  }, [now]);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  const paused = hovered || focused || touching || reduced || !inView || !pageVisible;

  // Auto-advance. Keyed on index, so any manual move restarts the 6-second count.
  useEffect(() => {
    if (paused || count < 2) return;
    const t = window.setTimeout(next, SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, next, count]);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setTouching(true);
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStartX.current;
    const end = e.changedTouches[0]?.clientX;
    touchStartX.current = null;
    setTouching(false);
    if (start === null || end === undefined) return;
    const dx = end - start;
    if (dx <= -SWIPE_PX) next();
    else if (dx >= SWIPE_PX) prev();
  };

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="INFIDELITY UNLIMITED episode premieres"
      className="mx-auto w-full max-w-6xl px-6 pt-10 pb-10 sm:pt-14"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => {
        // Pause for keyboard focus only, so a mouse click on an arrow doesn't stop the slideshow for good.
        const t = e.target as HTMLElement;
        if (typeof t.matches === "function" && t.matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        else if (e.key === "ArrowLeft") prev();
      }}
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-[#00E5FF]/40 bg-[#06111b] shadow-[0_0_36px_rgba(0,229,255,0.10)]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => {
          touchStartX.current = null;
          setTouching(false);
        }}
      >
        <div
          className={`flex ${reduced ? "" : "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
          aria-live={paused ? "polite" : "off"}
        >
          {episodes.map((ep, i) => (
            <EpisodeSlide
              key={ep.number}
              episode={ep}
              live={isEpisodeLive(ep, now)}
              active={i === index}
              position={i + 1}
              total={count}
            />
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="group" aria-label="Choose an episode">
            {episodes.map((ep, i) => (
              <button
                key={ep.number}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show episode ${ep.number}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-[#00E5FF]" : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
            <span className="ml-3 font-display text-[10px] tracking-[0.3em] text-white/50">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous episode"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00E5FF]/40 text-[#00E5FF] transition hover:bg-[#00E5FF]/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next episode"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00E5FF]/40 text-[#00E5FF] transition hover:bg-[#00E5FF]/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function EpisodeSlide({
  episode,
  live,
  active,
  position,
  total,
}: {
  episode: InfidelityEpisode;
  live: boolean;
  active: boolean;
  position: number;
  total: number;
}) {
  const n = episode.number;
  const thumb = `https://img.youtube.com/vi/${episode.youtubeId}/maxresdefault.jpg`;
  const fallback = `https://img.youtube.com/vi/${episode.youtubeId}/hqdefault.jpg`;

  return (
    <div
      className="w-full shrink-0"
      role="group"
      aria-roledescription="slide"
      aria-label={`Episode ${n}, ${position} of ${total}`}
      aria-hidden={!active}
      inert={!active}
    >
      <div className="grid md:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-[220px] overflow-hidden sm:min-h-[300px]">
          <img
            src={thumb}
            alt={`INFIDELITY UNLIMITED — Episode ${n} premiere artwork`}
            className="absolute inset-0 h-full w-full object-cover"
            decoding="async"
            onError={(event) => {
              if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent md:bg-gradient-to-r" />
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/60 bg-black/75 px-4 py-2 font-display text-[9px] font-bold tracking-[0.25em] text-[#00E5FF]">
            {live && (
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5FF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00E5FF]" />
              </span>
            )}
            {live ? "NOW STREAMING" : `PREMIERES ${episode.dateLabel.toUpperCase()}`}
          </span>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="font-display text-[10px] tracking-[0.45em] text-[#00E5FF]">
            EPISODE {n} · {episode.title.toUpperCase()}
          </p>
          <h2 className="mt-3 font-display text-2xl font-black tracking-[0.12em] text-white sm:text-3xl">
            INFIDELITY UNLIMITED — EPISODE {n}
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/70">
            {live
              ? `Episode ${n} is now streaming on VickiVon TV. Watch it on YouTube or on the series page.`
              : `Episode ${n} premieres on VickiVon TV on ${episode.dayDateLabel} at 7:00 PM (WAT). Set a reminder and join the next chapter of the series.`}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/portfolio/$slug"
              params={{ slug: "infidelity-unlimited" }}
              hash={`episode-${n}`}
              className="inline-flex items-center justify-center gap-2 border border-[#00E5FF]/60 bg-[#00E5FF]/10 px-5 py-3 font-display text-[10px] font-bold tracking-[0.18em] text-[#00E5FF] transition hover:bg-[#00E5FF]/20"
            >
              SERIES & EPISODE PAGE <span aria-hidden="true">→</span>
            </Link>
            <a
              href={`https://youtu.be/${episode.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/30 px-5 py-3 font-display text-[10px] font-bold tracking-[0.18em] text-white transition hover:border-white/70"
            >
              {live ? `WATCH EPISODE ${n}` : `EPISODE ${n} PREMIERE`} <span aria-hidden="true">▶</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
