# Cursor 적용 가이드

## 개요
Cursor IDE에서 AI Coding Foundation을 적용하는 방법입니다.
`.cursorrules` 파일로 규칙을 주입하고, Composer/Chat으로 개발합니다.

## 적용 방법

### 1. .cursorrules 파일 복사
```bash
cp implementations/cursor/.cursorrules /your-project/.cursorrules
```

### 2. 파이프라인 실행
Cursor의 Composer 기능으로 각 단계를 순차 실행합니다:
- `pipeline/prompts/` 의 프롬프트를 Composer에 입력
- 이전 단계 JSON을 컨텍스트로 추가 (@파일)

### 3. 게이트 검증
터미널에서 수동으로 실행:
```bash
# 백엔드 게이트
cd backend && ./gradlew compileJava

# 프론트엔드 게이트
cd frontend && npx tsc --noEmit
```

## .cursorrules 예시
프로젝트 루트에 배치하면 Cursor가 자동으로 규칙을 적용합니다.
