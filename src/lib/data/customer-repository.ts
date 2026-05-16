import type { Branch, Customer, CustomerFilter, CustomerInput } from './types';

/**
 * 저장 방식과 무관한 고객 데이터 접근 계약.
 *
 * 1단계: LocalStorageCustomerRepository (브라우저 저장)
 * 2단계: SupabaseCustomerRepository 등 — 이 인터페이스를 그대로 구현한다.
 *
 * 모든 메서드는 비동기(Promise)다. 2단계에서 네트워크 데이터베이스로 바뀌어도
 * 화면·훅의 호출부는 수정할 필요가 없다.
 */
export interface CustomerRepository {
  /** 조건에 맞는 고객 목록 */
  list(filter?: CustomerFilter): Promise<Customer[]>;
  /** ID로 고객 1명 조회 (없으면 null) */
  getById(id: string): Promise<Customer | null>;
  /** 고객 등록 */
  create(input: CustomerInput): Promise<Customer>;
  /** 고객 수정 */
  update(id: string, input: Partial<CustomerInput>): Promise<Customer>;
  /** 고객 삭제 */
  remove(id: string): Promise<void>;
  /** 전체 고객 수 */
  count(): Promise<number>;
  /** 지점 목록 */
  listBranches(): Promise<Branch[]>;
}
