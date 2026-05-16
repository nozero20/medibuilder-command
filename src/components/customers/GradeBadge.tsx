import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { GRADE_LABELS, STATUS_LABELS } from '@/lib/constants';
import type { CustomerGrade, CustomerStatus } from '@/lib/data/types';

const gradeTone: Record<CustomerGrade, BadgeTone> = {
  vip: 'violet',
  gold: 'amber',
  silver: 'blue',
  general: 'slate',
};

const statusTone: Record<CustomerStatus, BadgeTone> = {
  active: 'teal',
  dormant: 'amber',
  lost: 'rose',
};

export function GradeBadge({ grade }: { grade: CustomerGrade }) {
  return <Badge tone={gradeTone[grade]}>{GRADE_LABELS[grade]}</Badge>;
}

export function StatusBadge({ status }: { status: CustomerStatus }) {
  return <Badge tone={statusTone[status]}>{STATUS_LABELS[status]}</Badge>;
}
