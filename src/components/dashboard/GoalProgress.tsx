'use client';

import Link from 'next/link';
import { useBooks } from '@/context/BookContext';

export default function GoalProgress() {
  const { state } = useBooks();
  const currentYear = new Date().getFullYear();
  const goal = state.goals.find(g => g.year === currentYear);
  const finishedThisYear = state.books.filter(b => {
    if (b.status !== 'finished' || !b.dateFinished) return false;
    return new Date(b.dateFinished).getFullYear() === currentYear;
  }).length;

  if (!goal) {
    return (
      <div className="glass-card rounded-2xl p-6 shadow-glass">
        <h2 className="text-lg font-semibold text-slate-800 mb-2">Reading Goal</h2>
        <p className="text-slate-400 text-sm">
          No goal set for {currentYear}.{' '}
          <Link href="/goals" className="text-blue-500 hover:text-blue-600">Set one!</Link>
        </p>
      </div>
    );
  }

  const progress = Math.min(100, Math.round((finishedThisYear / goal.targetBooks) * 100));

  return (
    <Link href="/goals" className="block glass-card rounded-2xl p-6 shadow-glass hover:shadow-card-hover transition-all duration-300 group">
      <h2 className="text-lg font-semibold text-slate-800 mb-1">Reading Goal</h2>
      <p className="text-4xl font-extrabold text-slate-800 tracking-tight">
        {finishedThisYear} <span className="text-lg font-normal text-slate-400">/ {goal.targetBooks} books</span>
      </p>
      <div className="mt-4 h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${progress}%`,
            background: progress >= 100
              ? 'linear-gradient(to right, #22c55e, #10b981)'
              : 'linear-gradient(to right, #3b82f6, #8b5cf6)',
          }}
        />
      </div>
      <p className="text-sm text-slate-400 mt-2">
        {progress >= 100 ? 'Goal reached! 🎉' : `${progress}% complete`}
      </p>
    </Link>
  );
}
