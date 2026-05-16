'use client';

import { useEffect, useState } from 'react';
import type { Customer } from '@/lib/data/types';
import { getCustomerRepository } from '@/lib/data/repository';

interface UseCustomerResult {
  customer: Customer | null;
  loading: boolean;
  error: string | null;
}

/** ID로 고객 1명을 조회하는 훅. id가 없으면 조회하지 않는다. */
export function useCustomer(id?: string): UseCustomerResult {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(id));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    getCustomerRepository()
      .getById(id)
      .then((result) => {
        if (!active) return;
        setCustomer(result);
        setError(result ? null : '고객을 찾을 수 없습니다.');
      })
      .catch(() => {
        if (active) setError('고객 정보를 불러오지 못했습니다.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { customer, loading, error };
}
