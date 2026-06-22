# 에이전트 파이프라인

## 개념

하나의 화면을 구현할 때, 4명의 전문가(에이전트)가 순차적으로 작업합니다.
각 에이전트는 **이전 단계의 산출물(JSON)** 을 읽고, **자기 영역만 작업**하여 **다음 단계에 산출물을 전달**합니다.

```
screen-analyzer → backend-dev → frontend-dev → qa-specialist
  analysis.json    backend.json   frontend.json   qa-report.json
```

## 핵심 규칙

1. **단계 간 직접 통신 금지** — JSON 핸드오프로만 소통
2. **경로 격리** — 각 에이전트는 자기 영역만 수정 가능
3. **게이트 통과** — 컴파일/빌드 실패 시 종료 불가
4. **QA 피드백 루프** — qa-report가 fail이면 해당 에이전트 재호출 (최대 3회)

## 에이전트 역할

| 에이전트 | 입력 | 출력 | 수정 가능 경로 |
|----------|------|------|---------------|
| screen-analyzer | UI 설계서(PDF) | analysis.json | handoff/ |
| backend-dev | analysis.json | backend.json | backend/src/, handoff/ |
| frontend-dev | analysis.json + backend.json | frontend.json | frontend/src/, handoff/ |
| qa-specialist | 전 단계 산출물 + 코드 | qa-report.json | handoff/ (qa-report만) |

## 오케스트레이션

메인(사람 또는 메인 AI)이 순차 호출합니다:

```
1. screen-analyzer 호출 → analysis.json 생성 확인
2. analysis.json의 difficulty.grade 확인:
   - E|D|C → 파이프라인 계속
   - B|A → 파이프라인 중단, 사람 개입
3. backend-dev 호출 → backend.json 생성 확인
4. frontend-dev 호출 → frontend.json 생성 확인
5. qa-specialist 호출 → qa-report.json 확인
6. verdict가 pass → 완료
   verdict가 fail → issues.layer로 해당 에이전트 재호출
```

## 피드백 루프

```
qa-report.issues[].layer === "backend"  → backend-dev 재호출
qa-report.issues[].layer === "frontend" → frontend-dev 재호출
qa-report.issues[].layer === "integration" → backend-dev + frontend-dev 순차 재호출
3회 반복 후에도 fail → 메인(사람) 직접 개입
```

## AI 도구별 적용 방법

### Claude Code
- `.claude/agents/`에 에이전트 파일 배치 → `@"agent-name"`으로 자동 호출
- `.claude/scripts/`에 훅으로 경로 격리/게이트 자동 검증
- 자세한 설정: `implementations/claude-code/` 참조

### ChatGPT / 기타
- `pipeline/prompts/`의 프롬프트를 수동으로 복사하여 사용
- 각 단계 완료 후 JSON 파일을 수동으로 확인/전달
- 자세한 가이드: `implementations/chatgpt/` 참조

### Cursor
- `.cursorrules`에 파이프라인 규칙 포함
- 자세한 설정: `implementations/cursor/` 참조
