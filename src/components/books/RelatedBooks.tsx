'use client';

import { useState, useEffect } from 'react';

interface GoogleBook {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    imageLinks?: { smallThumbnail?: string; thumbnail?: string };
    infoLink?: string;
  };
}

export default function RelatedBooks({ title, author }: { title: string; author: string }) {
  const [books, setBooks] = useState<GoogleBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const query = encodeURIComponent(`${title} ${author}`);
    fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=4`)
      .then(res => res.json())
      .then(data => {
        setBooks(data.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [title, author]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-16 bg-slate-100 rounded-lg" />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return <p className="text-sm text-slate-400">No related books found.</p>;
  }

  return (
    <div className="space-y-3">
      {books.map(book => (
        <a
          key={book.id}
          href={book.volumeInfo.infoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
        >
          {book.volumeInfo.imageLinks?.smallThumbnail ? (
            <img
              src={book.volumeInfo.imageLinks.smallThumbnail}
              alt={book.volumeInfo.title}
              className="w-10 h-14 object-cover rounded shadow-sm"
            />
          ) : (
            <div className="w-10 h-14 bg-slate-200 rounded flex items-center justify-center text-xs text-slate-400">
              📖
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-700 truncate group-hover:text-blue-600">
              {book.volumeInfo.title}
            </p>
            <p className="text-xs text-slate-500 truncate">
              {book.volumeInfo.authors?.join(', ') || 'Unknown author'}
            </p>
          </div>
          <span className="text-slate-300 group-hover:text-blue-400 text-sm">→</span>
        </a>
      ))}
    </div>
  );
}
