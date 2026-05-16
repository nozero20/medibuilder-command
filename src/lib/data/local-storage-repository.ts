import type { Branch, Customer, CustomerFilter, CustomerInput } from './types';
import type { CustomerRepository } from './customer-repository';
import { SEED_BRANCHES, SEED_CUSTOMERS } from './seed-data';

const STORAGE_KEY = 'medibuilder.customers.v1';

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

function nowIso(): string {
  return new Date().toISOString();
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `c-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * 1단계 저장 구현. 브라우저 localStorage를 사용한다.
 * 서버 렌더링 시에는 빈 결과를 반환해 오류를 방지한다(typeof window 가드).
 */
export class LocalStorageCustomerRepository implements CustomerRepository {
  private readAll(): Customer[] {
    if (!isBrowser()) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      // 최초 실행: 샘플 데이터로 초기화
      this.writeAll(SEED_CUSTOMERS);
      return [...SEED_CUSTOMERS];
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Customer[]) : [];
    } catch {
      // 저장소 손상 시 샘플 데이터로 복구
      this.writeAll(SEED_CUSTOMERS);
      return [...SEED_CUSTOMERS];
    }
  }

  private writeAll(customers: Customer[]): void {
    if (!isBrowser()) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  }

  async list(filter?: CustomerFilter): Promise<Customer[]> {
    let result = this.readAll();
    if (filter) {
      const search = filter.search?.trim().toLowerCase();
      if (search) {
        const searchDigits = digitsOnly(search);
        result = result.filter(
          (c) =>
            c.name.toLowerCase().includes(search) ||
            (searchDigits.length > 0 && digitsOnly(c.phone).includes(searchDigits)),
        );
      }
      if (filter.branchId) result = result.filter((c) => c.branchId === filter.branchId);
      if (filter.grade) result = result.filter((c) => c.grade === filter.grade);
      if (filter.acquisitionChannel) {
        result = result.filter((c) => c.acquisitionChannel === filter.acquisitionChannel);
      }
      if (filter.status) result = result.filter((c) => c.status === filter.status);
    }
    // 최근 등록순 정렬
    return [...result].sort((a, b) => b.registeredAt.localeCompare(a.registeredAt));
  }

  async getById(id: string): Promise<Customer | null> {
    return this.readAll().find((c) => c.id === id) ?? null;
  }

  async create(input: CustomerInput): Promise<Customer> {
    const customers = this.readAll();
    const now = nowIso();
    const customer: Customer = {
      ...input,
      id: generateId(),
      marketingConsentAt: input.marketingConsent ? now : null,
      visitCount: 0,
      lastVisitDate: null,
      registeredAt: now,
      updatedAt: now,
    };
    customers.push(customer);
    this.writeAll(customers);
    return customer;
  }

  async update(id: string, input: Partial<CustomerInput>): Promise<Customer> {
    const customers = this.readAll();
    const index = customers.findIndex((c) => c.id === id);
    if (index === -1) throw new Error(`고객을 찾을 수 없습니다: ${id}`);
    const existing = customers[index];
    const updated: Customer = { ...existing, ...input, id: existing.id, updatedAt: nowIso() };
    // 마케팅 동의 상태가 바뀌면 동의 일시를 갱신한다.
    if (
      input.marketingConsent !== undefined &&
      input.marketingConsent !== existing.marketingConsent
    ) {
      updated.marketingConsentAt = input.marketingConsent ? nowIso() : null;
    }
    customers[index] = updated;
    this.writeAll(customers);
    return updated;
  }

  async remove(id: string): Promise<void> {
    this.writeAll(this.readAll().filter((c) => c.id !== id));
  }

  async count(): Promise<number> {
    return this.readAll().length;
  }

  async listBranches(): Promise<Branch[]> {
    return [...SEED_BRANCHES];
  }
}
