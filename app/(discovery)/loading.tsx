export default function DiscoveryLoading() {
  return (
    <div className="disc-root min-h-dvh bg-base" aria-busy="true" aria-label="Loading movies">
      <div className="disc-header" data-scrolled="false">
        <div className="disc-container flex h-full items-center justify-between">
          <div className="disc-skeleton h-7 w-[132px] rounded-md" />
          <div className="flex items-center gap-2">
            <div className="disc-skeleton size-11 rounded-full" />
            <div className="disc-skeleton h-11 w-[68px] rounded-full" />
          </div>
        </div>
      </div>
      <main>
        <section className="disc-hero">
          <div className="disc-hero-backdrop" aria-hidden>
            <div className="disc-skeleton absolute inset-0 rounded-none opacity-40" />
            <div className="disc-hero-shade" />
          </div>
          <div className="disc-container disc-hero-inner">
            <div className="disc-hero-grid">
              <div className="disc-hero-copy">
                <div className="disc-skeleton h-3 w-20 rounded-full" />
                <div className="disc-skeleton mt-4 h-[clamp(40px,5.5vw,88px)] w-[min(100%,520px)] rounded-xl" />
                <div className="disc-skeleton mt-4 h-4 w-56 rounded-full" />
                <div className="disc-skeleton mt-7 h-[52px] w-44 rounded-xl" />
                <div className="disc-skeleton mt-5 h-11 w-64 rounded-full" />
              </div>
            </div>
          </div>
        </section>
        <section className="disc-section">
          <div className="disc-container">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="disc-skeleton h-8 w-44 rounded-lg" />
                <div className="disc-skeleton mt-2 h-4 w-56 rounded-full" />
              </div>
              <div className="disc-skeleton h-9 w-36 rounded-full" />
            </div>
            <div className="disc-grid mt-7">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index}>
                  <div className="disc-skeleton aspect-[2/3] w-full rounded-[14px]" />
                  <div className="disc-skeleton mt-3 h-5 w-3/4 rounded-full" />
                  <div className="disc-skeleton mt-2 h-4 w-1/2 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
