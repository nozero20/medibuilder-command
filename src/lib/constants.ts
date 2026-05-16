import type { AcquisitionChannel, CustomerGrade, CustomerStatus, Gender } from './data/types';

export const GRADE_LABELS: Record<CustomerGrade, string> = {
  vip: 'VIP',
  gold: '골드',
  silver: '실버',
  general: '일반',
};

export const GENDER_LABELS: Record<Gender, string> = {
  female: '여성',
  male: '남성',
  other: '기타',
};

export const CHANNEL_LABELS: Record<AcquisitionChannel, string> = {
  search: '검색',
  sns: 'SNS',
  referral: '지인 소개',
  walk_in: '워크인',
  event: '이벤트',
  blog: '블로그·카페',
  other: '기타',
};

export const STATUS_LABELS: Record<CustomerStatus, string> = {
  active: '활성',
  dormant: '휴면',
  lost: '이탈',
};

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

function toOptions<T extends string>(labels: Record<T, string>): SelectOption<T>[] {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));
}

export const GRADE_OPTIONS = toOptions(GRADE_LABELS);
export const GENDER_OPTIONS = toOptions(GENDER_LABELS);
export const CHANNEL_OPTIONS = toOptions(CHANNEL_LABELS);
export const STATUS_OPTIONS = toOptions(STATUS_LABELS);
