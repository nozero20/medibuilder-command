'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import {
  CustomerFilters,
  EMPTY_FILTER,
  type CustomerFilterState,
} from '@/components/customers/CustomerFilters';
import { CustomerTable } from '@/components/customers/CustomerTable';
import { useCustomers } from '@/hooks/useCustomers';
import { useBranch } from '@/lib/branch-context';
import type { CustomerFilter } from '@/lib/data/types';

export default function CustomersPage() {
  const { selectedBranchId, branches } = useBranch();
  const [filters, setFilters] = useState<CustomerFilterState>(EMPTY_FILTER);

  const repoFilter: CustomerFilter = useMemo(() => {
    const next: CustomerFilter = {};
    if (filters.search.trim()) next.search = filters.search.trim();
    if (filters.grade) next.grade = filters.grade;
    if (filters.channel) next.acquisitionChannel = filters.channel;
    if (filters.status) next.status = filters.status;
    if (selectedBranchId) next.branchId = selectedBranchId;
    return next;
  }, [filters, selectedBranchId]);

  const { customers, loading, error } = useCustomers(repoFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="고객 관리"
        description="고객 정보를 등록하고 검색합니다."
        action={
          <Link
            href="/customers/new"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-teal-600 px-4 text-sm font-medium text-white hover:bg-teal-700"
          >
            <Plus className="h-4 w-4" />
            고객 등록
          </Link>
        }
      />

      <Card className="p-0">
        <div className="p-5 pb-0">
          <CustomerFilters value={filters} onChange={setFilters} />
        </div>

        {error ? (
          <p className="px-5 py-10 text-center text-sm text-rose-600">{error}</p>
        ) : loading ? (
          <div className="flex justify-center py-16">
            <Spinner />
          </div>
        ) : customers.length === 0 ? (
          <EmptyState
            title="고객이 없습니다"
            description="검색 조건을 바꾸거나 새 고객을 등록해 보세요."
          />
        ) : (
          <div className="pb-3">
            <p className="px-5 pt-4 pb-1 text-xs text-slate-400">총 {customers.length}명</p>
            <CustomerTable customers={customers} branches={branches} />
          </div>
        )}
      </Card>
    </div>
  );
}
