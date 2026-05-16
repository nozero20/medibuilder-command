'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { GradeBadge, StatusBadge } from './GradeBadge';
import { CHANNEL_LABELS } from '@/lib/constants';
import { formatDate, formatPhone } from '@/lib/utils';
import type { Branch, Customer } from '@/lib/data/types';

interface CustomerTableProps {
  customers: Customer[];
  branches: Branch[];
}

export function CustomerTable({ customers, branches }: CustomerTableProps) {
  const router = useRouter();
  const branchName = (id: string) => branches.find((b) => b.id === id)?.name ?? '-';

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[800px] text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs font-medium text-slate-500">
            <th className="px-4 py-3">고객명</th>
            <th className="px-4 py-3">연락처</th>
            <th className="px-4 py-3">지점</th>
            <th className="px-4 py-3">등급</th>
            <th className="px-4 py-3">유입경로</th>
            <th className="px-4 py-3">상태</th>
            <th className="px-4 py-3 text-right">방문</th>
            <th className="px-4 py-3">등록일</th>
            <th className="px-4 py-3" aria-hidden />
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr
              key={customer.id}
              onClick={() => router.push(`/customers/${customer.id}`)}
              className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50"
            >
              <td className="px-4 py-3">
                <Link
                  href={`/customers/${customer.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="font-medium text-slate-900 hover:text-teal-700"
                >
                  {customer.name}
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">{formatPhone(customer.phone)}</td>
              <td className="px-4 py-3 text-slate-600">{branchName(customer.branchId)}</td>
              <td className="px-4 py-3">
                <GradeBadge grade={customer.grade} />
              </td>
              <td className="px-4 py-3 text-slate-600">
                {CHANNEL_LABELS[customer.acquisitionChannel]}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={customer.status} />
              </td>
              <td className="px-4 py-3 text-right text-slate-600">{customer.visitCount}회</td>
              <td className="px-4 py-3 text-slate-500">{formatDate(customer.registeredAt)}</td>
              <td className="px-4 py-3 text-right">
                <ChevronRight className="ml-auto h-4 w-4 text-slate-300" aria-hidden />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
