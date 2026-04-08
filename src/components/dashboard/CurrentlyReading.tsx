'use client';

import Link from 'next/link';
import { useBooks } from '@/context/BookContext';
import { getProgressPercent } from '@/lib/utils';

export default function CurrentlyReading() {
  const { state } = useBooks();
  const reading = state.books.filter(b => b.status === 'reading');

  if (reading.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-6 shadow-glass">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Currently Reading</h2>
        <p className="text-slate-400 text-sm">No books in progress. <Link href="/add" className="text-blue-500 hover:text-blue-600">Add one!</Link></p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-6 shadow-glass">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Currently Reading</h2>
      <div className="space-y-3">
        {reading.map(book => {
          const progress = getProgressPercent(book.currentPage, book.pageCount);
          return (
            <Link
              key={book.id}
              href={`/book/${book.id}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-white/50 hover:bg-white/80 transition-all duration-200 group hover:shadow-md"
            >
              <div
                className="w-1.5 h-14 rounded-full shrink-0"
                style={{ backgroundColor: book.coverColor }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                  {book.title}
                </p>
                <p className="text-sm text-slate-400">{book.author}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 shrink-0 tabular-nums">
                    {book.currentPage}/{book.pageCount}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
