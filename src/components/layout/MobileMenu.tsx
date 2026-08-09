import { useEffect, useState } from 'react';
import { NAV, SITE } from '@/data/site';
import { useLockBody } from '@/hooks/useLockBody';
import { cn } from '@/lib/cn';
import { Crest } from '@/components/graphics/Crest';
import { ArrowRight, Close, Phone, Plus } from '@/components/graphics/Icons';

type Props = {
  open: boolean;
  onClose: () => void;
};

/** Matches the open/close animation duration below. */
const ANIM_MS = 700;

export function MobileMenu({ open, onClose }: Props) {
  useLockBody(open);

  const [parked, setParked] = useState(!open);

  useEffect(() => {
    if (open) {
      setParked(false);
      return;
    }
    const timer = setTimeout(() => setParked(true), ANIM_MS);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <div
      className={cn(
        'fixed inset-0 z-[60] lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none',
        /* Taken out of painting entirely once the close animation has finished,
           so the panel can't flash through while a mobile browser is mid-relayout
           on its collapsing URL bar. */
        parked && 'invisible',
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          'grain absolute inset-0 bg-green-deep transition-all duration-700 ease-smooth',
          open ? 'opacity-100' : 'opacity-0',
        )}
        style={{ clipPath: open ? 'circle(150% at 90% 5%)' : 'circle(0% at 90% 5%)' }}
      />

      <div className="relative flex h-full flex-col">
        <div className="shell flex h-[66px] shrink-0 items-center justify-between">
          <span className="flex items-center gap-2.5 text-white">
            <Crest className="h-7 w-7" />
            <span className="text-[15px] font-bold tracking-[0.14em]">FC GROWTH</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="메뉴 닫기"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white"
          >
            <Close />
          </button>
        </div>

        <nav className="shell flex flex-1 flex-col justify-center gap-1 pb-8">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'group flex items-center justify-between border-b border-white/10 py-3.5 transition-all duration-700 ease-smooth',
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              )}
              style={{ transitionDelay: open ? `${140 + i * 60}ms` : '0ms' }}
            >
              <span className="text-[22px] font-semibold tracking-tightest text-white">
                {item.label}
              </span>
              <ArrowRight className="h-5 w-5 text-white/40 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          ))}
        </nav>

        <div
          className={cn(
            'shell shrink-0 space-y-3 pb-[max(24px,env(safe-area-inset-bottom))] transition-all duration-700 ease-smooth',
            open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          )}
          style={{ transitionDelay: open ? '520ms' : '0ms' }}
        >
          {/* Partner slot — inert in this proposal mock-up. */}
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-2xl border border-gold/40 bg-gold/10 px-5 py-3.5 text-left"
          >
            <span className="text-[15px] font-semibold text-white">
              Archive<span className="text-gold">+</span>
            </span>
            <Plus className="h-5 w-5 text-gold" />
          </button>

          <div className="flex gap-3">
            <a href={SITE.phoneHref} className="btn-light flex-1">
              <Phone className="h-4 w-4" /> 전화 상담
            </a>
            <a href="#contact" onClick={onClose} className="btn-outline-light flex-1">
              예약 문의
            </a>
          </div>
          <p className="pt-1 text-center text-[12px] text-white/45">{SITE.address}</p>
        </div>
      </div>
    </div>
  );
}
