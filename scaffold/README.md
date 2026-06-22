# 프로젝트 스캐폴딩

빈 프로젝트 템플릿입니다. 여기서부터 개발을 시작하세요.

## 구조

```
scaffold/
├── backend/                    # Spring Boot 3.5 + JDK 17 + MyBatis
│   ├── build.gradle            # 기본 의존성 (H2, 필요 시 교체)
│   ├── src/main/java/com/example/app/
│   │   ├── Application.java    # 메인 클래스
│   │   ├── config/SecurityConfig.java
│   │   ├── controller/         # REST API (여기에 추가)
│   │   ├── service/            # 비즈니스 로직
│   │   ├── mapper/             # MyBatis Mapper 인터페이스
│   │   └── dto/                # 데이터 전송 객체
│   └── src/main/resources/
│       ├── application.yml     # 설정 (DB 연결 등)
│       └── mapper/             # MyBatis XML
│
└── frontend/                   # React 19 + Vite + TypeScript
    ├── package.json            # dhx-suite 포함
    ├── vite.config.ts          # /api 프록시 설정
    ├── src/
    │   ├── App.tsx             # 라우터
    │   ├── main.tsx            # 엔트리포인트
    │   ├── components/
    │   │   ├── dhtmlx/         # DhxGrid, DhxChart, DhxForm 래퍼
    │   │   └── common/         # SlidePanel, Pagination
    │   ├── pages/              # 페이지 컴포넌트 (여기에 추가)
    │   └── services/
    │       └── apiClient.ts    # fetch 기반 API 클라이언트
    └── index.html
```

## 시작하기

### 백엔드
```bash
cd scaffold/backend
./gradlew bootRun
# http://localhost:8080
```

### 프론트엔드
```bash
cd scaffold/frontend
npm install
npm run dev
# http://localhost:5173 (→ /api는 8080으로 프록시)
```

## DB 변경
`build.gradle`에서 DB 드라이버를 프로젝트에 맞게 교체하세요:
```gradle
// Oracle
runtimeOnly 'com.oracle.database.jdbc:ojdbc11'

// PostgreSQL
runtimeOnly 'org.postgresql:postgresql'

// Tibero (로컬 jar)
implementation fileTree(dir: 'libs', include: ['*.jar'])
```

## Lombok
**사용 금지** — 수동 getter/setter (하네스 규칙)
