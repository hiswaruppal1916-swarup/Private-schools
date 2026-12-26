import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SchoolProvider } from './context/SchoolContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingContactActions } from './components/FloatingContactActions';
import { HomePage } from './pages/HomePage';
import { AdminDashboard } from './pages/AdminDashboard';

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingContactActions />}
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SchoolProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </SchoolProvider>
    </MotionConfig>
  );
}

export default App;
