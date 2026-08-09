import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { PitchLines } from '@/components/graphics/PitchLines';

const CARDS = [
  {
    no: '01',
    title: '실내 전용 풋볼 파크',
    body: '비와 미세먼지 걱정 없는 전천후 인조잔디 구장. FIFA 퀄리티 인증 잔디와 충격 흡수 패드를 적용했습니다.',
    tone: 'from-green-mid to-green-deep',
  },
  {
    no: '02',
    title: '라커룸 · 샤워 시설',
    body: '수업 후 바로 씻고 갈아입을 수 있는 개별 라커와 온수 샤워실을 운영합니다.',
    tone: 'from-green to-green-dark',
  },
  {
    no: '03',
    title: '학부모 라운지',
    body: '구장이 한눈에 보이는 2층 라운지. 수업을 지켜보며 기다리실 수 있습니다.',
    tone: 'from-ink to-green-deep',
  },
  {
    no: '04',
    title: '안전 · 응급 대응',
    body: '전 코치 응급처치 교육 이수, 자동심장충격기(AED)와 상해보험이 상시 준비되어 있습니다.',
    tone: 'from-green-dark to-ink',
  },
];

export function Facility() {
  return (
    <section className="bg-paper py-20 md:py-32">
      <div className="shell">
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
      </div>

      <Reveal className="mt-12 md:mt-16">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:gap-6 md:px-10 lg:px-14">
          {CARDS.map((c) => (
            <article
              key={c.no}
              className={`group relative w-[78vw] max-w-[380px] shrink-0 snap-start overflow-hidden rounded-3xl bg-gradient-to-br ${c.tone} p-7 md:w-[38vw] md:p-9 lg:w-[26vw]`}
            >
              <div className="grain absolute inset-0" />
              <PitchLines
                className="absolute -bottom-16 -right-16 h-72 w-80 text-white transition-transform duration-1000 ease-smooth group-hover:scale-110"
                opacity={0.13}
              />
              <div className="relative flex h-full min-h-[300px] flex-col md:min-h-[340px]">
                <span className="text-[11px] font-semibold tracking-wide text-gold">{c.no}</span>
                <h3 className="mt-auto text-[22px] font-semibold leading-snug tracking-tightest text-white md:text-[26px]">
                  {c.title}
                </h3>
                <p className="mt-4 text-[13.5px] leading-[1.8] text-white/65">{c.body}</p>
              </div>
            </article>
          ))}
          <span className="w-1 shrink-0 md:w-6" aria-hidden="true" />
        </div>
      </Reveal>

      <div className="shell mt-6">
        <p className="text-[11px] tracking-wide text-ink-muted">← 옆으로 밀어서 더 보기</p>
      </div>
    </section>
  );
}
