# MediBuilder Command — 프로젝트 가이드

피부과·성형외과·미용 병원을 위한 CRM(고객관리 시스템). 비개발자가 Claude와
함께 "바이브코딩"으로 개발한다 — Claude가 모든 코드를 작성한다.

## 제품 철학

- 작게 시작해 매 단계 "바로 사용 가능한 상태"로 점진 완성한다.
- 단순함을 우선한다. 필요가 증명되기 전에는 기능·추상화·도구를 추가하지 않는다.
- 환자 데이터는 민감정보다. 보안과 동의를 기능보다 먼저 고려한다.
- 사용자에게 보이는 모든 화면·문구는 한국어다.

## 기술 스택

- Next.js 16 (App Router) + React 19 + TypeScript (strict 모드)
- Tailwind CSS v4
- 데이터: 1단계는 브라우저 localStorage(샘플 데이터). 2단계에 PostgreSQL로 교체.
- 배포: Vercel (GitHub 푸시 시 자동 배포)

## 개발 단계 (로드맵)

- 1단계 (현재): 프로젝트 기반 + 고객 관리. 샘플 데이터로 동작.
- 2단계: 데이터베이스 + 로그인·권한 + 보안 + 기존 CRM 데이터 이관.
- 3단계: 상담 관리 + 예약 관리.
- 4단계: 시술 관리 + 수납·매출.
- 5단계+: 마케팅 자동화, 분석.

## 폴더 구조

- `src/app` — 페이지(라우트). 데이터가 필요한 페이지는 클라이언트 컴포넌트.
- `src/components/ui` — 버튼·카드 등 기본 UI 요소.
- `src/components/shell` — 사이드바·헤더 등 앱 골격.
- `src/components/<기능>` — 기능별 컴포넌트(dashboard, customers).
- `src/lib/data` — 데이터 계층. 데이터 접근은 반드시 이 계층을 통한다.
- `src/lib` — 공용 상수·유틸.
- `src/hooks` — React 데이터 훅.

## 핵심 규칙

- 데이터 접근: 화면·컴포넌트는 `localStorage`나 DB를 직접 만지지 않는다.
  항상 `getCustomerRepository()`(`src/lib/data/repository.ts`)를 통한다.
  2단계 DB 교체 시 이 파일 한 곳만 바뀐다.
- 저장소 인터페이스 `CustomerRepository`의 시그니처는 바꾸지 않는다.
  모든 메서드는 비동기(Promise)다.
- 개인정보·동의: 마케팅 관련 기능은 `marketingConsent === true`인 고객에게만
  동작해야 한다. 동의 없는 마케팅 활용은 법 위반이다.
- 비밀키·비밀번호를 코드에 적지 않는다. `.env*`는 커밋하지 않는다.
- `any` 타입을 피하고 strict 모드를 지킨다.

## 명령어

- `npm run dev` — 개발 서버
- `npm run build` — 프로덕션 빌드
- `npm run typecheck` — 타입 검사
- `npm run lint` — 린트
- `npm test` — 테스트
- `npm run format` — 코드 서식 정리

## 변경 작업 방식

- 작은 단위로 변경하고, 변경 후 `typecheck`·`lint`·`test`·`build`를 통과시킨다.
- 새 기능은 작은·검증 가능한 단위(PR 크기)로 나눠 진행한다.
- 중요한 결정이 생기면 이 파일을 갱신한다.

## 하지 말 것

- 1단계에서 외부 서비스(DB·인증·결제) 연동 — 2단계 이후에 한다.
- 요구되지 않은 기능·추상화를 추가.
- 환자 실데이터를 코드·저장소·샘플에 넣기 — 1단계는 가짜 데이터만 사용.
