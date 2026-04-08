'use client';

import { Book } from '@/lib/types';
import BookSpine from './BookSpine';

interface BookShelfProps {
  title: string;
  books: Book[];
  emptyMessage?: string;
}

export default function BookShelf({ title, books, emptyMessage }: BookShelfProps) {
  return (
    <div className="mb-10">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">{title}</h2>

      <div className="relative">
        {/* Wall background */}
        <div
          className="rounded-xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #f5f0e8 0%, #ebe5d9 100%)',
          }}
        >
          {/* Shelf content area */}
          <div className="relative px-6 pt-6 pb-0 min-h-[230px]">
            {books.length > 0 ? (
              <div className="flex items-end gap-1.5 pb-4 overflow-x-auto">
                {books.map(book => (
                  <BookSpine key={book.id} book={book} />
                ))}
              </div>
            ) : (
              <div className="flex items-end pb-6">
                <p className="text-sm text-slate-400 italic">{emptyMessage || 'Empty shelf'}</p>
              </div>
            )}
          </div>

          {/* Wooden shelf plank */}
          <div
            className="h-5 relative"
            style={{
              background: 'linear-gradient(to bottom, #8B6914 0%, #6B4E0A 40%, #4A350A 100%)',
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            }}
          >
            {/* Wood grain lines */}
            <div className="absolute inset-0 opacity-10">
              <div className="h-[1px] bg-black/20 mt-1 mx-4" />
              <div className="h-[1px] bg-white/10 mt-1.5 mx-8" />
              <div className="h-[1px] bg-black/10 mt-1 mx-6" />
            </div>
          </div>

          {/* Shelf shadow on the wall below */}
          <div
            className="h-3"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
