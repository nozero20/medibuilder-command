'use client';

import { Building2 } from 'lucide-react';
import { useBranch } from '@/lib/branch-context';

export function BranchSelector() {
  const { branches, selectedBranchId, setSelectedBranchId, loading } = useBranch();

  return (
    <label className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5">
      <Building2 className="h-4 w-4 text-slate-400" aria-hidden />
      <span className="sr-only">지점 선택</span>
      <select
        value={selectedBranchId ?? ''}
        onChange={(e) => setSelectedBranchId(e.target.value || null)}
        disabled={loading}
        className="bg-transparent text-sm font-medium text-slate-700 focus:outline-none"
      >
        <option value="">전체 지점</option>
        {branches.map((branch) => (
          <option key={branch.id} value={branch.id}>
            {branch.name}
          </option>
        ))}
      </select>
    </label>
  );
}
