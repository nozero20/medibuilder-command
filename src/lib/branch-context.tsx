'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Branch } from './data/types';
import { getCustomerRepository } from './data/repository';

interface BranchContextValue {
  branches: Branch[];
  /** null이면 전체 지점 */
  selectedBranchId: string | null;
  setSelectedBranchId: (id: string | null) => void;
  loading: boolean;
}

const BranchContext = createContext<BranchContextValue | null>(null);

export function BranchProvider({ children }: { children: ReactNode }) {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getCustomerRepository()
      .listBranches()
      .then((result) => {
        if (active) setBranches(result);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <BranchContext.Provider value={{ branches, selectedBranchId, setSelectedBranchId, loading }}>
      {children}
    </BranchContext.Provider>
  );
}

export function useBranch(): BranchContextValue {
  const ctx = useContext(BranchContext);
  if (!ctx) throw new Error('useBranch는 BranchProvider 안에서만 사용할 수 있습니다.');
  return ctx;
}
