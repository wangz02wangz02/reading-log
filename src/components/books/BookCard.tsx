'use client';

import Link from 'next/link';
import { Book } from '@/lib/types';
import { STATUS_CONFIG } from '@/lib/constants';
import { getProgressPercent } from '@/lib/utils';

export default function BookCard({ book }: { book: Book }) {
  const statusConfig = STATUS_CONFIG[book.status];
  const progress = getProgressPercent(book.currentPage, book.pageCount);

  return (
    <Link
      href={`/book/${book.id}`}
      className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-card-hover transition-all duration-200 group"
    >
      <div className="flex items-start gap-4">
        {/* Color stripe */}
        <div
          className="w-2 h-16 rounded-full shrink-0 mt-0.5"
          style={{ backgroundColor: book.coverColor }}
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-800 truncate group-hover:text-blue-600">
            {book.title}
          </h3>
          <p className="text-sm text-slate-500 mt-0.5">{book.author}</p>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig.textColor} ${statusConfig.bgLight}`}>
              {statusConfig.label}
            </span>
            <span className="text-xs text-slate-400">{book.genre}</span>
            {book.rating.length > 0 && (
              <span className="text-sm">{book.rating.join('')}</span>
            )}
          </div>

          {book.status === 'reading' && book.pageCount > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs text-slate-400">{progress}%</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
