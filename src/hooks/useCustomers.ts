'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Customer, CustomerFilter } from '@/lib/data/types';
import { getCustomerRepository } from '@/lib/data/repository';

interface UseCustomersResult {
  customers: Customer[];
  loading: boolean;
  error: string | null;
  reload: () => void;
}

/** 조건에 맞는 고객 목록을 조회하는 훅 */
export function useCustomers(filter?: CustomerFilter): UseCustomersResult {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const filterKey = JSON.stringify(filter ?? {});

  useEffect(() => {
    let active = true;
    getCustomerRepository()
      .list(filter ?? undefined)
      .then((result) => {
        if (!active) return;
        setCustomers(result);
        setError(null);
      })
      .catch(() => {
        if (active) setError('고객 목록을 불러오지 못했습니다.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // filter는 filterKey로 직렬화해 의존성으로 사용한다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterKey, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { customers, loading, error, reload };
}
