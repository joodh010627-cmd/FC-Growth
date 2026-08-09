import { useState } from 'react';
import { FAQ } from '@/data/site';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { Plus } from '@/components/graphics/Icons';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-paper py-20 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              처음이라
              <br />
              궁금하신 것들
            </>
          }
          description="더 궁금한 점은 예약·문의를 남겨주시면 담당 코치가 직접 답변드립니다."
        />

        <ul>
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={item.q} delay={i * 60} className="border-t border-ink-line last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start gap-4 py-6 text-left"
                >
                  <span
                    className={cn(
                      'flex-1 text-[15.5px] font-semibold leading-snug transition-colors duration-300 md:text-[18px]',
                      isOpen ? 'text-green' : 'text-ink group-hover:text-green',
                    )}
                  >
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      'mt-0.5 shrink-0 transition-transform duration-500 ease-smooth',
                      isOpen ? 'rotate-45 text-green' : 'text-ink-muted group-hover:text-green',
                    )}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>

                <div
                  className={cn(
                    'grid transition-all duration-500 ease-smooth',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-7 pr-10 text-[14px] leading-[1.85] text-ink-soft md:text-[15px]">
                      {item.a}
                    </p>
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
