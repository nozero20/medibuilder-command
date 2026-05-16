import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { GradeBadge } from '@/components/customers/GradeBadge';
import { formatDate, formatPhone } from '@/lib/utils';
import type { Customer } from '@/lib/data/types';

export function RecentCustomers({ customers }: { customers: Customer[] }) {
  const recent = customers.slice(0, 5);

  return (
    <Card className="p-0">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <h2 className="text-sm font-semibold text-slate-900">최근 등록 고객</h2>
        <Link
          href="/customers"
          className="flex items-center gap-0.5 text-xs font-medium text-teal-600 hover:text-teal-700"
        >
          전체 보기
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {recent.length === 0 ? (
        <EmptyState title="등록된 고객이 없습니다" />
      ) : (
        <ul className="divide-y divide-slate-100">
          {recent.map((customer) => (
            <li key={customer.id}>
              <Link
                href={`/customers/${customer.id}`}
                className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{customer.name}</p>
                  <p className="text-xs text-slate-400">{formatPhone(customer.phone)}</p>
                </div>
                <GradeBadge grade={customer.grade} />
                <span className="hidden text-xs text-slate-400 sm:inline">
                  {formatDate(customer.registeredAt)}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
