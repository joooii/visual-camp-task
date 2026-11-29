<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## 천지문 프로젝트 작업 규칙

이 저장소에서 코드를 생성하거나 수정할 때 적용한다. 변경할 기능의 호출부와 테스트를 먼저 읽고, 요청 범위 안에서 기존 동작과 파일 배치를 존중한다.

### 폴더와 컴포넌트

- `app/page.tsx`는 랜딩 섹션을 조합하고, `components/landing/`은 섹션과 화면 동작을 구현한다. `app/api/`의 Route Handler는 HTTP 요청과 응답을 담당한다. 브라우저와 서버가 공유하는 도메인 규칙은 `lib/`에 둔다.
- 페이지와 정적 섹션에는 Server Component를 사용한다. 탭 전환이나 폼 제출처럼 브라우저 상태가 필요한 가장 작은 컴포넌트에 `"use client"`를 둔다.
- 한 TSX 파일에는 중심 컴포넌트 하나를 둔다. Header, Footer 같은 레이아웃 요소와 각 랜딩 섹션은 이름이 같은 파일에서 직접 가져온다. 전용 타입과 표시 데이터는 해당 컴포넌트 파일에 함께 둘 수 있다.
- 컴포넌트를 분리할 때는 “어떤 내용을 독립적으로 읽고 수정할 수 있게 되는가?”를 기준으로 삼는다. 같은 섹션 안의 짧은 조건부 렌더링은 사용처 가까이에 둔다. 공통 UI로 옮기기 전에 실제 호출부의 의미와 동작이 같은지 확인한다.

### 선언, 이름, 타입, 주석

- 독립된 컴포넌트의 이름과 파일명은 `EventForm.tsx`처럼 PascalCase로 맞춘다. 여러 섹션을 조합할 때는 이름 있는 함수와 명시적인 import를 선호한다. 기존 파일의 export 방식과 Next.js의 파일 규약을 따른다.
- 함수에는 행위와 대상을 드러내는 이름을 쓴다. 예를 들어 신청 요청은 `applyEvent`, UI 핸들러는 `handleSubmit`, 부모가 전달하는 콜백은 `onComplete`다. 상태 이름은 `isSubmitting`처럼 조건문에서 뜻이 읽혀야 한다.
- props는 인자에서 구조 분해한다. 해당 컴포넌트에서만 사용하는 객체 타입은 같은 파일에 `interface …Props`로 두고, 상태의 가능한 값이나 응답 분기는 리터럴 유니온으로 표현한다. 런타임 스키마가 있으면 `z.infer` 등으로 타입을 얻어 필드 정의를 한 곳에서 관리한다.
- 주석은 한국어로 짧게 쓴다. 예외 처리가 필요한 이유, 외부 API 제약, 데이터 해석의 전제처럼 이름과 타입만으로 알기 어려운 내용을 남긴다.

### 상태, 훅, 통신

- 탭 선택은 데모가, 입력·검증·제출 상태는 React Hook Form이 관리한다. 현재 페이지 안에서 끝나는 상호작용에는 로컬 상태를 사용한다.
- 커스텀 훅은 구독의 시작과 정리처럼 함께 움직이는 React 동작을 묶을 때 사용한다. 입력만으로 결과가 정해지는 변환은 순수 함수로 작성하고, 사용처가 하나면 해당 파일 가까이에 둔다.
- UI는 오류를 어디에 표시할지와 성공 후 무엇을 보여줄지 결정한다. 이벤트 신청 엔드포인트 호출과 응답 해석은 `lib/applyEvent.ts`에서 관리한다. 캐시나 공유 상태가 필요한 호출부가 생겼을 때 관련 라이브러리를 검토한다.
- `POST /api/events/apply`는 `lib/event-application.ts`의 Zod 스키마로 입력을 다시 검증한다. 성공은 UUID와 200, 입력·JSON 오류는 400, 미지원 Content-Type은 415, 예기치 않은 오류는 500으로 처리한다. 입력 오류는 필드에 연결하고 실패 후에는 입력값과 재시도 경로를 유지한다.
- 신청 정보는 요청 처리 중에만 사용한다. 로그·DB·파일에 이메일이나 본문을 남기지 않는다. 사용자에게 테스트용 정보 입력을 안내하고, 완료 문구는 가상 신청임을 명시한다.

### 스타일과 콘텐츠

- 브랜드 색상과 공통 상태 색상은 `app/globals.css`의 CSS 변수에서 관리한다. Tailwind 유틸리티를 쓰는 변경에서도 같은 토큰을 참조한다. 스타일 방식의 일괄 전환은 별도 작업으로 다룬다.
- 목업과 카드의 폭은 부모 레이아웃에 맞추고 이미지 비율을 유지한다. 레이아웃 변경 시 320·375·390·768·1024·1440px에서 가로 넘침과 CTA 가림을 확인한다. 폼의 label·오류 연결, 키보드 포커스, 모션 감소 설정을 유지한다.
- 시선 데모에는 예시 데이터임을 표시하고 카메라에 접근하지 않는다. 공개 이미지에는 식별 정보와 초대 코드가 제거된 파생본을 사용한다. 교육기관 공급 실적을 인용할 때는 개발사 솔루션명과 출처를 수치 옆에 둔다.

### 변경 검증

- 코드 변경은 `npm test`, `npm run lint`, `npm run typecheck`로 확인한다. API 계약은 실제 Route Handler에 Request를 전달해 검증하고, 폼은 React Testing Library로 사용자가 보는 오류·로딩·재시도·완료 상태를 확인한다.
- CTA부터 신청 완료까지의 흐름에 영향을 주면 `npm run test:e2e`로 확인한다. 검증용으로 직접 시작한 서버는 작업 후 종료한다. 결과 보고에는 실제 실행한 검사와 확인하지 못한 범위를 구분한다.

## 개선 제안 (검토 후 적용)

- 과거 모바일 시안의 고정 폭이나 화면별 색상값을 옮기기 전, 현재 컨테이너와 디자인 토큰으로 표현할 수 있는지 확인한다. 새 공통 컴포넌트나 폴더 계층은 어떤 중복이나 탐색 비용을 줄이는지 설명할 수 있을 때 도입한다.
