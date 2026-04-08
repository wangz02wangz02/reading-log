'use client';

import { useBooks } from '@/context/BookContext';
import BookShelf from '@/components/books/BookShelf';
import Link from 'next/link';

export default function ShelfPage() {
  const { state } = useBooks();

  const reading = state.books.filter(b => b.status === 'reading');
  const finished = state.books.filter(b => b.status === 'finished');
  const wantToRead = state.books.filter(b => b.status === 'want-to-read');

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">My Bookshelf</h1>
          <p className="text-slate-400 text-lg mt-1">{state.books.length} books in your library</p>
        </div>
        <Link
          href="/add"
          className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-full px-7 py-3 font-semibold transition-all duration-200 shadow-lg shadow-blue-200"
        >
          + Add Book
        </Link>
      </div>

      <BookShelf
        title={`Currently Reading (${reading.length})`}
        books={reading}
        emptyMessage="Pick up a book and start reading!"
      />
      <BookShelf
        title={`Finished (${finished.length})`}
        books={finished}
        emptyMessage="No finished books yet. Keep reading!"
      />
      <BookShelf
        title={`Want to Read (${wantToRead.length})`}
        books={wantToRead}
        emptyMessage="Add some books to your wishlist!"
      />
    </div>
  );
}
