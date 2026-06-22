/**
 * Pagination — 공통 페이지네이션 컴포넌트
 */
interface PaginationProps {
  page: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, totalCount, onPageChange }: PaginationProps) {
  const pages: number[] = [];
  const start = Math.max(1, page - 3);
  const end = Math.min(totalPages, start + 6);
  for (let i = start; i <= end; i++) pages.push(i);

  const btn = (p: number, label: string, disabled: boolean) => (
    <button key={label} onClick={() => !disabled && onPageChange(p)} disabled={disabled}
      style={{ minWidth: 28, height: 28, borderRadius: 4, border: '1px solid #ddd', background: p === page ? '#1976d2' : '#fff',
        color: p === page ? '#fff' : disabled ? '#ccc' : '#333', cursor: disabled ? 'not-allowed' : 'pointer', fontSize: 12 }}>
      {label}
    </button>
  );

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, padding: '8px 0' }}>
      {btn(1, '«', page === 1)}
      {btn(page - 1, '‹', page === 1)}
      {pages.map(p => btn(p, String(p), false))}
      {btn(page + 1, '›', page === totalPages)}
      {btn(totalPages, '»', page === totalPages)}
      <span style={{ marginLeft: 12, fontSize: 12, color: '#888' }}>총 {totalCount}건</span>
    </div>
  );
}
