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
          <h1 className="text-3xl font-bold text-slate-800">My Bookshelf</h1>
          <p className="text-slate-500 mt-1">{state.books.length} books in your library</p>
        </div>
        <Link
          href="/add"
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-6 py-2.5 font-medium transition-colors"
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
