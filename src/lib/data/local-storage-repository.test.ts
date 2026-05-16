import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageCustomerRepository } from './local-storage-repository';
import { SEED_CUSTOMERS } from './seed-data';
import type { CustomerInput } from './types';

const sampleInput: CustomerInput = {
  branchId: 'branch-gangnam',
  name: '테스트고객',
  phone: '01000000000',
  birthDate: '1990-01-01',
  gender: 'female',
  acquisitionChannel: 'search',
  grade: 'general',
  status: 'active',
  tags: ['보톡스'],
  memo: '테스트 메모',
  personalInfoConsent: true,
  marketingConsent: false,
};

describe('LocalStorageCustomerRepository', () => {
  let repo: LocalStorageCustomerRepository;

  beforeEach(() => {
    window.localStorage.clear();
    repo = new LocalStorageCustomerRepository();
  });

  it('최초 접근 시 샘플 데이터로 초기화된다', async () => {
    expect(await repo.list()).toHaveLength(SEED_CUSTOMERS.length);
  });

  it('고객을 등록하면 목록에 추가된다', async () => {
    const before = await repo.count();
    const created = await repo.create(sampleInput);
    expect(created.id).toBeTruthy();
    expect(created.name).toBe('테스트고객');
    expect(await repo.count()).toBe(before + 1);
  });

  it('등록 시 시스템 필드가 채워진다', async () => {
    const created = await repo.create(sampleInput);
    expect(created.visitCount).toBe(0);
    expect(created.registeredAt).toBeTruthy();
    expect(created.updatedAt).toBeTruthy();
  });

  it('마케팅 동의 시 동의 일시가 기록된다', async () => {
    const created = await repo.create({ ...sampleInput, marketingConsent: true });
    expect(created.marketingConsentAt).not.toBeNull();
  });

  it('ID로 고객을 조회한다', async () => {
    const created = await repo.create(sampleInput);
    expect((await repo.getById(created.id))?.id).toBe(created.id);
  });

  it('없는 ID는 null을 반환한다', async () => {
    expect(await repo.getById('존재하지않음')).toBeNull();
  });

  it('고객 정보를 수정한다', async () => {
    const created = await repo.create(sampleInput);
    const updated = await repo.update(created.id, { name: '수정된이름', grade: 'vip' });
    expect(updated.name).toBe('수정된이름');
    expect(updated.grade).toBe('vip');
    expect(updated.id).toBe(created.id);
  });

  it('없는 고객 수정 시 오류를 던진다', async () => {
    await expect(repo.update('존재하지않음', { name: 'x' })).rejects.toThrow();
  });

  it('고객을 삭제한다', async () => {
    const created = await repo.create(sampleInput);
    await repo.remove(created.id);
    expect(await repo.getById(created.id)).toBeNull();
  });

  it('이름으로 검색한다', async () => {
    await repo.create({ ...sampleInput, name: '홍길동' });
    const result = await repo.list({ search: '홍길동' });
    expect(result.every((c) => c.name.includes('홍길동'))).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it('지점으로 필터링한다', async () => {
    const result = await repo.list({ branchId: 'branch-seocho' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((c) => c.branchId === 'branch-seocho')).toBe(true);
  });

  it('등급으로 필터링한다', async () => {
    const result = await repo.list({ grade: 'vip' });
    expect(result.every((c) => c.grade === 'vip')).toBe(true);
  });

  it('변경 내용이 저장소에 유지된다', async () => {
    const created = await repo.create(sampleInput);
    const fresh = new LocalStorageCustomerRepository();
    expect(await fresh.getById(created.id)).not.toBeNull();
  });

  it('지점 목록을 반환한다', async () => {
    expect((await repo.listBranches()).length).toBeGreaterThan(0);
  });
});
