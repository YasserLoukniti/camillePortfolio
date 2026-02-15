import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalStyles } from './styles/GlobalStyles';
import { Analytics } from '@vercel/analytics/react';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <GlobalStyles />
      <Analytics />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
