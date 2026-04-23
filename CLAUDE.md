# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소에서 작업할 때 참고하는 안내 문서입니다.

## 규칙

- CLAUDE.md 파일은 항상 한국어로 작성한다.

## 명령어

```bash
npm run dev      # 개발 서버 실행 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 실행
```

테스트 환경은 아직 구성되지 않았습니다.

## 아키텍처

**Next.js 16 App Router** + **TypeScript** + **Tailwind CSS v4**. 모든 데이터는 브라우저 `localStorage`에 저장되며 별도의 백엔드나 API는 없습니다.

### 데이터 흐름

```
localStorage  ←→  lib/storage.ts  ←→  hooks/useHabits.ts  ←→  페이지 컴포넌트
```

- `lib/types.ts` — `Habit`, `CompletionLog` 인터페이스 정의 (전체 데이터 구조)
- `lib/storage.ts` — `localStorage` 키 `"habits"`, `"completions"` 에 대한 읽기/쓰기
- `hooks/useHabits.ts` — 단일 상태 소스. `addHabit`, `deleteHabit`, `toggleCompletion`, `isCompleted`, `getStreak`, `getCompletionRate` 제공. 모든 페이지가 이 훅을 사용합니다.

### 페이지 구조 (App Router)

| 라우트 | 역할 |
|---|---|
| `/` | 오늘의 습관 체크리스트 |
| `/habits` | 습관 추가/삭제 |
| `/calendar` | 월별 달력 (완료 현황 히트맵) |
| `/stats` | 습관별 연속 달성일 및 완료율 |

하단 네비게이션은 `components/BottomNav.tsx`에 있으며 `app/layout.tsx`에서 렌더링됩니다.

### 주요 규칙

- 인터랙티브 컴포넌트는 모두 `"use client"` 선언이 필요합니다. `useHabits`를 사용하는 페이지도 클라이언트 컴포넌트여야 합니다.
- 날짜는 `"yyyy-MM-dd"` 문자열로 저장·비교합니다 (`date-fns` 사용).
- 습관 색상은 Tailwind 색상 이름(`indigo`, `rose`, `emerald`, `amber`, `violet`, `sky`)을 사용하며, 실제 클래스 매핑은 `components/HabitCard.tsx`에 있습니다.
