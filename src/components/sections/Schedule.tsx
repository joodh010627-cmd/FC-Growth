import { useState } from 'react';
import { DAYS, SCHEDULE, SITE } from '@/data/site';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { ArrowRight, Clock, Pin } from '@/components/graphics/Icons';

/** Sunday-indexed weekday names matching the SCHEDULE keys. */
const KOREAN_DAYS = ['일', '월', '화', '수', '목', '금', '토'];

export function Schedule() {
  const [day, setDay] = useState(() => {
    const today = KOREAN_DAYS[new Date().getDay()];
    return DAYS.includes(today) ? today : DAYS[0];
  });

  const rows = SCHEDULE[day] ?? [];

  return (
    <section id="schedule" className="section-anchor bg-paper-warm py-20 md:py-32">
      <div className="shell">
        <div className="md:flex md:items-end md:justify-between md:gap-10">
          <SectionHead
            eyebrow="Weekly schedule"
            title={
              <>
                이번 주
                <br />
                수업 스케줄
              </>
            }
          />
          <Reveal delay={120}>
            <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed text-ink-soft md:mt-0 md:text-right">
              정기 시간표는 학기 단위로 운영되며, 공휴일·리그 일정에 따라 변동될 수 있습니다.{' '}
              <br className="hidden md:block" />
              <span className="text-ink-muted">{SITE.hours}</span>
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-10 md:mt-14">
          <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 md:mx-0 md:gap-2 md:px-0">
            {DAYS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDay(d)}
                aria-pressed={day === d}
                className={cn(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold transition-all duration-300 ease-smooth md:h-12 md:w-12',
                  day === d
                    ? 'bg-green text-white shadow-lg shadow-green/20'
                    : 'border border-ink-line bg-white text-ink-soft hover:border-green hover:text-green',
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-8">
          {/* keyed so the list re-animates whenever the day changes */}
          <ul key={day} className="border-t border-ink-line">
            {rows.map((r, i) => (
              <li
                key={`${r.time}-${r.program}`}
                className="animate-sheet-in border-b border-ink-line"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="group flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-8 md:py-7">
                  <span className="flex items-center gap-2 text-[13px] font-semibold tabular-nums tracking-wide text-green md:w-44 md:shrink-0 md:text-[15px]">
                    <Clock className="h-4 w-4 text-gold md:hidden" />
                    {r.time}
                  </span>

                  <span className="flex-1">
                    <span className="block text-[17px] font-semibold tracking-tightest text-ink md:text-[21px]">
                      {r.program}
                    </span>
                    <span className="mt-1 block text-[12.5px] text-ink-muted">대상 · {r.target}</span>
                  </span>

                  <span className="flex items-center gap-1.5 text-[12.5px] text-ink-soft md:w-28 md:justify-end">
                    <Pin className="h-3.5 w-3.5 text-ink-muted" />
                    {r.place}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <a
            href="#contact"
            className="group mt-9 inline-flex items-center gap-2 text-[14px] font-semibold text-green"
          >
            원하는 시간대가 없으신가요? 상담으로 조율해 드립니다
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
