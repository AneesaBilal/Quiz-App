import React from 'react';
import { useAuthStore } from '../store/authStore';
import { Trophy, BookOpen, CheckCircle, TrendingUp } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { profile } = useAuthStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Welcome back, {profile?.full_name || 'Learner'}!</h1>
        <p className="text-slate-600">Here is an overview of your quiz activity and progress.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Quizzes Taken</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">0</h3>
          </div>
          <div className="p-3 bg-brand-50 text-brand-600 rounded-xl"><BookOpen className="w-6 h-6" /></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Average Score</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">0%</h3>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><TrendingUp className="w-6 h-6" /></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Total Points</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">0</h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Trophy className="w-6 h-6" /></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Passed Quizzes</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">0</h3>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><CheckCircle className="w-6 h-6" /></div>
        </div>
      </div>
    </div>
  );
};