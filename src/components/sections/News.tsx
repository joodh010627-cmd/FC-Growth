import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { NEWS, type NewsCard } from '@/data/site';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { SlideShell } from '@/components/ui/SlideShell';
import { AdNewsCard } from '@/components/sections/AdBanner';
import { ArrowLeft, ArrowRight } from '@/components/graphics/Icons';

type Slide = { kind: 'news'; card: NewsCard } | { kind: 'ad' };

/** The sponsor card rides along as the second slide, so it surfaces mid-swipe. */
const SLIDES: Slide[] = [
  { kind: 'news', card: NEWS[0] },
  { kind: 'ad' },
  ...NEWS.slice(1).map((card): Slide => ({ kind: 'news', card })),
];

const GAP = 16;

export function News() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  /* Derive the active slide from scroll position, so touch swipes, trackpads
     and the arrow buttons all stay in sync with the dots. */
  const sync = useCallback(() => {
    const track = trackRef.current;
    const slide = track?.firstElementChild as HTMLElement | undefined;
    if (!track || !slide) return;
    const step = slide.offsetWidth + GAP;
    setIndex(Math.min(SLIDES.length - 1, Math.max(0, Math.round(track.scrollLeft / step))));
  }, []);

  useEffect(sync, [sync]);

  const go = (delta: number) => {
    const track = trackRef.current;
    const slide = track?.firstElementChild as HTMLElement | undefined;
    if (!track || !slide) return;
    const next = Math.min(SLIDES.length - 1, Math.max(0, index + delta));
    track.scrollTo({ left: next * (slide.offsetWidth + GAP), behavior: 'smooth' });
  };

  return (
    <section id="news" className="section-anchor overflow-hidden bg-paper-warm py-20 md:py-32">
      <div className="shell">
        <div className="md:flex md:items-end md:justify-between md:gap-10">
          <SectionHead
            eyebrow="News"
            title="센터 소식"
            description="모집 일정부터 리그 결과까지, 센터에서 일어나는 일을 카드로 넘겨보세요."
          />

          <Reveal delay={100}>
            <div className="mt-6 hidden items-center gap-2 md:flex">
              <ArrowButton
                label="이전 소식"
                onClick={() => go(-1)}
                disabled={index === 0}
                icon={<ArrowLeft className="h-4 w-4" />}
              />
              <ArrowButton
                label="다음 소식"
                onClick={() => go(1)}
                disabled={index === SLIDES.length - 1}
                icon={<ArrowRight className="h-4 w-4" />}
              />
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-10 md:mt-14">
        <div
          ref={trackRef}
          onScroll={sync}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:px-10 lg:px-14"
        >
          {SLIDES.map((slide, i) =>
            slide.kind === 'ad' ? (
              <AdNewsCard key="ad" counter={`${i + 1} / ${SLIDES.length}`} />
            ) : (
              <NewsSlide
                key={slide.card.id}
                card={slide.card}
                counter={`${i + 1} / ${SLIDES.length}`}
              />
            ),
          )}
          <span className="w-1 shrink-0 md:w-6" aria-hidden="true" />
        </div>
      </Reveal>

      <div className="shell mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all duration-500 ease-smooth',
                i === index ? 'w-5 bg-green' : 'w-1.5 bg-ink-line',
              )}
            />
          ))}
        </div>
        <p className="text-[11px] tracking-wide text-ink-muted md:hidden">← 옆으로 밀어서 더 보기</p>
      </div>
    </section>
  );
}

function NewsSlide({ card, counter }: { card: NewsCard; counter: string }) {
  return (
    <SlideShell className={cn('bg-gradient-to-br', card.tone)}>
      <div className="grain absolute inset-0" />

      <div className="relative flex items-center gap-2.5">
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
          {card.tag}
        </span>
        <time className="text-[12px] font-medium tabular-nums tracking-wide text-white/55">
          {card.date}
        </time>
      </div>

      <div className="relative mt-auto pt-16">
        <h3 className="whitespace-pre-line text-[24px] font-semibold leading-[1.25] tracking-tightest text-white md:text-[28px]">
          {card.title}
        </h3>
        <p className="mt-4 text-[13.5px] leading-[1.8] text-white/65">{card.body}</p>
      </div>

      <span className="relative mt-7 self-end rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium tabular-nums text-white/60">
        {counter}
      </span>
    </SlideShell>
  );
}

function ArrowButton({
  label,
  onClick,
  disabled,
  icon,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  icon: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300',
        disabled
          ? 'border-ink-line text-ink-line'
          : 'border-ink-line text-ink-soft hover:border-green hover:bg-green hover:text-white',
      )}
    >
      {icon}
    </button>
  );
}
