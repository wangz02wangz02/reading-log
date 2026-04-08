'use client';

import { useState, useEffect } from 'react';

interface TrendingBook {
  title: string;
  author: string;
  coverId?: number;
}

export default function BookNews() {
  const [books, setBooks] = useState<TrendingBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://openlibrary.org/trending/daily.json?limit=5')
      .then(res => res.json())
      .then(data => {
        const items = (data.works || []).slice(0, 5).map((w: any) => ({
          title: w.title,
          author: w.author_name?.[0] || 'Unknown',
          coverId: w.cover_i,
        }));
        setBooks(items);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="glass-card rounded-2xl p-6 shadow-glass">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Trending Today</h2>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-12 bg-slate-100 rounded" />
              <div className="flex-1">
                <div className="h-4 w-3/4 bg-slate-100 rounded mb-1" />
                <div className="h-3 w-1/2 bg-slate-100 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : books.length > 0 ? (
        <div className="space-y-2">
          {books.map((book, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-all duration-200"
            >
              {book.coverId ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.coverId}-S.jpg`}
                  alt={book.title}
                  className="w-8 h-12 object-cover rounded-md shadow-sm"
                />
              ) : (
                <div className="w-8 h-12 bg-slate-100 rounded-md flex items-center justify-center text-xs">
                  📖
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 truncate">{book.title}</p>
                <p className="text-xs text-slate-400 truncate">{book.author}</p>
              </div>
              <span className="text-xs text-slate-300 font-semibold shrink-0">#{i + 1}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400">Could not load trending books.</p>
      )}
    </div>
  );
}
