'use client';

import { Search } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { CHANNEL_OPTIONS, GRADE_OPTIONS, STATUS_OPTIONS } from '@/lib/constants';
import type { AcquisitionChannel, CustomerGrade, CustomerStatus } from '@/lib/data/types';

export interface CustomerFilterState {
  search: string;
  grade: CustomerGrade | '';
  channel: AcquisitionChannel | '';
  status: CustomerStatus | '';
}

export const EMPTY_FILTER: CustomerFilterState = {
  search: '',
  grade: '',
  channel: '',
  status: '',
};

interface CustomerFiltersProps {
  value: CustomerFilterState;
  onChange: (value: CustomerFilterState) => void;
}

export function CustomerFilters({ value, onChange }: CustomerFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="relative sm:w-64">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <Input
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
          placeholder="이름 또는 연락처 검색"
          className="pl-9"
          aria-label="고객 검색"
        />
      </div>

      <Select
        value={value.grade}
        onChange={(e) => onChange({ ...value, grade: e.target.value as CustomerGrade | '' })}
        className="sm:w-36"
        aria-label="등급 필터"
      >
        <option value="">전체 등급</option>
        {GRADE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>

      <Select
        value={value.channel}
        onChange={(e) => onChange({ ...value, channel: e.target.value as AcquisitionChannel | '' })}
        className="sm:w-40"
        aria-label="유입경로 필터"
      >
        <option value="">전체 유입경로</option>
        {CHANNEL_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>

      <Select
        value={value.status}
        onChange={(e) => onChange({ ...value, status: e.target.value as CustomerStatus | '' })}
        className="sm:w-32"
        aria-label="상태 필터"
      >
        <option value="">전체 상태</option>
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
