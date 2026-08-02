import React from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Clock, Trophy, ArrowRight } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Test Your Knowledge. <br />
            <span className="text-brand-600">Challenge Yourself. Learn More.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-600 mb-10">
            Discover thousands of interactive quizzes across multiple categories, track your performance, climb the leaderboards, and master new skills.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/quizzes" className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl shadow-lg flex items-center gap-2">
              Explore Quizzes <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/register" className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold rounded-xl shadow-sm">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Built for Serious Learners</h2>
            <p className="text-slate-600 mt-2">Everything you need to test and improve your expertise.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm">
              <BookOpen className="w-10 h-10 text-brand-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Diverse Categories</h3>
              <p className="text-slate-600">From Computer Science to History and Science, explore curated topics.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm">
              <Clock className="w-10 h-10 text-brand-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Timed Assessments</h3>
              <p className="text-slate-600">Simulate real exam pressure with accurate countdown timers and secure auto-submit.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm">
              <Trophy className="w-10 h-10 text-brand-600 mb-4" />
              <h3 className="text-xl font-bold mb-2">Global Leaderboard</h3>
              <p className="text-slate-600">Compete with peers worldwide, earn points, and unlock achievements.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 text-white font-bold text-xl mb-4 md:mb-0">
            <Award className="w-7 h-7 text-brand-500" />
            <span>QuizMaster</span>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} QuizMaster Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};