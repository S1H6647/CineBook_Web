"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Show } from "../../shows";
import { DiscoveryHeader } from "./discovery-header";
import { FeaturedHero } from "./featured-hero";
import { MovieShelf } from "./movie-shelf";
import { formatDate, isBookable } from "./schedule";
import { SearchDialog } from "./search-dialog";
import { ShowtimePicker } from "./showtime-picker";

export function DiscoveryExperience({ shows }: { shows: Show[] }) {
  const [now, setNow] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pickerShow, setPickerShow] = useState<Show | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setNow(Date.now()));
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 30000);
    window.addEventListener("pageshow", refresh);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  const upcoming = useMemo(
    () =>
      now === null ? shows : shows.filter((show) => isBookable(show, now)),
    [now, shows],
  );

  const dates = useMemo(() => {
    const unique = new Map<
      string,
      { iso: string; label: string; timeZone: string }
    >();
    for (const show of upcoming) {
      if (!unique.has(show.dateISO)) {
        unique.set(show.dateISO, {
          iso: show.dateISO,
          label: formatDate(show.dateISO, show.timeZone),
          timeZone: show.timeZone,
        });
      }
    }
    return [...unique.values()].sort((a, b) => a.iso.localeCompare(b.iso));
  }, [upcoming]);

  const date =
    selectedDate && dates.some((item) => item.iso === selectedDate)
      ? selectedDate
      : (dates[0]?.iso ?? "");

  const dateShows = useMemo(
    () => upcoming.filter((show) => show.dateISO === date),
    [date, upcoming],
  );

  const venues = useMemo(
    () => [...new Set(dateShows.map((show) => show.venue))],
    [dateShows],
  );

  const venue =
    selectedVenue && venues.includes(selectedVenue)
      ? selectedVenue
      : (venues[0] ?? "");

  const scopedShows = useMemo(
    () => dateShows.filter((show) => show.venue === venue),
    [dateShows, venue],
  );

  const films = useMemo(() => {
    const seen = new Set<string>();
    return scopedShows
      .filter((show) => {
        if (seen.has(show.id)) return false;
        seen.add(show.id);
        return true;
      })
      .sort(
        (a, b) =>
          Number(b.id === "interstellar") - Number(a.id === "interstellar"),
      )
      .slice(0, 4);
  }, [scopedShows]);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openPicker = useCallback((show: Show) => setPickerShow(show), []);
  const closePicker = useCallback(() => setPickerShow(null), []);
  const resetFilters = useCallback(() => {
    setSelectedDate(null);
    setSelectedVenue(null);
  }, []);

  const selected =
    scopedShows.find((item) => item.id === pickerShow?.id) ?? null;
  const suspended = searchOpen || !!selected;

  if (upcoming.length === 0) {
    return (
      <div className="disc-root min-h-dvh bg-base text-ink">
        <DiscoveryHeader onOpenSearch={openSearch} searchDisabled />
        <main className="disc-container flex min-h-[70svh] items-center justify-center pt-24 pb-16">
          <div className="disc-empty max-w-[460px] text-center">
            <p className="disc-eyebrow">Now showing</p>
            <h1 className="mt-3 text-[clamp(26px,4vw,36px)] font-medium leading-tight tracking-[-0.02em] text-ink">
              No screenings scheduled right now
            </h1>
            <p className="mt-3 text-[15px] leading-6 text-muted">
              New showtimes will appear here as soon as they are added. Check
              back soon.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="disc-root min-h-dvh bg-base text-ink">
      <DiscoveryHeader onOpenSearch={openSearch} />

      <main>
        {films.length > 0 && (
          <FeaturedHero
            films={films}
            suspended={suspended}
            onBook={openPicker}
          />
        )}

        <MovieShelf
          shows={scopedShows}
          dates={dates}
          selectedDate={date}
          onDateChange={setSelectedDate}
          venues={venues}
          selectedVenue={venue}
          onVenueChange={setSelectedVenue}
          onQuickBook={openPicker}
          onResetFilters={resetFilters}
        />
      </main>

      <footer className="disc-footer">
        <div className="disc-container flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-muted">
            CineBook · {venue || "Cinema"} ·{" "}
            {formatDate(date, "Asia/Kathmandu")}
          </p>
          <p className="text-[12px] text-muted/80">
            Demo screenings · Prices in NPR
          </p>
        </div>
      </footer>

      <SearchDialog
        open={searchOpen}
        onClose={closeSearch}
        shows={scopedShows}
      />
      <ShowtimePicker show={selected} onClose={closePicker} />
    </div>
  );
}
