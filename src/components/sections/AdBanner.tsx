import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { BallMark } from '@/components/graphics/BallMark';
import { ArrowRight } from '@/components/graphics/Icons';

/** Sponsor slot. Kept visually distinct from centre content and always labelled AD. */
const SPONSOR_URL = '#ad';

function AdChip({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold tracking-label',
        tone === 'light'
          ? 'border-white/25 text-white/60'
          : 'border-ink-line text-ink-muted',
      )}
    >
      AD
    </span>
  );
}

export function AdFeature() {
  return (
    <section aria-label="광고" className="bg-paper-warm pb-20 md:pb-32">
      <div className="shell">
        <Reveal>
          <a
            href={SPONSOR_URL}
            className="group relative block overflow-hidden rounded-3xl bg-ink"
          >
            {/* stage lighting */}
            <div
              className="absolute inset-0 transition-transform duration-1000 ease-smooth group-hover:scale-105"
              style={{
                background:
                  'radial-gradient(85% 110% at 78% 30%, #2C322D 0%, #171B18 45%, #0B0E0C 100%)',
              }}
            />
            <div className="pointer-events-none absolute -right-10 top-0 h-full w-2/3 bg-gradient-to-l from-gold/12 to-transparent" />

            <div className="relative flex flex-col gap-6 p-7 sm:p-10 md:flex-row md:items-center md:gap-10 md:p-14">
              <div className="order-2 flex-1 md:order-1">
                <div className="flex items-center gap-3">
                  <AdChip />
                  <span className="text-[10px] tracking-label text-gold">GROWTH PARTNERS</span>
                </div>

                <h2 className="mt-5 text-[26px] font-semibold leading-[1.25] tracking-tightest text-white sm:text-[32px] md:text-[42px]">
                  신입학 기념
                  <br />
                  <span className="text-gold">축구 용품 특별 할인</span>
                </h2>

                <p className="mt-4 max-w-md text-[14px] leading-[1.8] text-white/60 md:text-[15px]">
                  축구화 · 유니폼 · 보호대까지. FC GROWTH 신입 원생에게만 제공되는
                  파트너 스토어 단독 혜택을 확인해 보세요.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-gold px-4 py-2 text-[13px] font-bold text-ink">
                    최대 30% OFF
                  </span>
                  <span className="text-[12px] text-white/45">신규 등록 4주 이내 · 1회 한정</span>
                </div>

                <span className="mt-8 inline-flex items-center gap-2 border-b border-white/30 pb-1.5 text-[13px] font-semibold text-white transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
                  혜택 자세히 보기
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>

              <div className="order-1 flex flex-1 items-center justify-center md:order-2">
                <BallMark className="w-[62%] max-w-[300px] drop-shadow-2xl transition-transform duration-1000 ease-smooth group-hover:-translate-y-2 group-hover:rotate-12" />
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function AdInline() {
  return (
    <section aria-label="광고" className="bg-paper pt-16 md:pt-24">
      <div className="shell">
        <Reveal>
          <a
            href={SPONSOR_URL}
            className="group flex items-center gap-4 rounded-2xl border border-ink-line bg-white px-4 py-4 transition-colors duration-300 hover:border-green/30 md:gap-6 md:px-7 md:py-6"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ink md:h-16 md:w-16">
              <BallMark className="h-10 w-10 md:h-12 md:w-12" />
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2">
                <AdChip tone="dark" />
                <span className="truncate text-[11px] tracking-wide text-ink-muted">
                  GROWTH PARTNERS STORE
                </span>
              </span>
              <span className="mt-1.5 block truncate text-[14px] font-semibold text-ink md:text-[16px]">
                신입학 기념 축구 용품 최대 30% 할인
              </span>
              <span className="mt-0.5 hidden text-[13px] text-ink-soft sm:block">
                축구화부터 유니폼까지, 신규 원생 단독 혜택
              </span>
            </span>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-line text-ink-soft transition-all duration-300 group-hover:border-green group-hover:bg-green group-hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
