import { SITE } from '@/data/site';
import { useScrollY } from '@/hooks/useScrollY';
import { ArrowDown, ArrowRight } from '@/components/graphics/Icons';

const FACTS = [
  { k: '운영', v: '연중무휴 실내 구장' },
  { k: '대상', v: '초등 1학년 – 중등' },
  { k: '클래스', v: '평균 12명 소수정예' },
];

export function Hero() {
  const y = useScrollY();
  /* Content drifts up slower than the page — cheap depth, no library. */
  const shift = Math.min(y, 620);

  return (
    <section id="top" className="grain relative min-h-[100svh] overflow-hidden bg-green-deep">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 0%, #00794A 0%, #006039 38%, #00301C 100%)',
        }}
      />

      {/* soft light blooms */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 animate-float-slow rounded-full bg-green-soft/20 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 animate-float-slow rounded-full bg-gold/10 blur-3xl"
        style={{ animationDelay: '2.5s' }}
      />

      <div
        className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-[124px] md:justify-center md:pb-28 md:pt-32"
        style={{ transform: `translate3d(0, ${shift * -0.16}px, 0)` }}
      >
        <div className="shell">
          <div
            className="flex items-center gap-3 opacity-0"
            style={{ animation: 'sheet-in 700ms cubic-bezier(0.22,1,0.36,1) 120ms both' }}
          >
            <span className="h-px w-8 bg-gold" />
            <span className="text-label uppercase text-gold">Youth Football Academy</span>
          </div>

          <h1
            className="h-display mt-6 text-white opacity-0"
            style={{ animation: 'sheet-in 900ms cubic-bezier(0.22,1,0.36,1) 220ms both' }}
          >
            축구로 배우는
            <br />
            성장,<span className="ml-3 text-gold">Growth</span>
          </h1>

          <p
            className="mt-7 max-w-xl text-[15px] leading-[1.85] text-white/70 opacity-0 md:mt-8 md:text-[17px]"
            style={{ animation: 'sheet-in 900ms cubic-bezier(0.22,1,0.36,1) 380ms both' }}
          >
            이기는 법보다 즐기는 법을 먼저 배웁니다.{' '}
            <br className="hidden sm:block" />
            페어플레이와 협동심을 함께 기르는 유소년 축구교실, FC GROWTH.
          </p>

          <div
            className="mt-9 flex flex-wrap gap-3 opacity-0 md:mt-11"
            style={{ animation: 'sheet-in 900ms cubic-bezier(0.22,1,0.36,1) 500ms both' }}
          >
            <a href="#about" className="btn-light group">
              센터 소개 보기
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-outline-light">
              무료 체험 예약
            </a>
          </div>
        </div>

        <div
          className="shell mt-12 opacity-0 md:mt-20"
          style={{ animation: 'sheet-in 900ms cubic-bezier(0.22,1,0.36,1) 640ms both' }}
        >
          <div className="rule bg-white/15" />
          <dl className="grid grid-cols-2 gap-y-5 pt-5 md:grid-cols-4 md:gap-8">
            {FACTS.map((f) => (
              <div key={f.k}>
                <dt className="text-[10px] tracking-label text-white/40">{f.k}</dt>
                <dd className="mt-2 text-[13.5px] font-medium text-white/85">{f.v}</dd>
              </div>
            ))}
            <div className="hidden items-end justify-end md:flex">
              <span className="flex items-center gap-2 text-[11px] tracking-wide text-white/40">
                SCROLL
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </span>
            </div>
          </dl>
        </div>

        <p className="shell mt-6 text-[11px] text-white/35 md:hidden">{SITE.addressShort}</p>
      </div>
    </section>
  );
}
