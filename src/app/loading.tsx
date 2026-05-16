import { Spinner } from '@/components/ui/Spinner';

export default function Loading() {
  return (
    <div className="flex justify-center py-20">
      <Spinner className="h-8 w-8" />
    </div>
  );
}
