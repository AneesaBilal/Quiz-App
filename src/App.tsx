import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';

export function App() {
  const { initialize, loading, user } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  const isSpecialAdmin = user?.email?.toLowerCase() === 'aneesabilal146@gmail.com';

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/quizzes" element={<QuizzesPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/login" element={!user ? <LoginPage /> : <Navigate to={isSpecialAdmin ? "/admin" : "/dashboard"} />} />
            <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to={isSpecialAdmin ? "/admin" : "/dashboard"} />} />
            <Route path="/dashboard" element={user ? (isSpecialAdmin ? <Navigate to="/admin" /> : <DashboardPage />) : <Navigate to="/login" />} />
            <Route path="/admin" element={user && isSpecialAdmin ? <AdminPage /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;