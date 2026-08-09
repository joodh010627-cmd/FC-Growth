const PHRASE = ['GROWTH THROUGH FOOTBALL', 'FUN FIRST', 'FAIR PLAY', 'TEAMWORK', 'SINCE 2014'];

/** Endless ticker band — the seam between the hero and the editorial sections. */
export function Marquee() {
  const strip = [...PHRASE, ...PHRASE, ...PHRASE, ...PHRASE];

  return (
    <div className="overflow-hidden border-y border-ink-line bg-paper-warm py-4 md:py-5">
      <div className="flex w-max animate-marquee items-center gap-8 md:gap-12">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 md:gap-12" aria-hidden={copy === 1}>
            {strip.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-8 md:gap-12">
                <span className="whitespace-nowrap text-[12px] font-semibold tracking-label text-green md:text-[13px]">
                  {word}
                </span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
