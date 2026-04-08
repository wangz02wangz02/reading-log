'use client';

import Link from 'next/link';
import { useBooks } from '@/context/BookContext';
import { getProgressPercent } from '@/lib/utils';

export default function CurrentlyReading() {
  const { state } = useBooks();
  const reading = state.books.filter(b => b.status === 'reading');

  if (reading.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Currently Reading</h2>
        <p className="text-slate-400 text-sm">No books in progress. <Link href="/add" className="text-blue-500 hover:text-blue-600">Add one!</Link></p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Currently Reading</h2>
      <div className="space-y-4">
        {reading.map(book => {
          const progress = getProgressPercent(book.currentPage, book.pageCount);
          return (
            <Link
              key={book.id}
              href={`/book/${book.id}`}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
            >
              <div
                className="w-2 h-14 rounded-full shrink-0"
                style={{ backgroundColor: book.coverColor }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-800 truncate group-hover:text-blue-600">
                  {book.title}
                </p>
                <p className="text-sm text-slate-500">{book.author}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">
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
