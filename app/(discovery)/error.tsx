"use client";

export default function DiscoveryError({ reset }: { reset: () => void }) {
  return (
    <div className="disc-root flex min-h-dvh items-center justify-center bg-base px-6 text-ink">
      <div className="disc-empty max-w-[460px] text-center">
        <p className="disc-eyebrow">Now showing</p>
        <h1 className="mt-3 text-[clamp(26px,4vw,36px)] font-medium leading-tight tracking-[-0.02em]">
          We couldn&apos;t load the showtimes
        </h1>
        <p className="mt-3 text-[15px] leading-6 text-muted">
          Something went wrong while loading the movie schedule. Your bookings are safe.
        </p>
        <button type="button" className="disc-secondary-button mt-6" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </div>
  );
}
