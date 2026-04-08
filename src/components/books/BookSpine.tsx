'use client';

import Link from 'next/link';
import { Book } from '@/lib/types';
import { calculateSpineWidth } from '@/lib/utils';

export default function BookSpine({ book }: { book: Book }) {
  const width = calculateSpineWidth(book.pageCount);

  return (
    <Link
      href={`/book/${book.id}`}
      className="group relative shrink-0"
      style={{ perspective: '800px' }}
    >
      <div
        className="relative rounded-sm cursor-pointer transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:rotate-y-[-8deg]"
        style={{
          width: `${width}px`,
          height: '180px',
          backgroundColor: book.coverColor,
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 12%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.08) 100%)',
          boxShadow: '2px 2px 4px rgba(0,0,0,0.2), inset -2px 0 4px rgba(0,0,0,0.1)',
          writingMode: 'vertical-rl',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="h-full flex flex-col items-center justify-center px-1 py-3 overflow-hidden">
          <span
            className="text-white font-semibold text-xs leading-tight text-center drop-shadow-sm"
            style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
          >
            {book.title.length > 25 ? book.title.slice(0, 25) + '…' : book.title}
          </span>
          {width > 35 && (
            <span
              className="text-white/70 text-[9px] mt-1 drop-shadow-sm"
              style={{ textShadow: '0 1px 1px rgba(0,0,0,0.2)' }}
            >
              {book.author.split(' ').pop()}
            </span>
          )}
        </div>

        {/* Top edge highlight */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/20 rounded-t-sm" />
      </div>
    </Link>
  );
}
