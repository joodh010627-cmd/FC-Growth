import { useEffect } from 'react';
import { SITE } from '@/data/site';
import { useLockBody } from '@/hooks/useLockBody';
import { cn } from '@/lib/cn';
import { PitchLines } from '@/components/graphics/PitchLines';
import { ArrowRight, Close, Spark } from '@/components/graphics/Icons';

type Props = { open: boolean; onClose: () => void };

const FEATURES = [
  {
    no: '01',
    title: '출결 · 컨디션 기록',
    body: '매 수업 코치가 남긴 출결과 그날의 컨디션이 타임라인으로 쌓입니다.',
  },
  {
    no: '02',
    title: '성장 포인트 태깅',
    body: '드리블, 판단, 태도 등 항목별 관찰 기록을 태그로 남겨 변화 추이를 봅니다.',
  },
  {
    no: '03',
    title: '월간 성장 리포트',
    body: '한 달의 기록이 자동으로 리포트가 되어 학부모님께 전달됩니다.',
  },
  {
    no: '04',
    title: '포트폴리오 아카이브',
    body: '진학·선발 상황에서 바로 제출할 수 있는 아이의 축구 이력이 완성됩니다.',
  },
];

export function ArchivePanel({ open, onClose }: Props) {
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div className={cn('fixed inset-0 z-[70]', !open && 'pointer-events-none')} aria-hidden={!open}>
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Archive+ 닫기"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-ink/45 backdrop-blur-sm transition-opacity duration-500',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Archive+ 성장 아카이브 소개"
        className={cn(
          'grain absolute bottom-0 right-0 flex max-h-[92vh] w-full flex-col overflow-hidden',
          'rounded-t-[28px] bg-green-deep transition-transform duration-700 ease-smooth',
          'md:top-0 md:max-h-none md:w-[min(520px,100%)] md:rounded-none',
          open ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full',
        )}
      >
        <PitchLines
          className="pointer-events-none absolute -right-20 top-24 h-[420px] w-[520px] text-white"
          opacity={0.06}
        />

        <div className="relative flex shrink-0 items-start justify-between px-6 pb-2 pt-6 md:px-9 md:pt-9">
          <div>
            <span className="text-[10px] tracking-label text-gold">PARTNER SERVICE</span>
            <p className="mt-3 text-[30px] font-semibold leading-none tracking-tightest text-white md:text-[38px]">
              Archive<span className="text-gold">+</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            <Close />
          </button>
        </div>

        <div className="relative flex-1 overflow-y-auto px-6 pb-6 md:px-9">
          <p className="mt-4 text-[15px] leading-[1.8] text-white/70">
            FC GROWTH의 모든 수업은 기록으로 남습니다. Archive<span className="text-gold">+</span>는
            아이의 훈련 기록과 성장 데이터를 한곳에 모아, 학부모님이 언제든 열어볼 수 있게 만드는
            축구교실 전용 기록 서비스입니다.
          </p>

          <div className="mt-8 rounded-2xl border border-white/12 bg-white/5 p-5">
            <div className="flex items-center gap-2 text-gold">
              <Spark className="h-4 w-4" />
              <span className="text-[10px] tracking-label">SAMPLE REPORT</span>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { label: '볼 컨트롤', value: 82 },
                { label: '경기 판단', value: 68 },
                { label: '팀워크 · 태도', value: 94 },
              ].map((row, i) => (
                <div key={row.label}>
                  <div className="flex items-baseline justify-between text-[12px]">
                    <span className="text-white/75">{row.label}</span>
                    <span className="font-semibold text-white">{row.value}</span>
                  </div>
                  <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-white/12">
                    <div
                      className="h-full rounded-full bg-gold transition-[width] duration-1000 ease-smooth"
                      style={{
                        width: open ? `${row.value}%` : '0%',
                        transitionDelay: `${300 + i * 120}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-8 space-y-0">
            {FEATURES.map((f) => (
              <li key={f.no} className="border-t border-white/10 py-5">
                <div className="flex gap-4">
                  <span className="mt-0.5 shrink-0 text-[11px] font-semibold tracking-wide text-gold">
                    {f.no}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-white">{f.title}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/60">{f.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[12px] leading-relaxed text-white/40">
            Archive<span className="text-gold">+</span>는 FC GROWTH 운영 파트너가 제공하는 서비스이며,
            재원생 학부모님께 무상 제공됩니다.
          </p>
        </div>

        <div className="relative shrink-0 border-t border-white/10 bg-green-deep/90 px-6 py-5 pb-[max(20px,env(safe-area-inset-bottom))] backdrop-blur md:px-9">
          <a
            href={SITE.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between rounded-full bg-gold px-6 py-4 text-[14px] font-semibold text-green-deep transition-colors hover:bg-gold-soft"
          >
            Archive+ 둘러보기
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </aside>
    </div>
  );
}
