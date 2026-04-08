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
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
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
    <Link href="/goals" className="block bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-card transition-shadow">
      <h2 className="text-lg font-semibold text-slate-800 mb-1">Reading Goal</h2>
      <p className="text-3xl font-bold text-slate-800">
        {finishedThisYear} <span className="text-lg font-normal text-slate-400">/ {goal.targetBooks} books</span>
      </p>
      <div className="mt-3 h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${progress}%`,
            backgroundColor: progress >= 100 ? '#22c55e' : '#3b82f6',
          }}
        />
      </div>
      <p className="text-sm text-slate-500 mt-2">
        {progress >= 100 ? 'Goal reached! 🎉' : `${progress}% complete`}
      </p>
    </Link>
  );
}
