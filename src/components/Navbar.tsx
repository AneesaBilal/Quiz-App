import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Award, BookOpen, LayoutDashboard, LogOut, Shield } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Navbar: React.FC = () => {
  const { user, profile, signOut } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-brand-600 font-bold text-xl">
          <Award className="w-8 h-8" />
          <span>QuizMaster</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/quizzes" className="text-slate-600 hover:text-brand-600 font-medium flex items-center gap-1">
            <BookOpen className="w-4 h-4" /> Quizzes
          </Link>
          <Link to="/leaderboard" className="text-slate-600 hover:text-brand-600 font-medium flex items-center gap-1">
            <Award className="w-4 h-4" /> Leaderboard
          </Link>
          {user && (
            <Link to="/dashboard" className="text-slate-600 hover:text-brand-600 font-medium flex items-center gap-1">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
          )}
          {profile?.role === 'admin' && (
            <Link to="/admin" className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1">
              <Shield className="w-4 h-4" /> Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-3">
              <Link to="/profile" className="flex items-center space-x-2 text-slate-700 hover:text-brand-600">
                <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                  {profile?.full_name?.[0] || 'U'}
                </div>
                <span className="hidden sm:inline font-medium">{profile?.full_name || 'User'}</span>
              </Link>
              <button 
                onClick={() => { signOut(); navigate('/'); }}
                className="p-2 text-slate-500 hover:text-red-600 rounded-lg"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link to="/login" className="px-4 py-2 text-brand-600 hover:bg-brand-50 font-medium rounded-lg">
                Log In
              </Link>
              <Link to="/register" className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg shadow-sm">
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};