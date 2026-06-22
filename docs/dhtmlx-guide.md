# dhtmlx 위젯 활용 가이드

## 개요

이 프로젝트에서는 **dhtmlx Suite**를 기본 UI 위젯 라이브러리로 사용합니다.
Grid, Chart, Form, Calendar 등 엔터프라이즈 위젯을 React에서 래핑하여 사용합니다.

- 공식 문서: https://docs.dhtmlx.com/suite/
- MCP 서버: https://docs.dhtmlx.com/mcp (AI 에이전트용)

## 왜 dhtmlx인가?

| 항목 | dhtmlx | 대안 (AG Grid 등) |
|------|--------|------------------|
| 그리드 성능 | 대용량 데이터 최적화 | 유사 |
| 차트 | 내장 (별도 라이브러리 불필요) | 별도 필요 |
| 폼 | 내장 (빌더 패턴) | 별도 필요 |
| 라이선스 | Suite 단일 라이선스 | 컴포넌트별 |
| ITS/교통 분야 | 검증된 레퍼런스 | - |

## React 래핑 패턴

dhtmlx는 순수 JS 라이브러리이므로, React에서 사용하려면 래핑 컴포넌트가 필요합니다.

### 기본 원칙
1. `useRef`로 컨테이너 DOM 참조
2. `useEffect`로 위젯 인스턴스 생성/소멸
3. Props 변경 시 위젯 데이터만 갱신 (재생성 최소화)
4. 이벤트는 콜백 Props로 전달

### DhxGrid 예시

```tsx
import { useRef, useEffect } from 'react';
import { Grid } from 'dhx-suite';

export interface GridColumn {
  id: string;
  header: { text: string }[];
  width?: number;
  type?: string;
  sortable?: boolean;
}

interface DhxGridProps {
  columns: GridColumn[];
  data: Record<string, unknown>[];
  height?: string;
  autoWidth?: boolean;
  sortable?: boolean;
  selection?: boolean;
  onCellClick?: (row: Record<string, unknown>) => void;
  onRowSelect?: (row: Record<string, unknown>) => void;
}

export default function DhxGrid({ columns, data, height = '100%', autoWidth, sortable, selection, onCellClick, onRowSelect }: DhxGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<Grid | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const grid = new Grid(containerRef.current, {
      columns, data, autoWidth, sortable,
      selection: selection ? 'row' : undefined,
      height,
    });

    if (onCellClick) grid.events.on('cellClick', (row) => onCellClick(row));
    if (onRowSelect) grid.events.on('afterSelect', (row) => onRowSelect(row));

    gridRef.current = grid;
    return () => { grid.destructor(); gridRef.current = null; };
  }, [columns]); // columns 변경 시만 재생성

  // data 변경 시 parse만
  useEffect(() => {
    if (gridRef.current) gridRef.current.data.parse(data);
  }, [data]);

  return <div ref={containerRef} style={{ width: '100%', height }} />;
}
```

### DhxChart 예시

```tsx
import { useRef, useEffect } from 'react';
import { Chart } from 'dhx-suite';

interface DhxChartProps {
  type: 'bar' | 'line' | 'pie' | 'area' | 'spline';
  data: Record<string, unknown>[];
  series: { value: string; text?: string; color?: string }[];
  scales?: { bottom?: object; left?: object };
  height?: string;
}

export default function DhxChart({ type, data, series, scales, height = '300px' }: DhxChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const chart = new Chart(containerRef.current, {
      type, series,
      scales: scales || {
        bottom: { text: 'category' },
        left: { maxTicks: 5 },
      },
    });
    chart.data.parse(data);
    return () => chart.destructor();
  }, [type, JSON.stringify(series), JSON.stringify(data)]);

  return <div ref={containerRef} style={{ width: '100%', height }} />;
}
```

### DhxForm 예시

```tsx
import { useRef, useEffect } from 'react';
import { Form } from 'dhx-suite';

interface DhxFormProps {
  fields: object[];
  values?: Record<string, unknown>;
  disabled?: boolean;
  onChange?: (name: string, value: unknown) => void;
}

export default function DhxForm({ fields, values, disabled, onChange }: DhxFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<Form | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    // fields 변경 시 폼 재생성
    containerRef.current.innerHTML = '';
    const form = new Form(containerRef.current, { rows: fields });
    if (values) form.setValue(values);
    if (onChange) form.events.on('change', (name, value) => onChange(name, value));
    formRef.current = form;
    return () => { form.destructor(); formRef.current = null; };
  }, [JSON.stringify(fields)]); // fields JSON이 바뀌면 재생성

  useEffect(() => {
    if (formRef.current && values) formRef.current.setValue(values);
  }, [values]);

  return <div ref={containerRef} />;
}
```

## 주요 주의사항

### 1. fields 변경 감지
DhxForm은 fields 배열이 변경되면 폼을 재생성해야 합니다.
`JSON.stringify(fields)`로 변경 감지합니다.

### 2. form-level disable 금지
`form.disable()`은 전체 폼을 비활성화하지만, 재활성화 시 문제 발생.
개별 필드 `disabled` 속성을 사용하세요.

### 3. autoWidth
DhxGrid의 `autoWidth: true`는 컨테이너 크기에 맞게 컬럼을 자동 조절합니다.
반드시 부모에 `width: 100%`가 설정되어야 합니다.

### 4. scales 필수 (Chart)
DhxChart에서 `scales`를 생략하면 축이 표시되지 않습니다.
최소 `bottom`과 `left`를 지정하세요.

### 5. SlidePanel + createPortal
dhx 컴포넌트가 CSS `transform` 속성이 있는 부모 안에 있으면 팝업/드롭다운이 잘립니다.
`createPortal`을 사용하여 `document.body`에 직접 렌더링하세요.

## AI 에이전트용 dhtmlx MCP

Claude Code 등에서 dhtmlx 문서를 실시간 참조하려면:

```json
// .claude/settings.json 또는 에이전트 설정
{
  "mcpServers": {
    "dhtmlx-docs": {
      "url": "https://docs.dhtmlx.com/mcp"
    }
  }
}
```

이렇게 하면 AI가 dhtmlx API를 직접 검색하여 정확한 코드를 생성할 수 있습니다.
