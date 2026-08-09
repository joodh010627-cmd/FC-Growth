import { COACHES } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { PitchLines } from '@/components/graphics/PitchLines';

export function Coaches() {
  return (
    <section id="coaches" className="scroll-mt-20 bg-paper py-20 md:py-32">
      <div className="shell">
        <SectionHead
          eyebrow="Coaching staff"
          title={
            <>
              아이를 바꾸는 건
              <br />
              결국 사람입니다
            </>
          }
          description="모든 코치는 유소년 지도 자격과 현장 경력을 갖추고 있으며, 정기 내부 교육과 아동 안전 교육을 이수합니다."
        />

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink-line bg-ink-line sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {COACHES.map((c, i) => (
            <Reveal key={c.name} delay={i * 80} className="bg-paper">
              <article className="group relative h-full overflow-hidden p-7 transition-colors duration-500 hover:bg-green md:p-8">
                <PitchLines
                  className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-64 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  opacity={0.12}
                />
                <div className="relative">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-green/25 text-[13px] font-bold tracking-wide text-green transition-colors duration-500 group-hover:border-gold group-hover:text-gold">
                    {c.initials}
                  </span>

                  <h3 className="mt-6 text-[21px] font-semibold tracking-tightest text-ink transition-colors duration-500 group-hover:text-white">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] font-medium text-green transition-colors duration-500 group-hover:text-gold">
                    {c.role}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-ink-line pt-5 transition-colors duration-500 group-hover:border-white/15">
                    {c.career.map((line) => (
                      <li
                        key={line}
                        className="flex gap-2.5 text-[13px] leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-white/65"
                      >
                        <span className="mt-[9px] h-px w-2.5 shrink-0 bg-current opacity-50" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
