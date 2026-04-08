'use client';

import { useState } from 'react';
import { useBooks } from '@/context/BookContext';
import Link from 'next/link';

export default function GoalsPage() {
  const { state, dispatch } = useBooks();
  const currentYear = new Date().getFullYear();

  const goal = state.goals.find(g => g.year === currentYear);
  const [target, setTarget] = useState(goal?.targetBooks ?? 24);
  const [editing, setEditing] = useState(!goal);

  const finishedBooks = state.books.filter(b => {
    if (b.status !== 'finished' || !b.dateFinished) return false;
    return new Date(b.dateFinished).getFullYear() === currentYear;
  });
  const finishedCount = finishedBooks.length;
  const progress = goal ? Math.min(100, Math.round((finishedCount / goal.targetBooks) * 100)) : 0;

  const handleSave = () => {
    dispatch({ type: 'SET_GOAL', payload: { year: currentYear, targetBooks: target } });
    setEditing(false);
  };

  // Pace calculation
  const dayOfYear = Math.floor((Date.now() - new Date(currentYear, 0, 0).getTime()) / 86400000);
  const expectedBooks = goal ? Math.round((dayOfYear / 365) * goal.targetBooks) : 0;
  const paceStatus = finishedCount >= (goal?.targetBooks ?? 0)
    ? 'completed'
    : finishedCount >= expectedBooks
      ? 'ahead'
      : 'behind';

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-8">Reading Goals</h1>

      {/* Goal setter */}
      <div className="glass-card rounded-2xl p-8 mb-8 shadow-glass">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-800">{currentYear} Goal</h2>
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="text-sm text-blue-500 hover:text-blue-600 font-medium"
            >
              Edit
            </button>
          )}
        </div>

        {editing ? (
          <div className="flex items-end gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Books to read in {currentYear}
              </label>
              <input
                type="number"
                value={target}
                onChange={e => setTarget(Number(e.target.value))}
                min={1}
                className="border border-slate-200 rounded-lg px-4 py-2.5 w-32 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <button
              onClick={handleSave}
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-full px-7 py-3 font-semibold transition-all duration-200 shadow-lg shadow-blue-200"
            >
              Save Goal
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-5xl font-bold text-slate-800">{finishedCount}</span>
              <span className="text-2xl text-slate-400">/ {goal?.targetBooks}</span>
              <span className="text-lg text-slate-500">books</span>
            </div>

            <div className="h-4 bg-slate-100 rounded-full overflow-hidden mb-3">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-out ${paceStatus === 'completed' ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-violet-500'}`}
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <p className="text-sm text-slate-500">
              {paceStatus === 'completed' && '🎉 Goal reached! Amazing work!'}
              {paceStatus === 'ahead' && `📈 On track! ${progress}% done.`}
              {paceStatus === 'behind' && `📉 A bit behind pace. Expected ${expectedBooks} by now. Keep going!`}
            </p>
          </div>
        )}
      </div>

      {/* Finished books list */}
      <div className="glass-card rounded-2xl p-6 shadow-glass">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Finished in {currentYear} ({finishedCount})
        </h2>
        {finishedBooks.length > 0 ? (
          <div className="space-y-3">
            {finishedBooks.map(book => (
              <Link
                key={book.id}
                href={`/book/${book.id}`}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/60 transition-all duration-200"
              >
                <div
                  className="w-2 h-10 rounded-full shrink-0"
                  style={{ backgroundColor: book.coverColor }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 truncate">{book.title}</p>
                  <p className="text-sm text-slate-500">{book.author}</p>
                </div>
                {book.rating.length > 0 && (
                  <span className="text-sm shrink-0">{book.rating.join('')}</span>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-sm">No finished books yet this year.</p>
        )}
      </div>
    </div>
  );
}
