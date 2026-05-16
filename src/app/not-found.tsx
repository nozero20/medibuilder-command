import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <p className="text-lg font-semibold text-slate-900">페이지를 찾을 수 없습니다</p>
      <p className="text-sm text-slate-500">주소가 잘못되었거나 삭제된 페이지입니다.</p>
      <Link
        href="/dashboard"
        className="inline-flex h-10 items-center rounded-lg bg-teal-600 px-4 text-sm font-medium text-white hover:bg-teal-700"
      >
        대시보드로 이동
      </Link>
    </div>
  );
}
