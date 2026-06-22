# CLAUDE.md (Claude Code 진입점 템플릿)

## 저장소 성격
[프로젝트 설명을 여기에 작성]

## 단일 정본
**`docs/HARNESS_ENGINEERING.md`** — 모든 운영 규칙의 최상위 기준

## 작업 시작 전 필읽
1. `docs/HARNESS_ENGINEERING.md` — 승인 게이트, 7-Phase
2. `agent_log/handoff.md` — 이전 세션 인계
3. `pipeline/README.md` — 에이전트 파이프라인

## 응답 언어
**한국어 `[REQUIRED]`**

## 승인 게이트 (6종)
| 게이트 | 대상 |
|---|---|
| `GATE_STRATEGY` | 설계/전략 확정 |
| `GATE_STRUCTURE` | 디렉토리 구조 변경 |
| `GATE_LIBRARY` | 라이브러리 추가/교체/제거 |
| `GATE_DEPLOY` | 빌드/배포 설정 변경 |
| `GATE_PHASE` | 개발 단계 전환 |
| `GATE_CORS` | CORS 허용 범위 변경 |

## 기술 스택
[GATE_STRATEGY 승인 후 확정하여 기재]

## 파이프라인
```
screen-analyzer → backend-dev → frontend-dev → qa-specialist
```
- 핸드오프: `.claude/handoff/<screenId>/` 아래 JSON
- 난이도 E|D|C → 자동 체인 / B|A → 메인 단독

## 핵심 금지 사항
- 승인 없이 의존성 변경
- 시크릿 하드코딩
- 테스트 없이 "완료" 선언
- 요청 외 리팩토링
