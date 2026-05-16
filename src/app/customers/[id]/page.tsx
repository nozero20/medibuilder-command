import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CustomerDetailCard } from '@/components/customers/CustomerDetailCard';

interface CustomerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CustomerDetailPage({ params }: CustomerDetailPageProps) {
  const { id } = await params;

  return (
    <div className="space-y-4">
      <Link
        href="/customers"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        고객 목록
      </Link>
      <CustomerDetailCard id={id} />
    </div>
  );
}
