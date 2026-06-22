# Harness Engineering — AI 코딩 운영 규칙

## 1. 핵심 원칙

1. **단일 정본(Single Source of Truth)**: 이 문서가 모든 규칙의 최상위 기준
2. **승인 게이트 필수**: AI가 독단적으로 결정하지 않음
3. **증거 기반**: 버전 결정, 설계 선택 등에 반드시 출처 명시
4. **핸드오프 보장**: 세션 종료 시 인계 문서 필수
5. **테스트 필수**: 테스트 없이 "완료" 선언 금지

## 2. 승인 게이트 (6종)

사용자 승인 없이 다음 행위를 수행하면 안 됩니다:

| 게이트 | 대상 | 설명 |
|---|---|---|
| `GATE_STRATEGY` | 설계/전략 확정 | FE/BE 트랙 선택, 인증 정책, DBMS 선택 등 |
| `GATE_STRUCTURE` | 디렉토리 구조 | 모듈 추가, 디렉토리 변경 |
| `GATE_LIBRARY` | 라이브러리 변경 | 의존성 추가/제거/교체 |
| `GATE_DEPLOY` | 빌드/배포 설정 | CI/CD, 빌드 스크립트 변경 |
| `GATE_PHASE` | 개발 단계 전환 | Phase 간 전환 |
| `GATE_CORS` | CORS 설정 | CORS 허용 범위 변경 |

### 게이트 프로세스
```
AI: "[GATE_STRATEGY] FE 트랙을 React + Vite로 선택하려 합니다.
     근거: ① 팀 숙련도 ② SPA 요구사항 ③ dhtmlx 호환성
     승인하시겠습니까?"
사람: "승인"
AI: (진행)
```

## 3. 7-Phase 개발 프로세스

| Phase | 이름 | 산출물 | 게이트 |
|-------|------|--------|--------|
| 0 | 환경 구축 | 프로젝트 스캐폴딩, 의존성 설치 | GATE_STRATEGY |
| 1 | 설계 분석 | analysis.json, 기술 스택 확정 | GATE_STRUCTURE |
| 2 | 백엔드 구현 | Controller/Service/Mapper/DTO | - |
| 3 | 프론트엔드 구현 | 컴포넌트, 페이지, API 연동 | - |
| 4 | 통합 테스트 | 테스트 결과, 증적 | - |
| 5 | QA/리뷰 | qa-report.json | - |
| 6 | 배포 준비 | 빌드 검증, 문서화 | GATE_DEPLOY |

## 4. 금지 사항

- 승인 없이 `build.gradle` / `package.json` 의존성 변경
- 시크릿 하드코딩 (`.env`, `application.yml`, 소스)
- 학습 시점 기억 버전을 출처 확인 없이 기재
- 테스트 없이 "완료" 선언
- 실패 테스트 임의 skip/삭제
- 요청 외 리팩토링/개선/코멘트 추가
- `localStorage`/`sessionStorage`에 인증 토큰 저장

## 5. 산출물 규칙

- AI 산출물 → `agent_log/` (결정 기록, 테스트 결과, 핸드오프)
- `docs/`는 사람이 작성하는 영구 문서 전용
- 세션 종료 시 → `agent_log/handoff.md` 갱신
- 코드 내 `// RESUME-AI:` / `// TODO(handoff):` 마커 사용

## 6. 응답 언어

프로젝트별로 설정합니다. 예:
- 한국어 프로젝트: 모든 답변/코멘트를 한국어로
- 영어 프로젝트: 영어로

## 7. 버전 결정 원칙

AI의 학습 데이터에 의존하지 않습니다:
1. 공식 사이트 직접 조회
2. `agent_log/tech-stack.html`에 기록
3. `[GATE_STRATEGY]` 승인 후 확정
