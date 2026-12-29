import { movies } from "../../../shows";

export type FeaturedFilm = {
  id: string;
  title: string;
  meta: string;
  posterSrc: string;
  /** Curated ambient light colour, used for the glow + backdrop tint. */
  tint: string;
  /** object-position for the cover-cropped backdrop. */
  focus: string;
};

// No landscape stills ship with the project, so the backdrop falls back to a
// blurred, tinted enlargement of the portrait artwork (see brief §3 fallbacks).
const look: Record<string, { tint: string; focus: string }> = {
  "the-batman": { tint: "#8f2f2f", focus: "50% 24%" },
  interstellar: { tint: "#5089b8", focus: "50% 38%" },
  "paddington-2": { tint: "#b57c34", focus: "50% 28%" },
  ramayana: { tint: "#b05932", focus: "50% 30%" },
};

export const featuredFilms: FeaturedFilm[] = movies
  .filter((movie) => movie.id in look)
  .map((movie) => ({
    id: movie.id,
    title: movie.title,
    meta: movie.meta,
    posterSrc: movie.posterSrc,
    ...look[movie.id],
  }));

export const initialFilmId = "interstellar";
