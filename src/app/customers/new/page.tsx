'use client';

import { PageHeader } from '@/components/ui/PageHeader';
import { CustomerForm } from '@/components/customers/CustomerForm';

export default function NewCustomerPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="고객 등록" description="새 고객 정보를 입력합니다." />
      <CustomerForm mode="create" />
    </div>
  );
}
