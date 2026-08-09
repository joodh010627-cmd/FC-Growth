import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * One card in the 센터 소식 swiper. Lives on its own so the editorial card and
 * the sponsor card share exact dimensions without importing each other.
 */
export function SlideShell({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <article
      className={cn(
        'group relative flex w-[80vw] max-w-[420px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl p-7 md:w-[46vw] md:p-9 lg:w-[30vw]',
        className,
      )}
    >
      {children}
    </article>
  );
}
