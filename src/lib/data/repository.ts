import type { CustomerRepository } from './customer-repository';
import { LocalStorageCustomerRepository } from './local-storage-repository';

let instance: CustomerRepository | null = null;

/**
 * 앱 전체에서 사용하는 고객 데이터 저장소의 단일 진입점.
 * 화면·훅은 localStorage를 직접 다루지 않고 이 함수를 통해 접근한다.
 *
 * 2단계에서 데이터베이스(PostgreSQL)로 교체할 때 이 함수 한 곳만 수정한다.
 */
export function getCustomerRepository(): CustomerRepository {
  if (!instance) {
    instance = new LocalStorageCustomerRepository();
  }
  return instance;
}
