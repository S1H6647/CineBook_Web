"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AuthBrand } from "../../_components/auth-brand";
import { CinematicBackground } from "./cinematic-background";
import { featuredFilms, initialFilmId } from "./film-data";
import { MoviePosterCarousel } from "./movie-poster-carousel";

const ROTATE_MS = 8000;
const TOTAL = featuredFilms.length;
const EXIT_MS = 180;

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [activeId, setActiveId] = useState(initialFilmId);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [formFocused, setFormFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const formRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const exitTimer = useRef<number | null>(null);
  const pendingHref = useRef<string | null>(null);
  const firstRender = useRef(true);

  const isRegister = pathname === "/register";
  const activeIndex = Math.max(
    0,
    featuredFilms.findIndex((film) => film.id === activeId),
  );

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
    if (reduced || userPaused || hovered || formFocused || tabHidden || TOTAL < 2) return;
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const index = featuredFilms.findIndex((film) => film.id === current);
        return featuredFilms[(index + 1) % TOTAL].id;
      });
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [reduced, userPaused, hovered, formFocused, tabHidden]);

  // The layout persists across /login and /register: only the form panel swaps.
  useEffect(() => {
    if (exitTimer.current !== null) {
      window.clearTimeout(exitTimer.current);
      exitTimer.current = null;
    }
    const swapped = pendingHref.current !== null;
    pendingHref.current = null;

    if (!firstRender.current) {
      formRef.current?.focus({ preventScroll: true });
      if (swapped) window.scrollTo(0, 0);
    }
    firstRender.current = false;

    return () => {
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
    };
  }, [pathname]);

  const activate = useCallback((index: number) => {
    const next = ((index % TOTAL) + TOTAL) % TOTAL;
    setActiveId(featuredFilms[next].id);
    setUserPaused(true);
    setAnnouncement(`Now showing ${featuredFilms[next].title}`);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => activate(activeIndex + direction),
    [activate, activeIndex],
  );

  const toggleAutoplay = useCallback(() => {
    setUserPaused((paused) => {
      setAnnouncement(paused ? "Slideshow playing" : "Slideshow paused");
      return !paused;
    });
  }, []);

  // Fade the current form out before navigating between the two auth forms.
  const handleFormClickCapture = (event: React.MouseEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as HTMLElement).closest?.("a");
    const href = anchor?.getAttribute("href");
    if (!anchor || (href !== "/login" && href !== "/register")) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (href === pathname) {
      event.preventDefault();
      return;
    }
    if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    if (pendingHref.current) return;
    pendingHref.current = href;
    panelRef.current?.setAttribute("data-exiting", "true");
    exitTimer.current = window.setTimeout(() => {
      exitTimer.current = null;
      router.push(href);
    }, EXIT_MS);
  };

  return (
    <div className="cbk-login relative isolate min-h-screen min-h-dvh overflow-x-clip bg-[#080A10] text-[#F5F7FA]">
      <CinematicBackground activeId={activeId} />

      <div className="relative mx-auto grid min-h-screen min-h-dvh w-full max-w-[2200px] grid-cols-1 lg:grid-cols-[54fr_46fr] xl:grid-cols-[58fr_42fr]">
        <section
          aria-label="Featured films"
          className="flex min-w-0 flex-col px-5 pt-[max(0.9rem,env(safe-area-inset-top))] pb-2.5 sm:px-8 sm:pt-6 sm:pb-4 lg:px-[clamp(32px,3.9vw,56px)] lg:pt-[clamp(28px,4.5vh,52px)] lg:pb-[clamp(24px,4.5vh,60px)]"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setHovered(false);
          }}
        >
          <div className="cbk-rise relative z-10 flex items-center">
            <AuthBrand className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#53D9F5]" />
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-1.5 sm:py-3 lg:py-4 lg:pb-[clamp(8px,3vh,40px)]">
            <div className="cbk-stage cbk-rise w-full" style={{ animationDelay: "80ms" }}>
              <MoviePosterCarousel
                films={featuredFilms}
                activeIndex={activeIndex}
                announcement={announcement}
                paused={userPaused}
                onSelect={activate}
                onStep={step}
                onToggleAutoplay={toggleAutoplay}
                onCarouselFocus={() => setUserPaused(true)}
              />
            </div>
          </div>

          <div className="cbk-rise relative z-10 hidden lg:block" style={{ animationDelay: "160ms" }}>
            <p className="text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-[#A1A8B8]">
              Featured films
            </p>
            <h2 className="cbk-hero-title mt-3 text-[#F5F7FA]">
              Your next escape
              <br />
              starts here.
            </h2>
          </div>
        </section>

        <section
          ref={formRef}
          tabIndex={-1}
          aria-label={isRegister ? "Create account" : "Sign in"}
          className="relative flex min-w-0 items-center justify-center px-5 pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] outline-none sm:px-8 lg:px-8 lg:py-10"
          onClickCapture={handleFormClickCapture}
          onFocusCapture={() => setFormFocused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFormFocused(false);
          }}
        >
          <div
            key={pathname}
            ref={panelRef}
            className="auth-form-panel w-full min-w-0 max-w-[420px]"
          >
            {children}
          </div>
        </section>
      </div>
    </div>
  );
}
