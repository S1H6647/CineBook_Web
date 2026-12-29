"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, type CSSProperties } from "react";
import type { Show } from "../../shows";
import { ClockIcon } from "./icons";
import { formatDate, formatPrice, formatTime, lookFor } from "./schedule";

type Props = {
  show: Show;
  onQuickBook: (show: Show) => void;
};

export const MovieCard = memo(function MovieCard({ show, onQuickBook }: Props) {
  const look = lookFor(show.id);
  const shortDate = formatDate(show.dateISO, show.timeZone, false);
  const time = formatTime(show.time);
  const href = `/book/${show.id}`;
  const timeLabel = `${show.title}, ${formatDate(show.dateISO, show.timeZone)} at ${time}, ${show.hall}, ${show.venue}`;

  return (
    <article
      className="disc-card group min-w-0"
      style={{ "--tint": look.tint } as CSSProperties}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => onQuickBook(show)}
          className="disc-card-poster relative block w-full aspect-[2/3] overflow-hidden rounded-[14px] bg-elevated focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={`View ${show.title} and choose seats`}
        >
          <Image
            src={show.posterSrc}
            alt={`${show.title} poster`}
            fill
            sizes="(min-width: 1536px) 285px, (min-width: 1280px) 23vw, (min-width: 768px) 22vw, 46vw"
            className="disc-card-img object-cover"
            style={{ objectPosition: look.focus }}
          />
        </button>

        <Link
          href={href}
          className="disc-card-time"
          aria-label={`Book ${timeLabel}`}
        >
          <ClockIcon className="size-3.5" />
          <span>
            {shortDate} · {time}
          </span>
        </Link>

        <div className="disc-card-overlay">
          <p className="text-[12px] leading-4 text-[#D3D8E4]">
            {show.hall} · {formatPrice(show.price)}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              className="disc-quick-button"
              onClick={() => onQuickBook(show)}
            >
              Quick book
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3 min-w-0 px-0.5">
        <h3 className="truncate text-[17px] font-medium leading-6 tracking-[-0.01em] text-ink">
          <button
            type="button"
            onClick={() => onQuickBook(show)}
            className="rounded-sm transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
          >
            {show.title}
          </button>
        </h3>
        <p className="mt-0.5 truncate text-[13px] leading-5 text-muted">
          {show.meta}
        </p>
      </div>
    </article>
  );
});
