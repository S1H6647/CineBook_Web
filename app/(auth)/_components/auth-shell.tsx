import { MoviePosterCard } from "../../_components/movie-poster-card";
import { AuthBrand } from "./auth-brand";

const posters = [
  {
    title: "Turning Red",
    posterSrc: "/posters/turning-red.png",
    meta: "Animation · 2022",
    wrapper: "-translate-x-24 -rotate-6",
  },
  {
    title: "The Batman",
    posterSrc: "/posters/the-batman.png",
    meta: "Action · 2022",
    wrapper: "z-10 scale-110",
  },
  {
    title: "Uncharted",
    posterSrc: "/posters/uncharted.png",
    meta: "Adventure · 2022",
    wrapper: "translate-x-24 rotate-6",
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
          <div className="flex h-80 items-center justify-center">
            {posters.map((poster) => (
              <div
                key={poster.title}
                className={`absolute w-40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:-translate-y-2 ${poster.wrapper}`}
              >
                <MoviePosterCard
                  href="/"
                  title={poster.title}
                  posterSrc={poster.posterSrc}
                  meta={poster.meta}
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
