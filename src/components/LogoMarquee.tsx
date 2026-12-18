const BRANDS = [
  'Vortex',
  'Nimbus',
  'Prysma',
  'Cirrus',
  'Kynder',
  'Halcyn',
] as const;

export function LogoMarquee() {
  return (
    <div className="relative z-10 w-full px-6 pb-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 sm:flex-row sm:gap-12">
        <p className="shrink-0 text-center text-sm leading-5 text-foreground/50 sm:text-left">
          Relied on by brands
          <br />
          across the globe
        </p>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="animate-marquee items-center gap-16 pr-16">
            {[...BRANDS, ...BRANDS].map((brand, index) => (
              <div
                key={`${brand}-${index}`}
                className="flex shrink-0 items-center gap-2.5"
              >
                <span className="liquid-glass flex h-6 w-6 items-center justify-center rounded-lg text-xs font-semibold text-foreground">
                  {brand[0]}
                </span>
                <span className="text-base font-semibold text-foreground">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
