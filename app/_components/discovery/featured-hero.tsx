"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { Show } from "../../shows";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  TicketIcon,
} from "./icons";
import { formatDate, formatTime, lookFor } from "./schedule";

type Props = {
  films: Show[];
  suspended: boolean;
  onBook: (show: Show) => void;
};

export function FeaturedHero({ films, suspended, onBook }: Props) {
  const initial = useMemo(
    () => films.find((film) => film.id === "interstellar") ?? films[0],
    [films],
  );
  const [previous, setPrevious] = useState<string>();
  const [activeId, setActiveId] = useState(initial?.id ?? "");
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [onscreen, setOnscreen] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const heroRef = useRef<HTMLElement>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  const activeIndex = Math.max(
    0,
    films.findIndex((film) => film.id === activeId),
  );
  const film = films[activeIndex] ?? films[0];
  const look = lookFor(film.id);
  const total = films.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const update = () => setTabHidden(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const node = heroRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnscreen(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playing =
    !reduced && !userPaused && !hovered && onscreen && !tabHidden && !suspended;
  function advance() {
    if (total < 2) return;
    setPrevious(film.id);
    setActiveId(films[(activeIndex + 1) % total].id);
  }

  const goTo = useCallback(
    (index: number) => {
      if (total < 2) return;
      const next = ((index % total) + total) % total;
      setPrevious(film.id);
      setActiveId(films[next].id);
      setUserPaused(true);
      setAnnouncement(`Now featuring ${films[next].title}`);
    },
    [films, total, film.id],
  );

  const step = useCallback(
    (direction: 1 | -1) => goTo(activeIndex + direction),
    [activeIndex, goTo],
  );

  function togglePlayback() {
    const next = !userPaused;
    setUserPaused(next);
    setAnnouncement(
      next ? "Featured slideshow playing" : "Featured slideshow paused",
    );
  }

  if (!film) return null;

  const activeDate = formatDate(film.dateISO, film.timeZone);
  const activeTime = formatTime(film.time);

  return (
    <section
      ref={heroRef}
      aria-roledescription="carousel"
      aria-label="Featured films"
      className="disc-hero"
      style={
        {
          "--tint": look.tint,
          "--disc-play": playing ? "running" : "paused",
        } as CSSProperties
      }
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
        swipeRef.current = null;
      }}
      onPointerDown={(event) => {
        if (!event.isPrimary) return;
        swipeRef.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={(event) => {
        const start = swipeRef.current;
        swipeRef.current = null;
        if (!start || !event.isPrimary) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          step(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        swipeRef.current = null;
      }}
      onFocusCapture={(event) => {
        const target = event.target as HTMLElement;
        if (target.dataset.slideToggle !== undefined) return;
        if (target.matches(":focus-visible")) setUserPaused(true);
      }}
    >
      <div className="disc-hero-backdrop" aria-hidden>
        {films
          .filter((item) => item.id === film.id || item.id === previous)
          .map((item) => (
            <div
              key={item.id}
              className="disc-hero-layer"
              data-active={item.id === film.id}
              data-film={item.id}
            >
              <Image
                src={item.posterSrc}
                alt=""
                fill
                loading="eager"
                fetchPriority={item.id === film.id ? "high" : "auto"}
                onError={(e) => {
                  e.currentTarget.style.visibility = "hidden";
                }}
                sizes="(min-width: 768px) 74vw, 100vw"
                className="disc-hero-img"
                style={{ objectPosition: lookFor(item.id).focus }}
              />
            </div>
          ))}
        <div
          className="disc-hero-tint"
          style={{ backgroundColor: look.tint }}
        />
        <div className="disc-hero-shade" />
      </div>

      <div className="disc-container disc-hero-inner">
        <div className="disc-hero-grid">
          <div className="disc-hero-copy">
            <p className="disc-eyebrow">Featured film</p>
            <h1 className="disc-hero-title mt-3 text-ink">{film.title}</h1>
            <p className="disc-hero-meta mt-4">
              {film.meta}
              <span aria-hidden> · </span>
              {film.venue}
            </p>

            <div className="disc-actions">
              <button
                type="button"
                className="disc-primary-button"
                onClick={() => onBook(film)}
              >
                <TicketIcon className="size-5" />
                Book Tickets
              </button>

              <Link
                href={`/book/${film.id}`}
                className="disc-time-link"
                aria-label={`${film.title}, ${activeDate} at ${activeTime}, ${film.hall}, ${film.venue}. Choose seats.`}
              >
                <CalendarIcon className="size-4" />
                {activeDate} · {activeTime}
              </Link>
            </div>
          </div>
        </div>

        {total > 1 && !reduced && (
          <div className="disc-progress" aria-hidden>
            <span key={film.id} onAnimationEnd={advance} />
          </div>
        )}
        {total > 1 && (
          <div className="disc-hero-controls">
            <div className="disc-hero-dots">
              {films.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className="disc-dot-button"
                  aria-label={`Show ${item.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                >
                  <span className="disc-dot" />
                </button>
              ))}
            </div>
            <span className="disc-hero-count" aria-hidden>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                className="disc-icon-button"
                aria-label="Previous featured film"
                onClick={() => step(-1)}
              >
                <ChevronLeftIcon className="size-5" />
              </button>
              <button
                type="button"
                className="disc-icon-button"
                aria-label="Next featured film"
                onClick={() => step(1)}
              >
                <ChevronRightIcon className="size-5" />
              </button>
              {!reduced && (
                <button
                  type="button"
                  data-slide-toggle
                  className="disc-icon-button"
                  aria-label={
                    userPaused
                      ? "Play featured slideshow"
                      : "Pause featured slideshow"
                  }
                  onClick={togglePlayback}
                >
                  {userPaused ? (
                    <PlayIcon className="size-4" />
                  ) : (
                    <PauseIcon className="size-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
