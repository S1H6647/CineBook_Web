"use client";

import Image from "next/image";
import { useRef } from "react";
import type { FeaturedFilm } from "./film-data";

type Props = {
  films: FeaturedFilm[];
  activeIndex: number;
  announcement: string;
  paused: boolean;
  onSelect: (index: number) => void;
  onStep: (direction: 1 | -1) => void;
  onToggleAutoplay: () => void;
  onCarouselFocus: () => void;
};

function roleFor(diff: number, total: number) {
  if (diff === 0) return "active";
  if (diff === 1) return "next";
  // With two films the "previous" slot would duplicate the same poster.
  if (total > 2 && diff === total - 1) return "prev";
  return "hidden";
}

const iconButton =
  "flex size-9 items-center justify-center rounded-full text-[#C9D0DD] transition-[color,background-color,transform] duration-200 hover:bg-white/[0.07] hover:text-[#F5F7FA] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#53D9F5] motion-reduce:transition-none";

export function MoviePosterCarousel({
  films,
  activeIndex,
  announcement,
  paused,
  onSelect,
  onStep,
  onToggleAutoplay,
  onCarouselFocus,
}: Props) {
  const fanRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const film = films[activeIndex] ?? films[0];
  const total = films.length;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !fanRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = fanRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    fanRef.current.style.setProperty("--tilt-y", `${(px * 8).toFixed(2)}deg`);
    fanRef.current.style.setProperty("--tilt-x", `${(-py * 8).toFixed(2)}deg`);
  }

  function resetTilt() {
    fanRef.current?.style.setProperty("--tilt-x", "0deg");
    fanRef.current?.style.setProperty("--tilt-y", "0deg");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    // Only the carousel itself handles arrows; never steal keys from inputs.
    if ((e.target as HTMLElement).closest("input, textarea, [contenteditable]")) return;
    e.preventDefault();
    onStep(e.key === "ArrowRight" ? 1 : -1);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured films"
      className="flex w-full flex-col items-center"
      onKeyDown={handleKeyDown}
      onFocusCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onCarouselFocus();
      }}
    >
      <div
        ref={fanRef}
        className="cbk-fan"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          resetTilt();
          swipe.current = null;
        }}
        onPointerDown={(e) => {
          if (e.isPrimary) swipe.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start || !e.isPrimary) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            onStep(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        {films.map((item, index) => {
          const diff = (index - activeIndex + total) % total;
          const role = roleFor(diff, total);
          const isSide = role === "prev" || role === "next";
          return (
            <button
              key={item.id}
              type="button"
              data-role={role}
              className="cbk-poster"
              style={{ "--enter-delay": `${role === "active" ? 120 : 220}ms` } as React.CSSProperties}
              tabIndex={isSide ? 0 : -1}
              disabled={role === "hidden"}
              aria-hidden={role === "hidden" || undefined}
              aria-current={role === "active" ? "true" : undefined}
              aria-label={isSide ? `Show ${item.title}` : `${item.title}, now showing`}
              onClick={() => {
                if (isSide) onSelect(index);
              }}
            >
              <span className="cbk-poster-inner">
                <Image
                  src={item.posterSrc}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 310px, (min-width: 768px) 230px, 130px"
                  className="object-cover"
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex min-h-6 items-baseline justify-center gap-2 whitespace-nowrap px-4 text-center lg:mt-5">
        <span className="text-[15px] font-medium tracking-[-0.01em] text-[#F5F7FA] max-lg:text-sm">
          {film.title}
        </span>
        <span className="text-[13px] text-[#A1A8B8] max-lg:text-xs">{film.meta}</span>
      </div>

      {total > 1 && (
        <div className="mt-1.5 flex items-center gap-0.5 lg:mt-2">
          <button type="button" className={iconButton} aria-label="Previous film" onClick={() => onStep(-1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className="flex items-center gap-1.5 px-2" aria-hidden>
            {films.map((item, index) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                  index === activeIndex ? "w-5 bg-[#53D9F5]" : "w-1.5 bg-white/25"
                }`}
              />
            ))}
          </div>

          <button type="button" className={iconButton} aria-label="Next film" onClick={() => onStep(1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          <button
            type="button"
            className={`${iconButton} motion-reduce:hidden`}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={onToggleAutoplay}
          >
            {paused ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <rect x="6.5" y="5" width="3.8" height="14" rx="1" />
                <rect x="13.7" y="5" width="3.8" height="14" rx="1" />
              </svg>
            )}
          </button>
        </div>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
