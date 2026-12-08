import { Analytics } from '@vercel/analytics/react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ContactFooter } from './components/ContactFooter';
import { ScrollManager } from './components/ScrollManager';
import { SiteHeader } from './components/SiteHeader';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';
import { GlobalStyles } from './styles/GlobalStyles';

function App() {
  return (
    <BrowserRouter>
      <GlobalStyles />
      <Analytics />
      <ScrollManager />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projets/:slug" element={<ProjectPage />} />
        {/* Anciennes URLs */}
        <Route path="/weneeds/*" element={<Navigate to="/projets/weneeds" replace />} />
        <Route path="/edf" element={<Navigate to="/projets/edf" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ContactFooter />
    </BrowserRouter>
  );
}

export default App;
