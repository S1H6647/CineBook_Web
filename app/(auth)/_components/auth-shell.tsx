import { MoviePosterCard } from "../../_components/movie-poster-card";
import { AuthBrand } from "./auth-brand";

const posters = [
  {
    title: "The Batman",
    posterSrc: "/posters/the-batman.jpg",
    meta: "Action · 2022",
    href: "/book/the-batman",
    wrapper: "-translate-x-28 -rotate-6",
  },
  {
    title: "Interstellar",
    posterSrc: "/posters/interstellar.jpg",
    meta: "Sci-Fi · 2014",
    href: "/book/interstellar",
    wrapper: "z-10 scale-110",
  },
  {
    title: "Paddington 2",
    posterSrc: "/posters/paddington-2.jpg",
    meta: "Comedy · 2017",
    href: "/book/paddington-2",
    wrapper: "translate-x-28 rotate-6",
  },
];

export function AuthShell({
  children,
  showPosters = false,
}: {
  children: React.ReactNode;
  showPosters?: boolean;
}) {
  return (
    <div className="relative grid min-h-screen flex-1 overflow-hidden bg-base font-sans text-ink lg:grid-cols-[1.1fr_1fr]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 size-[560px] rounded-full bg-indigo/50 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-32 size-[420px] rounded-full bg-accent/5 blur-[120px]"
      />

      <aside className="relative hidden flex-col justify-between overflow-hidden p-12 lg:flex">
        <AuthBrand />

        {showPosters && (
          <div className="flex h-96 items-center justify-center">
            {posters.map((poster) => (
              <div key={poster.title} className={`absolute w-48 ${poster.wrapper}`}>
                <MoviePosterCard
                  href={poster.href}
                  title={poster.title}
                  posterSrc={poster.posterSrc}
                  meta={poster.meta}
                  highlightBorder={false}
                />
              </div>
            ))}
          </div>
        )}

        <div className="relative max-w-md space-y-3">
          <p className="text-[10.5px] font-medium uppercase leading-[14px] tracking-[0.16em] text-muted">
            Now showing
          </p>
          <h2 className="text-4xl font-light leading-[1.15] text-balance text-ink">
            Pick your film. Pick your seat. Skip the queue.
          </h2>
        </div>
      </aside>

      <main className="relative flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm space-y-8">
          <AuthBrand className="lg:hidden" />
          {children}
        </div>
      </main>
    </div>
  );
}
