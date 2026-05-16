import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900',
        'focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none',
        'disabled:bg-slate-50 disabled:text-slate-500',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
