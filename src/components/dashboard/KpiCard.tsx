import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';

interface KpiCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  hint?: string;
  /** true이면 실제 데이터가 아닌 샘플 수치임을 표시 */
  sample?: boolean;
}

export function KpiCard({ label, value, icon, hint, sample }: KpiCardProps) {
  return (
    <Card className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
        {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
        {sample && <p className="mt-1 text-xs font-medium text-amber-500">샘플 수치</p>}
      </div>
      <div className="shrink-0 rounded-lg bg-teal-50 p-2.5 text-teal-600">{icon}</div>
    </Card>
  );
}
