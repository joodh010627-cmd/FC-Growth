import { Reveal } from '@/components/ui/Reveal';
import { PitchLines } from '@/components/graphics/PitchLines';
import { ArrowRight, Plus } from '@/components/graphics/Icons';

type Props = { onOpen: () => void };

const STEPS = [
  { no: '01', label: '수업 기록', body: '코치가 출결과 관찰 내용을 그날 바로 입력' },
  { no: '02', label: '데이터 누적', body: '항목별 성장 포인트가 아이별 타임라인으로' },
  { no: '03', label: '리포트 공유', body: '월 1회 학부모님께 성장 리포트 자동 발송' },
];

/** In-page exposure for the partner service that this homepage was built in exchange for. */
export function ArchiveSection({ onOpen }: Props) {
  return (
    <section className="grain relative overflow-hidden bg-green-deep py-20 md:py-32">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(100% 80% at 15% 0%, #00794A 0%, #00301C 62%)' }}
      />
      <PitchLines
        className="absolute -right-32 top-1/2 h-[560px] w-[720px] -translate-y-1/2 text-white"
        opacity={0.07}
      />

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                <span className="text-label uppercase text-gold">Partner Service</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-6 text-[46px] font-semibold leading-none tracking-tightest text-white md:text-[76px]">
                Archive<span className="text-gold">+</span>
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-white/70 md:text-[17px]">
                오늘 아이가 무엇을 배웠는지, 지난달과 무엇이 달라졌는지.
                FC GROWTH의 모든 수업은 기록으로 남아 학부모님께 전달됩니다.
                감이 아니라 데이터로 아이의 성장을 확인하세요.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <button type="button" onClick={onOpen} className="btn-light group mt-9">
                <span className="flex items-center">
                  Archive
                  <Plus className="h-4 w-4 transition-transform duration-500 ease-smooth group-hover:rotate-90" />
                </span>
                자세히 보기
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>

          <ol className="space-y-0">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.no} delay={i * 100}>
                <button
                  type="button"
                  onClick={onOpen}
                  className="group flex w-full items-center gap-5 border-t border-white/12 py-6 text-left last:border-b md:gap-7 md:py-8"
                >
                  <span className="text-[11px] font-semibold tracking-wide text-gold">{s.no}</span>
                  <span className="flex-1">
                    <span className="block text-[17px] font-semibold text-white md:text-[19px]">
                      {s.label}
                    </span>
                    <span className="mt-1.5 block text-[13px] leading-relaxed text-white/55">
                      {s.body}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-white/35 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold" />
                </button>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
