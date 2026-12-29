import Link from "next/link";
import { MoviePosterCard } from "./_components/movie-poster-card";

const movies = [
  {
    title: "The Batman",
    posterSrc: "/posters/the-batman.jpg",
    meta: "Action · 2022",
  },
  {
    title: "Interstellar",
    posterSrc: "/posters/interstellar.jpg",
    meta: "Sci-Fi · 2014",
  },
  {
    title: "Paddington 2",
    posterSrc: "/posters/paddington-2.jpg",
    meta: "Comedy · 2017",
  },
  {
    title: "Ramayana: Part 1",
    posterSrc: "/posters/ramayana-part-1.jpg",
    meta: "Adventure · 2026",
  },
];

export default function Home() {
  return (
    <main className="flex-1 px-4 py-10 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="text-sm font-medium tracking-[0.24em] text-ink">
            CINEBOOK
          </Link>
          <Link
            href="/login"
            className="text-sm font-medium text-accent-highlight underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </header>

        <div className="space-y-1">
          <h1 className="text-[26px] font-light leading-[35px] text-ink">Now showing</h1>
          <p className="text-sm text-muted">Pick a film and book your seats.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {movies.map((movie, index) => (
            <MoviePosterCard
              key={movie.title}
              href="/"
              title={movie.title}
              posterSrc={movie.posterSrc}
              meta={movie.meta}
              priority={index < 2}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
