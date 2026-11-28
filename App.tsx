import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './src/pages/Home';

/**
 * GitHub Pages 정적 배포본.
 * 서버(API)가 없으므로 상담 게시판(/board)·관리자(/admin) 화면은 포함하지 않습니다.
 * 그 기능은 AI Studio 앱(Express 서버) 쪽에 남아 있습니다.
 */
const App: React.FC = () => {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow s-main-offset">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
