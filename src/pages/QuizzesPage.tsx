import React from 'react';
import { BookOpen } from 'lucide-react';

export const QuizzesPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-brand-600" /> Explore Quizzes
          </h1>
          <p className="text-slate-600 mt-1">Browse available quizzes across various categories and difficulty levels.</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
        <p className="text-slate-500 text-lg">No quizzes published yet. Stay tuned!</p>
      </div>
    </div>
  );
};