import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type BadgeTone = 'teal' | 'amber' | 'rose' | 'slate' | 'violet' | 'blue';

const toneClasses: Record<BadgeTone, string> = {
  teal: 'bg-teal-50 text-teal-700 ring-teal-600/20',
  amber: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  rose: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  slate: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  violet: 'bg-violet-50 text-violet-700 ring-violet-600/20',
  blue: 'bg-blue-50 text-blue-700 ring-blue-600/20',
};

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = 'slate', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
