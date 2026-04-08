'use client';

import { useBooks } from '@/context/BookContext';
import { STATUS_CONFIG, EMOJI_VIBES } from '@/lib/constants';
import { BookStatus, EmojiVibe } from '@/lib/types';

export default function StatsPage() {
  const { state } = useBooks();
  const { books } = state;

  // Status counts
  const statusCounts: Record<BookStatus, number> = {
    'reading': books.filter(b => b.status === 'reading').length,
    'finished': books.filter(b => b.status === 'finished').length,
    'want-to-read': books.filter(b => b.status === 'want-to-read').length,
  };

  // Emoji counts
  const emojiCounts = EMOJI_VIBES.map(({ emoji, label }) => ({
    emoji,
    label,
    count: books.reduce((sum, b) => sum + (b.rating.includes(emoji) ? 1 : 0), 0),
  })).sort((a, b) => b.count - a.count);

  // Genre distribution
  const genreCounts: Record<string, number> = {};
  books.forEach(b => {
    genreCounts[b.genre] = (genreCounts[b.genre] || 0) + 1;
  });
  const genreEntries = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);
  const maxGenreCount = Math.max(...genreEntries.map(([, c]) => c), 1);

  // Total pages
  const totalPages = books
    .filter(b => b.status === 'finished')
    .reduce((sum, b) => sum + b.pageCount, 0);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-8">Reading Stats</h1>

      {/* Overview cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="glass-card rounded-2xl p-5 text-center hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-200">
          <p className="text-3xl font-bold text-slate-800 tabular-nums">{books.length}</p>
          <p className="text-sm text-slate-500 mt-1">Total Books</p>
        </div>
        <div className="glass-card rounded-2xl p-5 text-center hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-200">
          <p className="text-3xl font-bold text-blue-500 tabular-nums">{statusCounts.reading}</p>
          <p className="text-sm text-slate-500 mt-1">Reading</p>
        </div>
        <div className="glass-card rounded-2xl p-5 text-center hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-200">
          <p className="text-3xl font-bold text-green-500 tabular-nums">{statusCounts.finished}</p>
          <p className="text-sm text-slate-500 mt-1">Finished</p>
        </div>
        <div className="glass-card rounded-2xl p-5 text-center hover:-translate-y-0.5 hover:shadow-card-hover transition-all duration-200">
          <p className="text-3xl font-bold text-slate-800 tabular-nums">{totalPages.toLocaleString()}</p>
          <p className="text-sm text-slate-500 mt-1">Pages Read</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Status breakdown */}
        <div className="glass-card rounded-2xl p-6 shadow-glass">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">By Status</h2>
          <div className="space-y-4">
            {(Object.entries(statusCounts) as [BookStatus, number][]).map(([status, count]) => {
              const config = STATUS_CONFIG[status];
              const pct = books.length > 0 ? Math.round((count / books.length) * 100) : 0;
              return (
                <div key={status}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-700">{config.label}</span>
                    <span className="text-slate-500">{count} ({pct}%)</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${config.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Emoji breakdown */}
        <div className="glass-card rounded-2xl p-6 shadow-glass">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Vibe Check</h2>
          <div className="grid grid-cols-3 gap-4">
            {emojiCounts.map(({ emoji, label, count }) => (
              <div key={emoji} className="text-center p-3 rounded-xl bg-slate-50">
                <span className="text-3xl block">{emoji}</span>
                <p className="text-xl font-bold text-slate-800 mt-1">{count}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Genre distribution */}
        <div className="glass-card rounded-2xl p-6 shadow-glass md:col-span-2">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">By Genre</h2>
          {genreEntries.length > 0 ? (
            <div className="space-y-3">
              {genreEntries.map(([genre, count]) => (
                <div key={genre}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700">{genre}</span>
                    <span className="text-slate-500">{count}</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-500"
                      style={{ width: `${(count / maxGenreCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-sm">No data yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
