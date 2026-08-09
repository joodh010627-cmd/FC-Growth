import { PRINCIPLES, STATS } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { CountUp } from '@/components/ui/CountUp';
import { SectionHead } from '@/components/ui/SectionHead';
import { Crest } from '@/components/graphics/Crest';

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-paper py-20 md:py-32">
      <div className="shell">
        <SectionHead
          eyebrow="About the centre"
          title={
            <>
              잘하는 아이가 아니라,
              <br />
              계속 하고 싶은 아이로.
            </>
          }
          description="FC GROWTH는 승부보다 과정을 먼저 가르칩니다. 아이가 축구를 오래 사랑할 수 있도록, 첫 발을 떼는 순간부터 선수를 꿈꾸는 순간까지 단계별로 함께합니다."
        />

        <div className="mt-14 grid gap-x-10 gap-y-14 md:mt-20 lg:grid-cols-[1.05fr_1fr]">
          {/* Statement plate */}
          <Reveal>
            <div className="grain relative overflow-hidden rounded-3xl bg-green px-7 py-12 md:px-12 md:py-16">
              <Crest className="absolute -right-6 -top-6 h-40 w-40 text-white/8" />
              <p className="text-[10px] tracking-label text-gold">OUR PROMISE</p>
              <p className="mt-6 text-[22px] font-semibold leading-[1.5] tracking-[-0.02em] text-white md:text-[28px]">
                “공을 잘 차는 법보다
                <br />
                <span className="font-display font-normal italic text-gold">넘어져도 다시 뛰는 법</span>
                을
                <br />
                먼저 가르칩니다.”
              </p>
              <p className="mt-8 text-[13px] text-white/55">헤드코치 김성진 · FC GROWTH 센터장</p>
            </div>
          </Reveal>

          {/* Principles */}
          <ul className="flex flex-col">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.no} delay={i * 90} className="border-t border-ink-line py-7 first:border-t-0 first:pt-0 md:py-9">
                <div className="flex gap-5 md:gap-7">
                  <span className="mt-1 shrink-0 text-[11px] font-semibold tracking-wide text-gold">
                    {p.no}
                  </span>
                  <div>
                    <h3 className="h-card">{p.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-[1.8] text-ink-soft">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Numbers */}
        <div className="mt-16 border-t border-ink-line pt-10 md:mt-24 md:pt-14">
          <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-8">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <dt className="text-[12px] text-ink-muted">{s.label}</dt>
                <dd className="mt-2 text-[34px] font-semibold leading-none tracking-tightest text-green md:text-[46px]">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
