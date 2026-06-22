# Gemini 적용 가이드

## 개요
Google Gemini (AI Studio / Vertex AI)에서 AI Coding Foundation을 적용하는 방법입니다.

## 적용 방법

### 1. 시스템 인스트럭션에 규칙 주입
Gemini 대화 시작 시, `docs/HARNESS_ENGINEERING.md`를 시스템 인스트럭션으로 설정합니다.

### 2. GEMINI.md 진입점
프로젝트 루트에 `GEMINI.md` 파일을 배치합니다.
Gemini가 프로젝트를 이해할 때 이 파일을 먼저 읽도록 안내합니다.

### 3. 수동 파이프라인
ChatGPT 가이드와 동일한 수동 파이프라인을 따릅니다:
1. screen-analyzer 프롬프트 → analysis.json
2. backend-dev 프롬프트 → 코드 생성
3. frontend-dev 프롬프트 → 코드 생성
4. qa-specialist 프롬프트 → qa-report.json

### 4. Gemini 강점 활용
- 대용량 컨텍스트 (1M+ 토큰): 전체 코드베이스를 한번에 전달 가능
- 멀티모달: UI 설계서 이미지를 직접 분석 가능
