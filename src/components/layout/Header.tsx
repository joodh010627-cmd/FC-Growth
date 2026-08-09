import { useScrollY } from '@/hooks/useScrollY';
import { useActiveSection } from '@/hooks/useActiveSection';
import { NAV, QUICK_NAV, SITE } from '@/data/site';
import { cn } from '@/lib/cn';
import { Crest } from '@/components/graphics/Crest';
import { Phone, Plus } from '@/components/graphics/Icons';

type Props = {
  onOpenMenu: () => void;
  menuOpen: boolean;
};

const QUICK_IDS = QUICK_NAV.map((q) => q.id);

export function Header({ onOpenMenu, menuOpen }: Props) {
  const y = useScrollY();
  /* Below the fold the bar goes solid; over the hero it stays glass-on-green. */
  const solid = y > 40;
  const active = useActiveSection(QUICK_IDS);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-smooth',
        solid ? 'bg-paper/90 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div
        className={cn(
          'shell flex h-14 items-center justify-between gap-3 md:h-16 lg:h-20',
          solid ? 'border-b border-ink-line/50 lg:border-b-0' : 'border-b border-white/10 lg:border-b-0',
        )}
      >
        {/* min-w-0 + truncate: the wordmark yields before it can collide with the buttons. */}
        <a
          href="#top"
          className={cn(
            'flex min-w-0 shrink items-center gap-2 transition-colors duration-500',
            solid ? 'text-green' : 'text-white',
          )}
          aria-label="FC GROWTH 홈"
        >
          <Crest className="h-6 w-6 shrink-0 md:h-7 md:w-7" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-[14px] font-bold tracking-[0.12em] md:text-[16px]">
              FC GROWTH
            </span>
            <span
              className={cn(
                'mt-[5px] hidden truncate text-[9px] tracking-[0.18em] transition-colors duration-500 sm:block',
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
                'group relative whitespace-nowrap text-[14px] font-medium transition-colors duration-300',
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

        <div className="flex shrink-0 items-center gap-1.5 md:gap-3">
          <ArchiveButton solid={solid} />

          <a
            href={SITE.phoneHref}
            className={cn(
              'hidden h-10 items-center gap-2 whitespace-nowrap rounded-full px-5 text-[13px] font-semibold transition-colors duration-300 md:inline-flex',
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
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 md:h-10 md:w-10 lg:hidden',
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

      {/* Jump bar: the page is long, so the four sections parents actually want
          stay one tap away without opening the drawer. */}
      <nav
        aria-label="바로가기"
        className={cn(
          'transition-colors duration-500 lg:hidden',
          solid ? 'border-b border-ink-line/60 bg-paper/90' : 'border-b border-white/10',
        )}
      >
        <div className="shell flex h-11 items-stretch gap-1">
          {QUICK_NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative flex flex-1 items-center justify-center whitespace-nowrap px-1 text-[12.5px] font-semibold transition-colors duration-300',
                  solid
                    ? isActive
                      ? 'text-green'
                      : 'text-ink-soft'
                    : isActive
                      ? 'text-white'
                      : 'text-white/60',
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute inset-x-2 bottom-0 h-[2px] origin-center rounded-full transition-transform duration-500 ease-smooth',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                    solid ? 'bg-green' : 'bg-gold',
                  )}
                />
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

/**
 * Contractual placement for the partner service. This is a proposal mock-up,
 * so the button is intentionally inert — no panel, no destination.
 */
function ArchiveButton({ solid }: { solid: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        'group relative inline-flex h-9 shrink-0 items-center gap-1 overflow-hidden rounded-full border px-3 text-[12px] font-semibold tracking-wide transition-colors duration-300 md:h-10 md:px-5 md:text-[13px]',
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
