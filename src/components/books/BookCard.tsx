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
      className="glass-card rounded-2xl p-5 hover:shadow-card-hover transition-all duration-300 group hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-1.5 h-16 rounded-full shrink-0 mt-0.5"
          style={{ backgroundColor: book.coverColor }}
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">{book.author}</p>

          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusConfig.textColor} ${statusConfig.bgLight}`}>
              {statusConfig.label}
            </span>
            <span className="text-xs text-slate-400">{book.genre}</span>
            {book.rating.length > 0 && (
              <span className="text-sm">{book.rating.join('')}</span>
            )}
          </div>

          {book.status === 'reading' && book.pageCount > 0 && (
            <div className="mt-3 flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs text-slate-400 tabular-nums">{progress}%</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
