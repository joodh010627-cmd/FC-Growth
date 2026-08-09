import { NAV, SITE } from '@/data/site';
import { useLockBody } from '@/hooks/useLockBody';
import { cn } from '@/lib/cn';
import { Crest } from '@/components/graphics/Crest';
import { PitchLines } from '@/components/graphics/PitchLines';
import { ArrowRight, Close, Phone, Plus } from '@/components/graphics/Icons';

type Props = {
  open: boolean;
  onClose: () => void;
  onOpenArchive: () => void;
};

export function MobileMenu({ open, onClose, onOpenArchive }: Props) {
  useLockBody(open);

  return (
    <div
      className={cn(
        'fixed inset-0 z-[60] lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          'grain absolute inset-0 bg-green-deep transition-all duration-700 ease-smooth',
          open ? 'opacity-100' : 'opacity-0',
        )}
        style={{ clipPath: open ? 'circle(150% at 90% 5%)' : 'circle(0% at 90% 5%)' }}
      >
        <PitchLines className="absolute inset-x-0 bottom-0 h-1/2 w-full text-white" opacity={0.07} />
      </div>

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
                'group flex items-center justify-between border-b border-white/10 py-4 transition-all duration-700 ease-smooth',
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
              )}
              style={{ transitionDelay: open ? `${140 + i * 60}ms` : '0ms' }}
            >
              <span className="text-[26px] font-semibold tracking-tightest text-white">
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
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenArchive();
            }}
            className="flex w-full items-center justify-between rounded-2xl border border-gold/40 bg-gold/10 px-5 py-4 text-left"
          >
            <span>
              <span className="block text-[10px] tracking-label text-gold">PARTNER SERVICE</span>
              <span className="mt-1 block text-[15px] font-semibold text-white">
                Archive<span className="text-gold">+</span> 성장 아카이브
              </span>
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
