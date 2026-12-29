import type { Show } from "../../shows";

export type FilmLook = { tint: string; focus: string };

// Curated ambient tints and backdrop focal points per film.
export const filmLooks: Record<string, FilmLook> = {
  "the-batman": { tint: "#8f2f2f", focus: "50% 24%" },
  interstellar: { tint: "#5089b8", focus: "50% 38%" },
  "paddington-2": { tint: "#b57c34", focus: "50% 28%" },
  ramayana: { tint: "#b05932", focus: "50% 30%" },
};

const fallbackLook: FilmLook = { tint: "#4b6b8a", focus: "50% 30%" };

export function lookFor(id: string): FilmLook {
  return filmLooks[id] ?? fallbackLook;
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function formatDate(dateISO: string, timeZone: string, withWeekday = true): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: withWeekday ? "short" : undefined,
    day: "numeric",
    month: "short",
    timeZone,
  }).format(new Date(`${dateISO}T12:00:00Z`));
}

export function formatPrice(price: number): string {
  return `NPR ${price}`;
}

export function isBookable(show: Show, now: number): boolean {
  // Honor the existing demo flow: no separate booking cutoff exists yet.
  return Date.parse(show.startsAt) > now;
}
