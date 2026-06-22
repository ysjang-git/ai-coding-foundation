/**
 * SlidePanel — 우측 슬라이드 패널
 * 팝업은 createPortal로 렌더링 (transform 영향 회피)
 */
import { createPortal } from 'react-dom';

interface SlidePanelProps {
  open: boolean;
  title: string;
  width?: number;
  noOverlay?: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function SlidePanel({ open, title, width = 480, noOverlay, onClose, children }: SlidePanelProps) {
  if (!open) return null;

  const panel = (
    <>
      {!noOverlay && (
        <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', zIndex: 999 }} />
      )}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width,
        background: '#fff', boxShadow: '-4px 0 20px rgba(0,0,0,0.15)',
        zIndex: 1000, display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.25s ease',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid #eee' }}>
          <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{title}</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#999' }}>✕</button>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
          {children}
        </div>
      </div>
    </>
  );

  return createPortal(panel, document.body);
}
