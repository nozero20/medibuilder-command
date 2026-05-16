// 고객·지점 데이터 모델. 모든 화면이 이 타입에 의존한다.

/** 고객 등급 */
export type CustomerGrade = 'vip' | 'gold' | 'silver' | 'general';

/** 성별 */
export type Gender = 'female' | 'male' | 'other';

/** 유입 경로 */
export type AcquisitionChannel =
  | 'search' // 검색 (네이버·구글)
  | 'sns' // 인스타그램·유튜브 등 SNS
  | 'referral' // 지인 소개
  | 'walk_in' // 워크인 (방문)
  | 'event' // 이벤트·프로모션
  | 'blog' // 블로그·카페
  | 'other'; // 기타

/** 고객 상태 */
export type CustomerStatus = 'active' | 'dormant' | 'lost';

/** 지점 */
export interface Branch {
  id: string;
  name: string;
}

/** 고객 */
export interface Customer {
  id: string;
  branchId: string;
  name: string;
  phone: string;
  birthDate: string | null; // ISO 'YYYY-MM-DD'
  gender: Gender;
  acquisitionChannel: AcquisitionChannel;
  grade: CustomerGrade;
  status: CustomerStatus;
  tags: string[];
  memo: string;
  // 동의 (개인정보보호법 — 처음부터 필수 항목)
  personalInfoConsent: boolean; // 개인정보 수집·이용 동의
  marketingConsent: boolean; // 마케팅·홍보 활용 동의 (별도)
  marketingConsentAt: string | null; // 마케팅 동의 일시 (ISO)
  // 방문 정보 (3단계 전까지 샘플값)
  visitCount: number;
  lastVisitDate: string | null; // ISO 'YYYY-MM-DD'
  registeredAt: string; // 등록일시 (ISO)
  updatedAt: string; // 최종 수정일시 (ISO)
}

/** 고객 등록·수정 시 사용자가 입력하는 필드 (시스템 필드 제외) */
export interface CustomerInput {
  branchId: string;
  name: string;
  phone: string;
  birthDate: string | null;
  gender: Gender;
  acquisitionChannel: AcquisitionChannel;
  grade: CustomerGrade;
  status: CustomerStatus;
  tags: string[];
  memo: string;
  personalInfoConsent: boolean;
  marketingConsent: boolean;
}

/** 고객 목록 검색·필터 조건 */
export interface CustomerFilter {
  search?: string; // 이름 또는 연락처 부분 일치
  branchId?: string;
  grade?: CustomerGrade;
  acquisitionChannel?: AcquisitionChannel;
  status?: CustomerStatus;
}
