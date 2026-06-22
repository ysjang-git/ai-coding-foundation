# ChatGPT 적용 가이드

## 개요
ChatGPT(웹/API)에서 AI Coding Foundation을 적용하는 방법입니다.
Claude Code처럼 자동 에이전트 체이닝은 불가하므로, **수동 파이프라인**으로 운영합니다.

## 적용 방법

### 1. 시스템 프롬프트에 규칙 주입
ChatGPT 대화 시작 시, 다음 내용을 시스템 프롬프트로 전달합니다:
- `docs/HARNESS_ENGINEERING.md` 전문
- 현재 프로젝트의 기술 스택 정보

### 2. 수동 파이프라인

#### Step 1: 화면 분석
```
[screen-analyzer 프롬프트를 복사]
+ UI 설계서 이미지 첨부
→ analysis.json 생성 요청
→ 결과를 .claude/handoff/<screenId>/analysis.json에 저장
```

#### Step 2: 백엔드 구현
```
[backend-dev 프롬프트를 복사]
+ analysis.json 내용 첨부
→ 코드 생성 요청
→ 결과를 프로젝트에 반영
→ gradlew compileJava 수동 실행하여 검증
```

#### Step 3: 프론트엔드 구현
```
[frontend-dev 프롬프트를 복사]
+ analysis.json + backend.json 내용 첨부
→ 코드 생성 요청
→ tsc --noEmit 수동 실행하여 검증
```

#### Step 4: QA
```
[qa-specialist 프롬프트를 복사]
+ 전 단계 JSON + 주요 소스 코드 첨부
→ qa-report.json 생성 요청
```

### 3. 승인 게이트
ChatGPT가 GATE 승인을 요청하면, 사용자가 직접 "승인" 응답합니다.
자동 검증이 없으므로 **사용자가 직접 확인**해야 합니다.

## 한계
- 파일 직접 수정 불가 → 코드 복사/붙여넣기 필요
- 경로 격리 자동 검증 불가
- 컴파일 게이트 자동 검증 불가
- 대용량 코드베이스 컨텍스트 제한
