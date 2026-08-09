import { SITE } from '@/data/site';
import { useScrollY } from '@/hooks/useScrollY';
import { cn } from '@/lib/cn';
import { ArrowRight, Phone, Plus } from '@/components/graphics/Icons';

type Props = { onOpenArchive: () => void };

/**
 * Naver Place traffic lands on mobile and wants to call, not read.
 * The bar stays out of the hero and slides in once the visitor scrolls.
 */
export function MobileCTABar({ onOpenArchive }: Props) {
  const y = useScrollY();
  const visible = y > 520;

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 transition-transform duration-500 ease-smooth lg:hidden',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <div className="border-t border-ink-line/80 bg-paper/92 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink-line text-green"
            aria-label="전화 상담"
          >
            <Phone className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={onOpenArchive}
            className="flex h-12 shrink-0 items-center gap-1 rounded-full border border-gold/50 px-4 text-[12.5px] font-semibold text-green"
          >
            Archive
            <Plus className="h-3.5 w-3.5 text-gold" />
          </button>

          <a
            href="#contact"
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-green text-[14px] font-semibold text-white"
          >
            무료 체험 예약
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
