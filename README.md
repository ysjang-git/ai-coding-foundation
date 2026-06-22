# AI Coding Foundation

AI 코딩의 기본 토대가 되는 프레임워크입니다.
어떤 AI 도구(Claude Code, ChatGPT, Cursor, Gemini 등)든 적용할 수 있는 **범용 개발 프로세스**와 **품질 게이트**를 제공합니다.

## 이 프로젝트가 뭔가요?

AI를 활용한 소프트웨어 개발 시, 아무런 규칙 없이 코드를 생성하면 품질 문제가 발생합니다.
이 프로젝트는 다음을 제공합니다:

1. **개발 프로세스** — 7단계 Phase 기반 개발 절차
2. **승인 게이트** — AI가 임의로 넘어가면 안 되는 6개 체크포인트
3. **에이전트 파이프라인** — 분석→백엔드→프론트엔드→QA 4단계 자동화
4. **난이도 등급산정** — 화면별 복잡도를 수치화하여 진입 방식 결정
5. **핸드오프 체계** — 세션 간 작업 인계를 위한 JSON 스키마

## 디렉토리 구조

```
ai-coding-foundation/
├── README.md                    # 이 파일
├── docs/
│   ├── HARNESS_ENGINEERING.md   # 핵심 운영 규칙 (범용)
│   ├── ai-coding-methodology.html  # AI 코딩 방법론 (A4 2장)
│   ├── ai-coding-methodology-slides.html  # 슬라이드 (5장)
│   └── DifficultyScore-Framework.md  # 난이도 등급산정
│
├── pipeline/                    # 에이전트 파이프라인 (범용)
│   ├── README.md                # 파이프라인 개념 설명
│   ├── prompts/                 # 에이전트 역할 프롬프트
│   │   ├── screen-analyzer.md
│   │   ├── backend-dev.md
│   │   ├── frontend-dev.md
│   │   └── qa-specialist.md
│   └── schemas/                 # 핸드오프 JSON 스키마
│       ├── analysis.json
│       ├── backend.json
│       ├── frontend.json
│       └── qa-report.json
│
├── implementations/             # AI 도구별 구현체
│   ├── claude-code/             # Claude Code 전용
│   ├── chatgpt/                 # ChatGPT 가이드
│   ├── cursor/                  # Cursor 가이드
│   └── gemini/                  # Gemini 가이드
│
├── scaffold/                    # 프로젝트 스캐폴딩 (빈 템플릿)
│   ├── backend/                 # Spring Boot 기본 구조
│   └── frontend/                # React + Vite 기본 구조
│
├── agent_log/                   # AI 산출물 적재 디렉토리
│   ├── decisions/
│   └── test-results/
│
└── evidence/                    # 테스트 증적
    ├── screenshots/
    ├── coverage/
    └── security/
```

## 시작하기

### 1. 프로젝트 복사
```bash
git clone https://github.com/your-id/ai-coding-foundation.git my-project
cd my-project
```

### 2. AI 도구 선택
`implementations/` 디렉토리에서 사용할 AI 도구의 설정을 프로젝트 루트에 복사합니다.

```bash
# Claude Code 사용 시
cp -r implementations/claude-code/.claude .
cp implementations/claude-code/CLAUDE.md .

# Cursor 사용 시
cp implementations/cursor/.cursorrules .
```

### 3. 프로젝트 설정
`scaffold/` 의 빈 템플릿을 기반으로 실제 프로젝트 구조를 만듭니다.

### 4. 개발 시작
`docs/HARNESS_ENGINEERING.md`를 읽고, AI와 함께 개발을 시작합니다.

## UI 위젯: dhtmlx Suite

이 프레임워크에서는 **dhtmlx Suite**를 기본 UI 위젯 라이브러리로 채택합니다.
Grid, Chart, Form 등 엔터프라이즈급 위젯을 React 래핑하여 사용합니다.

- React 래핑 패턴, 주의사항, AI MCP 연동: `docs/dhtmlx-guide.md`
- 공식 문서: https://docs.dhtmlx.com/suite/
- AI용 MCP: https://docs.dhtmlx.com/mcp

## 핵심 원칙

| 원칙 | 설명 |
|------|------|
| **AI는 도구, 사람이 결정** | 설계/전략/배포는 반드시 사람이 승인 |
| **증거 기반 개발** | 모든 결정에 근거 문서 필요 |
| **게이트 통과 필수** | 6개 승인 게이트를 건너뛰지 않음 |
| **핸드오프 보장** | 세션 종료 시 반드시 인계 문서 작성 |
| **테스트 없이 완료 없음** | 테스트 통과 없이 "완료" 선언 금지 |

## 라이선스

MIT License
