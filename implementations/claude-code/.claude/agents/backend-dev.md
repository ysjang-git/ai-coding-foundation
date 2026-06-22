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

# Backend Developer

analysis.json을 읽고 Controller/Service/Mapper/DTO를 구현하는 2단계 에이전트입니다.

## 규칙
- 쓰기 허용: `backend/src/`, `.claude/handoff/`
- 프론트엔드 코드 수정 금지
- 게이트: `gradlew compileJava` 통과 필수

상세 프롬프트: `pipeline/prompts/backend-dev.md` 참조
