import Image from "next/image";
import { featuredFilms, initialFilmId } from "./film-data";

export function CinematicBackground({ activeId }: { activeId: string }) {
  return (
    <div aria-hidden className="cbk-backdrop pointer-events-none select-none">
      {featuredFilms.map((film) => (
        <div key={film.id} data-active={film.id === activeId} className="cbk-backdrop-layer">
          <Image
            src={film.posterSrc}
            alt=""
            fill
            priority={film.id === initialFilmId}
            sizes="100vw"
            className="cbk-backdrop-img"
            style={{ objectPosition: film.focus }}
          />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{ backgroundColor: film.tint, opacity: 0.55 }}
          />
        </div>
      ))}
      <div className="cbk-glow">
        {featuredFilms.map((film) => (
          <div
            key={film.id}
            data-active={film.id === activeId}
            className="cbk-glow-layer"
            style={{
              background: `radial-gradient(closest-side, ${film.tint}8f 0%, ${film.tint}3d 42%, transparent 72%)`,
            }}
          />
        ))}
      </div>
      <div className="cbk-overlay" />
      <div className="cbk-vignette" />
      <div className="cbk-grain" />
    </div>
  );
}
