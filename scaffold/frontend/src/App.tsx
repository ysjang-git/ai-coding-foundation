import { BrowserRouter, Routes, Route } from 'react-router-dom';

/**
 * 메인 앱 — 여기에 라우트를 추가하세요.
 *
 * 예시:
 * import SamplePage from './pages/SamplePage';
 * <Route path="/sample" element={<SamplePage />} />
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div style={{ padding: 40, textAlign: 'center' }}>
            <h1>AI Coding Foundation</h1>
            <p>프로젝트가 정상적으로 구동되었습니다.</p>
            <p style={{ color: '#888' }}>src/pages/ 에 페이지를 추가하고, 여기에 라우트를 등록하세요.</p>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}
