import React from 'react';
import { Trophy } from 'lucide-react';

export const LeaderboardPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Trophy className="w-8 h-8 text-brand-600" /> Global Leaderboard
          </h1>
          <p className="text-slate-600 mt-1">See top performers and compete for the highest score.</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
        <p className="text-slate-500 text-lg">Leaderboard rankings will appear here once users complete quizzes.</p>
      </div>
    </div>
  );
};