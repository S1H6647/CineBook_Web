"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Show } from "../../shows";
import { ClockIcon, CloseIcon, SearchIcon } from "./icons";
import { formatDate, formatTime } from "./schedule";

type Props = {
  open: boolean;
  onClose: () => void;
  shows: Show[];
};

export function SearchDialog({ open, onClose, shows }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return shows.filter((show) => show.title.toLowerCase().includes(needle));
  }, [query, shows]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      const frame = requestAnimationFrame(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      });
      return () => cancelAnimationFrame(frame);
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function close() {
    setQuery("");
    onClose();
  }

  function moveFocus(direction: 1 | -1) {
    const items = dialogRef.current?.querySelectorAll<HTMLAnchorElement>(
      "[data-search-result]",
    );
    if (!items?.length) return;
    const current = Array.from(items).indexOf(
      document.activeElement as HTMLAnchorElement,
    );
    const next =
      current < 0 ? 0 : (current + direction + items.length) % items.length;
    items[next].focus();
  }

  return (
    <dialog
      ref={dialogRef}
      className="disc-dialog disc-search"
      aria-labelledby="disc-search-title"
      onClose={close}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dialogRef.current?.close();
          return;
        }
        if (event.key === "Enter" && event.target === inputRef.current) {
          dialogRef.current
            ?.querySelector<HTMLAnchorElement>("[data-search-result]")
            ?.click();
        }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          moveFocus(event.key === "ArrowDown" ? 1 : -1);
        }
      }}
    >
      <div
        className="disc-search-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
          <h2
            id="disc-search-title"
            className="text-[18px] font-medium text-ink"
          >
            Search films
          </h2>
          <button
            type="button"
            className="disc-icon-button -mr-2"
            aria-label="Close search"
            onClick={() => dialogRef.current?.close()}
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="px-5 pt-4 sm:px-6">
          <label htmlFor="disc-search-input" className="sr-only">
            Search by film title
          </label>
          <div className="disc-search-field">
            <SearchIcon className="size-[18px] shrink-0 text-muted" />
            <input
              ref={inputRef}
              id="disc-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title…"
              autoComplete="off"
              spellCheck={false}
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-muted/70"
            />
          </div>
        </div>

        <div className="disc-search-results px-2 py-3 sm:px-3">
          {results.length > 0 ? (
            <ul className="space-y-1">
              {results.map((show) => (
                <li key={show.id}>
                  <Link
                    href={`/book/${show.id}`}
                    data-search-result
                    onClick={close}
                    className="disc-search-result"
                    aria-label={`${show.title}, next show ${formatDate(show.dateISO, show.timeZone)} at ${formatTime(show.time)}, ${show.venue}`}
                  >
                    <Image
                      src={show.posterSrc}
                      alt=""
                      width={40}
                      height={60}
                      sizes="40px"
                      className="h-[60px] w-10 shrink-0 rounded-md object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium text-ink">
                        {show.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[13px] text-muted">
                        {show.meta}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 text-right text-[12px] leading-4 text-accent-highlight">
                      <ClockIcon className="size-3.5" />
                      <span>
                        {formatDate(show.dateISO, show.timeZone, false)}
                        <br />
                        {formatTime(show.time)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-[15px] font-medium text-ink">No films found</p>
              <p className="mt-1 text-sm text-muted">
                Nothing matches “{query.trim()}”. Try another title.
              </p>
            </div>
          )}
        </div>

        <p className="border-t border-white/[0.07] px-5 py-3 text-[12px] text-muted sm:px-6">
          Use ↑ ↓ to move through results, Enter to open and Esc to close.
        </p>
      </div>
    </dialog>
  );
}
