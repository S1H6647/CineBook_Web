"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Show } from "../../shows";
import { ArrowRightIcon, CloseIcon, ClockIcon, PinIcon } from "./icons";
import { formatDate, formatPrice, formatTime } from "./schedule";

type Props = {
  show: Show | null;
  onClose: () => void;
};

export function ShowtimePicker({ show, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = show !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="disc-dialog disc-picker"
      aria-labelledby="disc-picker-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      {show && (
        <div className="disc-picker-panel" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-start gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
            <Image
              src={show.posterSrc}
              alt=""
              width={64}
              height={96}
              sizes="64px"
              className="h-24 w-16 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="disc-eyebrow">Quick booking</p>
              <h2
                id="disc-picker-title"
                className="mt-1.5 text-[22px] font-medium leading-tight tracking-[-0.02em] text-ink"
              >
                {show.title}
              </h2>
              <p className="mt-1 text-sm text-muted">{show.meta}</p>
            </div>
            <button
              type="button"
              className="disc-icon-button -mr-2 -mt-1 shrink-0"
              aria-label="Close showtime picker"
              onClick={() => dialogRef.current?.close()}
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <div className="px-5 pt-6 pb-5 sm:px-6 sm:pb-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <PinIcon className="size-4 text-accent" />
                {show.venue}
              </span>
              <span aria-hidden>·</span>
              <span>{formatDate(show.dateISO, show.timeZone)}</span>
            </div>

            <div className="mt-4 rounded-xl bg-elevated/70 p-2">
              <p className="px-2 pt-1.5 pb-2 text-[12px] font-medium uppercase tracking-[0.12em] text-muted">
                {show.venue}
              </p>
              <Link
                href={`/book/${show.id}`}
                onClick={onClose}
                className="disc-showtime-row"
                aria-label={`${show.title}, ${formatDate(show.dateISO, show.timeZone)} at ${formatTime(show.time)}, ${show.hall}, ${formatPrice(show.price)}. Choose seats.`}
              >
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <ClockIcon className="size-5 shrink-0 text-accent" />
                  <span className="min-w-0">
                    <span className="block text-[16px] font-medium text-ink">
                      {formatTime(show.time)}
                    </span>
                    <span className="block text-[13px] text-muted">
                      {show.hall} · {formatPrice(show.price)}
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent">
                  Choose seats
                  <ArrowRightIcon className="size-4" />
                </span>
              </Link>
            </div>

            <p className="mt-4 text-[13px] leading-5 text-muted">
              You&apos;ll pick your seat on the next screen. Availability is confirmed there.
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
