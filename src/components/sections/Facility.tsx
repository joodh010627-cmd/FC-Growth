import { FACILITIES } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { ArrowRight } from '@/components/graphics/Icons';

export function Facility() {
  return (
    <section id="facility" className="section-anchor bg-paper py-20 md:py-32">
      <div className="shell">
        <div className="md:flex md:items-end md:justify-between md:gap-10">
          <SectionHead
            eyebrow="Facility"
            title={
              <>
                날씨와 상관없이,
                <br />
                매주 같은 컨디션으로
              </>
            }
            description="아이가 오래 머무는 공간이기에 구장만큼 부대시설에도 기준을 두었습니다."
          />
          <Reveal delay={100}>
            <a
              href="#contact"
              className="group mt-6 hidden items-center gap-2 whitespace-nowrap text-[13.5px] font-semibold text-green md:inline-flex"
            >
              시설 견학 문의
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <ul className="mt-10 border-t border-ink-line md:mt-14">
          {FACILITIES.map((f, i) => (
            <Reveal as="li" key={f.no} delay={i * 70} className="border-b border-ink-line">
              <article className="group flex flex-col gap-3 py-6 md:flex-row md:items-baseline md:gap-10 md:py-8">
                <div className="flex shrink-0 items-center gap-3 md:w-44 md:flex-col md:items-start md:gap-2">
                  <span className="text-[12.5px] font-semibold tabular-nums tracking-wide text-gold">
                    {f.no}
                  </span>
                  <span className="rounded-full border border-green/20 px-2.5 py-0.5 text-[11px] font-semibold text-green">
                    {f.meta}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[17px] font-semibold leading-snug tracking-tightest text-ink transition-colors duration-300 group-hover:text-green md:text-[22px]">
                    {f.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.8] text-ink-soft md:text-[14.5px]">
                    {f.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
