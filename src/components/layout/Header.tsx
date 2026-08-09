import { useScrollY } from '@/hooks/useScrollY';
import { NAV, SITE } from '@/data/site';
import { cn } from '@/lib/cn';
import { Crest } from '@/components/graphics/Crest';
import { Phone, Plus } from '@/components/graphics/Icons';

type Props = {
  onOpenMenu: () => void;
  onOpenArchive: () => void;
  menuOpen: boolean;
};

export function Header({ onOpenMenu, onOpenArchive, menuOpen }: Props) {
  const y = useScrollY();
  /* Below the fold the bar goes solid; over the hero it stays glass-on-green. */
  const solid = y > 40;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth',
        solid
          ? 'border-b border-ink-line/70 bg-paper/85 backdrop-blur-xl'
          : 'border-b border-white/10 bg-transparent',
      )}
    >
      <div className="shell flex h-[66px] items-center justify-between md:h-[80px]">
        <a
          href="#top"
          className={cn(
            'flex items-center gap-2.5 transition-colors duration-500',
            solid ? 'text-green' : 'text-white',
          )}
          aria-label="FC GROWTH 홈"
        >
          <Crest className="h-7 w-7 md:h-8 md:w-8" />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-[0.14em] md:text-[17px]">FC GROWTH</span>
            <span
              className={cn(
                'mt-[5px] text-[9px] tracking-[0.18em] transition-colors duration-500',
                solid ? 'text-ink-muted' : 'text-white/55',
              )}
            >
              FOOTBALL CENTER
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'group relative text-[14px] font-medium transition-colors duration-300',
                solid ? 'text-ink-soft hover:text-green' : 'text-white/80 hover:text-white',
              )}
            >
              {item.label}
              <span
                className={cn(
                  'absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-smooth group-hover:scale-x-100',
                  solid ? 'bg-green' : 'bg-white',
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <ArchiveButton onClick={onOpenArchive} solid={solid} />

          <a
            href={SITE.phoneHref}
            className={cn(
              'hidden h-10 items-center gap-2 rounded-full px-5 text-[13px] font-semibold transition-colors duration-300 md:inline-flex',
              solid ? 'bg-green text-white hover:bg-green-dark' : 'bg-white text-green hover:bg-paper-warm',
            )}
          >
            <Phone className="h-3.5 w-3.5" />
            상담 전화
          </a>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden',
              solid ? 'border-ink-line text-ink' : 'border-white/30 text-white',
            )}
          >
            <span className="flex h-3 w-4 flex-col justify-between">
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-3/4 bg-current" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

function ArchiveButton({ onClick, solid }: { onClick: () => void; solid: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group relative inline-flex h-10 items-center gap-1.5 overflow-hidden rounded-full border px-4 text-[12.5px] font-semibold tracking-wide transition-colors duration-300 md:px-5 md:text-[13px]',
        solid
          ? 'border-green/25 text-green hover:border-green'
          : 'border-white/35 text-white hover:border-white',
      )}
    >
      <span
        className={cn(
          'absolute inset-0 -translate-x-full transition-transform duration-500 ease-smooth group-hover:translate-x-0',
          solid ? 'bg-green/10' : 'bg-white/15',
        )}
      />
      <span className="relative">Archive</span>
      <Plus className="relative h-3.5 w-3.5 transition-transform duration-500 ease-smooth group-hover:rotate-90" />
    </button>
  );
}
