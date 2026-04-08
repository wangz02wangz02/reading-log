'use client';

import { use } from 'react';
import { useBooks } from '@/context/BookContext';
import BookDetail from '@/components/books/BookDetail';
import RelatedBooks from '@/components/books/RelatedBooks';
import Link from 'next/link';

export default function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { state } = useBooks();
  const book = state.books.find(b => b.id === id);

  if (!book) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-6xl mb-4">📖</p>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Book not found</h1>
        <p className="text-slate-500 mb-6">This book doesn&apos;t exist in your library.</p>
        <Link
          href="/shelf"
          className="text-blue-500 hover:text-blue-600 font-medium"
        >
          ← Back to shelf
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Link
        href="/shelf"
        className="text-slate-500 hover:text-slate-700 text-sm font-medium mb-6 inline-block"
      >
        ← Back to shelf
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <BookDetail book={book} />
          </div>
        </div>

        <div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
            <h2 className="text-sm font-semibold text-slate-800 mb-4">Related Books</h2>
            <RelatedBooks title={book.title} author={book.author} />
          </div>
        </div>
      </div>
    </div>
  );
}
