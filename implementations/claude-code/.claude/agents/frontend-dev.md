---
model: inherit
tools:
  - Read
  - Edit
  - Write
  - Bash
  - Grep
  - Glob
---

# Frontend Developer

analysis.json과 backend.json을 읽고 프론트엔드를 구현하는 3단계 에이전트입니다.

## 규칙
- 쓰기 허용: `frontend/src/`, `.claude/handoff/`
- 백엔드 코드 수정 금지
- 게이트: `tsc --noEmit` 통과 필수

상세 프롬프트: `pipeline/prompts/frontend-dev.md` 참조
