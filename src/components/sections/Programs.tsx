import { useState } from 'react';
import { PROGRAMS } from '@/data/site';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { ArrowRight, Clock, Plus } from '@/components/graphics/Icons';

export function Programs() {
  const [openId, setOpenId] = useState<string>(PROGRAMS[0].id);

  return (
    <section id="programs" className="section-anchor bg-paper-warm py-20 md:py-32">
      <div className="shell">
        <SectionHead
          eyebrow="Programs"
          title={
            <>
              연령과 목표에 맞춘
              <br />
              네 개의 클래스
            </>
          }
          description="같은 나이라도 출발점은 다릅니다. 첫 상담에서 아이의 수준과 성향을 확인한 뒤 가장 알맞은 클래스를 제안해 드립니다."
        />

        <ul className="mt-12 md:mt-16">
          {PROGRAMS.map((p, i) => {
            const open = openId === p.id;
            return (
              <Reveal as="li" key={p.id} delay={i * 70} className="border-t border-ink-line last:border-b">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? '' : p.id)}
                  aria-expanded={open}
                  className="group flex w-full items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                >
                  <span className="w-9 shrink-0 text-[11px] font-semibold tracking-wide text-gold md:w-12">
                    {p.code}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'block text-[20px] font-semibold tracking-tightest transition-colors duration-300 md:text-[30px]',
                        open ? 'text-green' : 'text-ink group-hover:text-green',
                      )}
                    >
                      {p.name}
                    </span>
                    <span className="mt-1.5 block text-[12.5px] text-ink-muted md:text-[13.5px]">
                      {p.target}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-smooth md:h-11 md:w-11',
                      open
                        ? 'rotate-45 border-green bg-green text-white'
                        : 'border-ink-line text-ink-soft group-hover:border-green group-hover:text-green',
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={cn(
                    'grid transition-all duration-700 ease-smooth',
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="pb-9 md:grid md:grid-cols-[auto_1fr] md:gap-8 md:pb-12 md:pl-20">
                      <div className="md:hidden" />
                      <div className="md:col-start-2">
                        <p className="max-w-2xl text-[14.5px] leading-[1.85] text-ink-soft md:text-[16px]">
                          {p.summary}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {p.focus.map((f) => (
                            <span
                              key={f}
                              className="rounded-full border border-green/20 bg-green/5 px-3.5 py-1.5 text-[12px] font-medium text-green"
                            >
                              {f}
                            </span>
                          ))}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink-line pt-5 text-[13px] text-ink-soft">
                          <span className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gold" />
                            {p.duration}
                          </span>
                          <span className="flex items-center gap-2">
                            <span className="h-1 w-1 rounded-full bg-gold" />
                            {p.size}
                          </span>
                          <a
                            href="#contact"
                            className="group/link ml-auto flex items-center gap-2 font-semibold text-green"
                          >
                            이 클래스 상담하기
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
