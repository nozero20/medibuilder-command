import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/** 흰색 둥근 카드 컨테이너. 기본 패딩은 p-5이며 className으로 덮어쓸 수 있다. */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('rounded-xl border border-slate-200 bg-white p-5 shadow-sm', className)}
      {...props}
    />
  );
}
