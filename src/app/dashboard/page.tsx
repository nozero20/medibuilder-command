'use client';

import { CalendarCheck, UserPlus, Users, Wallet } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { KpiCard } from '@/components/dashboard/KpiCard';
import { RecentCustomers } from '@/components/dashboard/RecentCustomers';
import { useCustomers } from '@/hooks/useCustomers';
import { useBranch } from '@/lib/branch-context';
import { isThisMonth } from '@/lib/utils';

export default function DashboardPage() {
  const { selectedBranchId, branches } = useBranch();
  const { customers, loading, error } = useCustomers(
    selectedBranchId ? { branchId: selectedBranchId } : undefined,
  );

  const branchLabel = selectedBranchId
    ? (branches.find((b) => b.id === selectedBranchId)?.name ?? '전체 지점')
    : '전체 지점';
  const newThisMonth = customers.filter((c) => isThisMonth(c.registeredAt)).length;

  return (
    <div className="space-y-6">
      <PageHeader title="대시보드" description={`${branchLabel} 고객 현황`} />

      {error ? (
        <Card>
          <p className="text-sm text-rose-600">{error}</p>
        </Card>
      ) : loading ? (
        <Card className="flex justify-center py-16">
          <Spinner />
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard
              label="총 고객 수"
              value={`${customers.length.toLocaleString()}명`}
              hint={branchLabel}
              icon={<Users className="h-5 w-5" />}
            />
            <KpiCard
              label="이번 달 신규 고객"
              value={`${newThisMonth.toLocaleString()}명`}
              icon={<UserPlus className="h-5 w-5" />}
            />
            <KpiCard
              label="오늘 예약"
              value="8건"
              icon={<CalendarCheck className="h-5 w-5" />}
              sample
            />
            <KpiCard
              label="이번 달 매출"
              value="32,400,000원"
              icon={<Wallet className="h-5 w-5" />}
              sample
            />
          </div>
          <RecentCustomers customers={customers} />
        </>
      )}
    </div>
  );
}
