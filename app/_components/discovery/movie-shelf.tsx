"use client";

import Link from "next/link";
import type { Show } from "../../shows";
import { CalendarIcon, ClockIcon, PinIcon } from "./icons";
import { MovieCard } from "./movie-card";
import { formatDate, formatTime } from "./schedule";

type Props = {
  shows: Show[];
  dates: { iso: string; label: string; timeZone: string }[];
  selectedDate: string;
  onDateChange: (iso: string) => void;
  venues: string[];
  selectedVenue: string;
  onVenueChange: (venue: string) => void;
  onQuickBook: (show: Show) => void;
  onResetFilters: () => void;
};

export function MovieShelf({
  shows,
  dates,
  selectedDate,
  onDateChange,
  venues,
  selectedVenue,
  onVenueChange,
  onQuickBook,
  onResetFilters,
}: Props) {
  const upcoming = [...shows].sort(
    (a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt),
  );

  return (
    <section
      id="now-showing"
      aria-labelledby="now-showing-title"
      className="disc-section scroll-mt-24"
    >
      <div className="disc-container">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h2
              id="now-showing-title"
              className="text-[clamp(24px,2.4vw,32px)] font-medium leading-tight tracking-[-0.025em] text-ink"
            >
              Now showing
            </h2>
            <p className="mt-1.5 text-[14px] text-muted">
              Demo screenings · Select a time to choose seats.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {dates.length > 1 ? (
              <div className="disc-date-group" role="group" aria-label="Show date">
                {dates.map((date) => (
                  <button
                    key={date.iso}
                    type="button"
                    className="disc-date-pill"
                    aria-pressed={date.iso === selectedDate}
                    onClick={() => onDateChange(date.iso)}
                  >
                    <CalendarIcon className="size-4" />
                    {date.label}
                  </button>
                ))}
              </div>
            ) : (
              <span className="disc-context-pill">
                <CalendarIcon className="size-4 text-accent" />
                {dates[0]?.label}
              </span>
            )}

            {venues.length > 1 ? (
              <label className="disc-context-pill relative">
                <span className="sr-only">Cinema</span>
                <PinIcon className="size-4 text-accent" />
                <select
                  value={selectedVenue}
                  onChange={(event) => onVenueChange(event.target.value)}
                  className="bg-transparent text-[13px] text-ink outline-none"
                >
                  {venues.map((venue) => (
                    <option key={venue} value={venue} className="bg-surface">
                      {venue}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <span className="disc-context-pill">
                <PinIcon className="size-4 text-accent" />
                {selectedVenue}
              </span>
            )}
          </div>
        </div>

        {shows.length > 0 ? (
          <div className="disc-shelf-layout mt-5">
            <div className="disc-grid">
              {shows.map((show) => (
                <MovieCard key={show.id} show={show} onQuickBook={onQuickBook} />
              ))}
            </div>

            {upcoming.length > 0 && (
              <aside className="disc-next-list" aria-label="Next screenings">
                <h3 className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
                  Next screenings
                </h3>
                <ul className="mt-3 divide-y divide-white/[0.07]">
                  {upcoming.map((show) => (
                    <li key={show.id}>
                      <Link
                        href={`/book/${show.id}`}
                        className="disc-next-row"
                        aria-label={`${show.title}, ${formatDate(show.dateISO, show.timeZone, false)} at ${formatTime(show.time)}, ${show.hall}. Choose seats.`}
                      >
                        <span className="inline-flex w-[74px] shrink-0 items-center gap-1.5 text-[13px] font-medium text-accent-highlight">
                          <ClockIcon className="size-3.5" />
                          {formatTime(show.time).replace(" ", "\u00a0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] font-medium text-ink">
                            {show.title}
                          </span>
                          <span className="block truncate text-[12px] text-muted">
                            {show.hall}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        ) : (
          <div className="disc-empty mt-8">
            <p className="text-[17px] font-medium text-ink">
              No screenings match these filters
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Try another date or clear the filters to see every showing.
            </p>
            <button type="button" className="disc-secondary-button mt-5" onClick={onResetFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
