import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { CustomerForm } from '@/components/customers/CustomerForm';

interface EditCustomerPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCustomerPage({ params }: EditCustomerPageProps) {
  const { id } = await params;

  return (
    <div className="space-y-4">
      <Link
        href={`/customers/${id}`}
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        고객 상세
      </Link>
      <PageHeader title="고객 정보 수정" />
      <CustomerForm mode="edit" customerId={id} />
    </div>
  );
}
