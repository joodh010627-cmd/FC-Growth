import { NEWS } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { ArrowRight } from '@/components/graphics/Icons';

export function News() {
  return (
    <section id="news" className="scroll-mt-20 bg-paper-warm py-20 md:py-32">
      <div className="shell">
        <div className="md:flex md:items-end md:justify-between">
          <SectionHead eyebrow="News" title="센터 소식" />
          <Reveal delay={100}>
            <a
              href="#contact"
              className="group mt-6 hidden items-center gap-2 text-[13.5px] font-semibold text-green md:inline-flex"
            >
              전체 소식 문의
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <ul className="mt-10 border-t border-ink-line md:mt-14">
          {NEWS.map((n, i) => (
            <Reveal as="li" key={n.title} delay={i * 70} className="border-b border-ink-line">
              <article className="group flex flex-col gap-3 py-6 md:flex-row md:items-baseline md:gap-10 md:py-8">
                <div className="flex shrink-0 items-center gap-3 md:w-44 md:flex-col md:items-start md:gap-2">
                  <time className="text-[12.5px] font-medium tabular-nums tracking-wide text-ink-muted">
                    {n.date}
                  </time>
                  <span className="rounded-full border border-green/20 px-2.5 py-0.5 text-[11px] font-semibold text-green">
                    {n.tag}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[17px] font-semibold leading-snug tracking-tightest text-ink transition-colors duration-300 group-hover:text-green md:text-[22px]">
                    {n.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.8] text-ink-soft md:text-[14.5px]">
                    {n.body}
                  </p>
                </div>

                <ArrowRight className="hidden h-4 w-4 shrink-0 text-ink-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-green md:block" />
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
