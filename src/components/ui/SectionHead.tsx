import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
};

export function SectionHead({ eyebrow, title, description, tone = 'light', className }: Props) {
  const dark = tone === 'dark';

  return (
    <div className={cn('max-w-2xl', className)}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className={cn('h-px w-8', dark ? 'bg-gold' : 'bg-green')} />
          <span className={cn('text-label uppercase', dark ? 'text-gold' : 'text-green')}>
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className={cn('h-section mt-5', dark ? 'text-white' : 'text-ink')}>{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={140}>
          <p className={cn('body-lg mt-6', dark && 'text-white/70')}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
