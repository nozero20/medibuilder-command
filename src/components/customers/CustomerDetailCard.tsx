'use client';

import { useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { GradeBadge, StatusBadge } from './GradeBadge';
import { CHANNEL_LABELS, GENDER_LABELS } from '@/lib/constants';
import { calculateAge, formatDate, formatDateTime, formatPhone } from '@/lib/utils';
import { getCustomerRepository } from '@/lib/data/repository';
import { useCustomer } from '@/hooks/useCustomer';
import { useBranch } from '@/lib/branch-context';

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <span className="shrink-0 text-sm text-slate-500">{label}</span>
      <span className="text-right text-sm font-medium text-slate-800">{children}</span>
    </div>
  );
}

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="p-0">
      <h2 className="border-b border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900">
        {title}
      </h2>
      <div className="divide-y divide-slate-100 px-5 py-1">{children}</div>
    </Card>
  );
}

export function CustomerDetailCard({ id }: { id: string }) {
  const router = useRouter();
  const { customer, loading, error } = useCustomer(id);
  const { branches } = useBranch();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  if (loading) {
    return (
      <Card className="flex justify-center py-16">
        <Spinner />
      </Card>
    );
  }

  if (error || !customer) {
    return (
      <Card>
        <EmptyState
          title="고객을 찾을 수 없습니다"
          description="이미 삭제되었거나 잘못된 주소일 수 있습니다."
          action={
            <Button variant="secondary" onClick={() => router.push('/customers')}>
              고객 목록으로
            </Button>
          }
        />
      </Card>
    );
  }

  const branchName = branches.find((b) => b.id === customer.branchId)?.name ?? '-';
  const age = calculateAge(customer.birthDate);

  const handleDelete = async () => {
    setDeleting(true);
    setActionError(null);
    try {
      await getCustomerRepository().remove(customer.id);
      router.push('/customers');
    } catch {
      setActionError('삭제에 실패했습니다. 다시 시도해 주세요.');
      setDeleting(false);
      setConfirming(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-slate-900">{customer.name}</h1>
              <GradeBadge grade={customer.grade} />
              <StatusBadge status={customer.status} />
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {branchName} · {formatPhone(customer.phone)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => router.push(`/customers/${customer.id}/edit`)}
            >
              <Pencil className="h-4 w-4" />
              수정
            </Button>
            <Button variant="danger" onClick={() => setConfirming(true)}>
              <Trash2 className="h-4 w-4" />
              삭제
            </Button>
          </div>
        </div>

        {confirming && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-rose-50 px-4 py-3">
            <p className="text-sm text-rose-700">이 고객 정보를 삭제할까요? 되돌릴 수 없습니다.</p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => setConfirming(false)}>
                취소
              </Button>
              <Button variant="danger" size="sm" disabled={deleting} onClick={handleDelete}>
                {deleting ? '삭제 중...' : '삭제 확인'}
              </Button>
            </div>
          </div>
        )}

        {actionError && <p className="mt-3 text-sm text-rose-600">{actionError}</p>}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <SectionCard title="기본 정보">
          <InfoRow label="연락처">{formatPhone(customer.phone)}</InfoRow>
          <InfoRow label="생년월일">
            {customer.birthDate
              ? `${formatDate(customer.birthDate)}${age !== null ? ` (만 ${age}세)` : ''}`
              : '-'}
          </InfoRow>
          <InfoRow label="성별">{GENDER_LABELS[customer.gender]}</InfoRow>
          <InfoRow label="지점">{branchName}</InfoRow>
        </SectionCard>

        <SectionCard title="마케팅 정보">
          <InfoRow label="유입경로">{CHANNEL_LABELS[customer.acquisitionChannel]}</InfoRow>
          <InfoRow label="태그">
            {customer.tags.length > 0 ? (
              <span className="flex flex-wrap justify-end gap-1">
                {customer.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </span>
            ) : (
              '-'
            )}
          </InfoRow>
          <InfoRow label="개인정보 동의">
            <span className={customer.personalInfoConsent ? 'text-teal-600' : 'text-rose-500'}>
              {customer.personalInfoConsent ? '동의' : '미동의'}
            </span>
          </InfoRow>
          <InfoRow label="마케팅 동의">
            <span className={customer.marketingConsent ? 'text-teal-600' : 'text-slate-500'}>
              {customer.marketingConsent
                ? `동의 (${formatDate(customer.marketingConsentAt)})`
                : '미동의'}
            </span>
          </InfoRow>
        </SectionCard>

        <SectionCard title="방문 정보">
          <InfoRow label="방문 횟수">{customer.visitCount}회</InfoRow>
          <InfoRow label="최근 방문일">{formatDate(customer.lastVisitDate)}</InfoRow>
          <InfoRow label="등록일시">{formatDateTime(customer.registeredAt)}</InfoRow>
          <InfoRow label="최종 수정">{formatDateTime(customer.updatedAt)}</InfoRow>
        </SectionCard>

        <SectionCard title="메모">
          <p className="py-2 text-sm whitespace-pre-wrap text-slate-700">
            {customer.memo.trim() ? customer.memo : '등록된 메모가 없습니다.'}
          </p>
        </SectionCard>
      </div>
    </div>
  );
}
