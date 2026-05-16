'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Field } from '@/components/ui/Field';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { CHANNEL_OPTIONS, GENDER_OPTIONS, GRADE_OPTIONS, STATUS_OPTIONS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { getCustomerRepository } from '@/lib/data/repository';
import { useCustomer } from '@/hooks/useCustomer';
import { useBranch } from '@/lib/branch-context';
import type { Customer, CustomerInput } from '@/lib/data/types';

interface CustomerFormProps {
  mode: 'create' | 'edit';
  customerId?: string;
}

type FieldErrors = { name?: string; phone?: string; branchId?: string; consent?: string };

function emptyForm(branchId: string): CustomerInput {
  return {
    branchId,
    name: '',
    phone: '',
    birthDate: null,
    gender: 'female',
    acquisitionChannel: 'search',
    grade: 'general',
    status: 'active',
    tags: [],
    memo: '',
    personalInfoConsent: false,
    marketingConsent: false,
  };
}

function customerToInput(customer: Customer): CustomerInput {
  return {
    branchId: customer.branchId,
    name: customer.name,
    phone: customer.phone,
    birthDate: customer.birthDate,
    gender: customer.gender,
    acquisitionChannel: customer.acquisitionChannel,
    grade: customer.grade,
    status: customer.status,
    tags: [...customer.tags],
    memo: customer.memo,
    personalInfoConsent: customer.personalInfoConsent,
    marketingConsent: customer.marketingConsent,
  };
}

/** 데이터 로딩을 처리하고, 준비되면 폼 본문을 마운트한다. */
export function CustomerForm({ mode, customerId }: CustomerFormProps) {
  const router = useRouter();
  const { branches, selectedBranchId } = useBranch();
  const {
    customer,
    loading: loadingCustomer,
    error: loadError,
  } = useCustomer(mode === 'edit' ? customerId : undefined);

  if (mode === 'edit') {
    if (loadingCustomer) {
      return (
        <Card className="flex justify-center py-16">
          <Spinner />
        </Card>
      );
    }
    if (loadError || !customer) {
      return (
        <Card>
          <EmptyState
            title="고객을 찾을 수 없습니다"
            description="이미 삭제되었거나 잘못된 주소일 수 있습니다."
            action={
              <Button variant="secondary" onClick={() => router.push('/customers')}>
                고객 목록으로
              </Button>
            }
          />
        </Card>
      );
    }
    return (
      <CustomerFormFields
        mode="edit"
        customerId={customerId}
        initialValue={customerToInput(customer)}
      />
    );
  }

  if (branches.length === 0) {
    return (
      <Card className="flex justify-center py-16">
        <Spinner />
      </Card>
    );
  }
  return (
    <CustomerFormFields
      mode="create"
      initialValue={emptyForm(selectedBranchId ?? branches[0].id)}
    />
  );
}

interface CustomerFormFieldsProps {
  mode: 'create' | 'edit';
  customerId?: string;
  initialValue: CustomerInput;
}

function CustomerFormFields({ mode, customerId, initialValue }: CustomerFormFieldsProps) {
  const router = useRouter();
  const { branches } = useBranch();
  const [form, setForm] = useState<CustomerInput>(initialValue);
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const update = (patch: Partial<CustomerInput>) => setForm((prev) => ({ ...prev, ...patch }));

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !form.tags.includes(tag)) {
      update({ tags: [...form.tags, tag] });
    }
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    update({ tags: form.tags.filter((t) => t !== tag) });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const phoneDigits = form.phone.replace(/\D/g, '');
    const nextErrors: FieldErrors = {};
    if (!form.name.trim()) nextErrors.name = '고객명을 입력해 주세요.';
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      nextErrors.phone = '연락처를 정확히 입력해 주세요. (숫자 10~11자리)';
    }
    if (!form.branchId) nextErrors.branchId = '지점을 선택해 주세요.';
    if (!form.personalInfoConsent) {
      nextErrors.consent = '개인정보 수집·이용 동의가 필요합니다.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      const payload: CustomerInput = {
        ...form,
        name: form.name.trim(),
        phone: phoneDigits,
        memo: form.memo.trim(),
      };
      const repo = getCustomerRepository();
      const saved =
        mode === 'create'
          ? await repo.create(payload)
          : await repo.update(customerId as string, payload);
      router.push(`/customers/${saved.id}`);
    } catch {
      setSubmitError('저장에 실패했습니다. 잠시 후 다시 시도해 주세요.');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="고객명" htmlFor="name" required error={errors.name}>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => update({ name: e.target.value })}
              placeholder="홍길동"
            />
          </Field>

          <Field
            label="연락처"
            htmlFor="phone"
            required
            error={errors.phone}
            hint="숫자만 입력해도 됩니다."
          >
            <Input
              id="phone"
              value={form.phone}
              onChange={(e) => update({ phone: e.target.value })}
              placeholder="010-1234-5678"
              inputMode="tel"
            />
          </Field>

          <Field label="지점" htmlFor="branchId" required error={errors.branchId}>
            <Select
              id="branchId"
              value={form.branchId}
              onChange={(e) => update({ branchId: e.target.value })}
            >
              <option value="">지점 선택</option>
              {branches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="생년월일" htmlFor="birthDate">
            <Input
              id="birthDate"
              type="date"
              value={form.birthDate ?? ''}
              onChange={(e) => update({ birthDate: e.target.value || null })}
            />
          </Field>

          <Field label="성별">
            <div className="flex gap-2">
              {GENDER_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={cn(
                    'flex-1 cursor-pointer rounded-lg border px-3 py-2 text-center text-sm',
                    form.gender === option.value
                      ? 'border-teal-500 bg-teal-50 font-medium text-teal-700'
                      : 'border-slate-300 text-slate-600 hover:bg-slate-50',
                  )}
                >
                  <input
                    type="radio"
                    name="gender"
                    className="sr-only"
                    checked={form.gender === option.value}
                    onChange={() => update({ gender: option.value })}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </Field>

          <Field label="유입경로" htmlFor="channel">
            <Select
              id="channel"
              value={form.acquisitionChannel}
              onChange={(e) =>
                update({
                  acquisitionChannel: e.target.value as CustomerInput['acquisitionChannel'],
                })
              }
            >
              {CHANNEL_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="고객 등급" htmlFor="grade">
            <Select
              id="grade"
              value={form.grade}
              onChange={(e) => update({ grade: e.target.value as CustomerInput['grade'] })}
            >
              {GRADE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="고객 상태" htmlFor="status">
            <Select
              id="status"
              value={form.status}
              onChange={(e) => update({ status: e.target.value as CustomerInput['status'] })}
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field
          label="태그"
          htmlFor="tags"
          hint="Enter 키로 태그를 추가합니다. (예: 보톡스, 리프팅)"
        >
          <Input
            id="tags"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addTag();
              }
            }}
            placeholder="태그 입력 후 Enter"
          />
          {form.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {form.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700"
                >
                  {tag}
                  <button
                    type="button"
                    aria-label={`${tag} 삭제`}
                    onClick={() => removeTag(tag)}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </Field>

        <Field label="메모" htmlFor="memo">
          <Textarea
            id="memo"
            value={form.memo}
            onChange={(e) => update({ memo: e.target.value })}
            rows={3}
            placeholder="상담 내용, 특이사항 등"
          />
        </Field>

        <div className="space-y-2 rounded-lg bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-700">개인정보 동의</p>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={form.personalInfoConsent}
              onChange={(e) => update({ personalInfoConsent: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-sm text-slate-700">
              개인정보 수집·이용 동의 <span className="text-rose-500">(필수)</span>
            </span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={form.marketingConsent}
              onChange={(e) => update({ marketingConsent: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-sm text-slate-700">
              마케팅·홍보 활용 동의 <span className="text-slate-400">(선택)</span>
            </span>
          </label>
          {errors.consent && <p className="text-xs text-rose-500">{errors.consent}</p>}
          <p className="pt-1 text-xs text-slate-400">
            마케팅 메시지는 마케팅 동의 고객에게만 발송됩니다.
          </p>
        </div>

        {submitError && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{submitError}</p>
        )}

        <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
          <Button type="button" variant="secondary" onClick={() => router.back()}>
            취소
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? <Spinner className="h-4 w-4 border-white/40 border-t-white" /> : null}
            {mode === 'create' ? '고객 등록' : '저장'}
          </Button>
        </div>
      </Card>
    </form>
  );
}
