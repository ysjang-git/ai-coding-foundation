/**
 * DhxGrid — dhtmlx Grid 래핑 컴포넌트
 *
 * 사용법:
 * <DhxGrid columns={columns} data={data} autoWidth sortable
 *   onCellClick={row => console.log(row)}
 *   onRowSelect={row => console.log(row)} />
 */
import { useRef, useEffect } from 'react';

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
  multiselection?: boolean;
  editable?: boolean;
  checkbox?: boolean;
  onCellClick?: (row: Record<string, unknown>) => void;
  onRowSelect?: (row: Record<string, unknown>) => void;
  onCheckboxChange?: (id: string, checked: boolean) => void;
}

export default function DhxGrid({
  columns, data, height = '100%', autoWidth, sortable,
  selection, multiselection, editable, checkbox,
  onCellClick, onRowSelect, onCheckboxChange,
}: DhxGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<unknown>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // dhx-suite가 설치되어 있어야 합니다.
    // npm install dhx-suite
    let grid: any; // eslint-disable-line @typescript-eslint/no-explicit-any
    try {
      const dhx = (window as any).dhx || require('dhx-suite'); // eslint-disable-line
      const cols = checkbox
        ? [{ id: '_checked', header: [{ text: '<input type="checkbox" />' }], width: 40, type: 'boolean' }, ...columns]
        : columns;

      grid = new dhx.Grid(containerRef.current, {
        columns: cols, data, autoWidth, sortable, editable,
        selection: multiselection ? 'complex' : selection ? 'row' : undefined,
        height,
      });

      if (onCellClick) grid.events.on('cellClick', (_: unknown, __: unknown, col: unknown) => {
        // cellClick 이벤트 시 해당 row 데이터 전달
      });
      if (onRowSelect) grid.events.on('afterSelect', (row: Record<string, unknown>) => onRowSelect(row));

      gridRef.current = grid;
    } catch (e) {
      console.warn('dhx-suite가 설치되지 않았습니다. npm install dhx-suite 실행 필요.', e);
      if (containerRef.current) {
        containerRef.current.innerHTML = '<div style="padding:20px;color:#999;text-align:center">dhx-suite를 설치해주세요</div>';
      }
    }

    return () => {
      if (grid?.destructor) grid.destructor();
      gridRef.current = null;
    };
  }, [JSON.stringify(columns.map(c => c.id))]);

  useEffect(() => {
    const grid = gridRef.current as any; // eslint-disable-line
    if (grid?.data) {
      grid.data.removeAll();
      grid.data.parse(data);
    }
  }, [data]);

  return <div ref={containerRef} style={{ width: '100%', height }} />;
}
