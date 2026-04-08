'use client';

import { useState, useMemo } from 'react';
import { useBooks } from '@/context/BookContext';
import { BookStatus, Genre, EmojiVibe } from '@/lib/types';
import { GENRES, EMOJI_VIBES } from '@/lib/constants';
import BookCard from '@/components/books/BookCard';

type SortOption = 'title' | 'author' | 'dateAdded' | 'dateFinished';

export default function SearchPage() {
  const { state } = useBooks();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookStatus | ''>('');
  const [genreFilter, setGenreFilter] = useState<Genre | ''>('');
  const [emojiFilter, setEmojiFilter] = useState<EmojiVibe | ''>('');
  const [sortBy, setSortBy] = useState<SortOption>('dateAdded');

  const results = useMemo(() => {
    let filtered = state.books;

    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(b =>
        b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
      );
    }
    if (statusFilter) {
      filtered = filtered.filter(b => b.status === statusFilter);
    }
    if (genreFilter) {
      filtered = filtered.filter(b => b.genre === genreFilter);
    }
    if (emojiFilter) {
      filtered = filtered.filter(b => b.rating.includes(emojiFilter));
    }

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'title': return a.title.localeCompare(b.title);
        case 'author': return a.author.localeCompare(b.author);
        case 'dateAdded': return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        case 'dateFinished':
          if (!a.dateFinished) return 1;
          if (!b.dateFinished) return -1;
          return new Date(b.dateFinished).getTime() - new Date(a.dateFinished).getTime();
        default: return 0;
      }
    });
  }, [state.books, query, statusFilter, genreFilter, emojiFilter, sortBy]);

  const selectClass = "rounded-xl bg-white/60 border border-white/80 px-3 py-2 text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white outline-none backdrop-blur-sm transition-all duration-200";

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-8">Search & Filter</h1>

      {/* Search bar */}
      <div className="mb-6">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by title or author..."
          className="w-full rounded-xl bg-white/60 border border-white/80 px-5 py-3 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white outline-none text-lg backdrop-blur-sm transition-all duration-200"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as BookStatus | '')} className={selectClass}>
          <option value="">All statuses</option>
          <option value="reading">Reading</option>
          <option value="finished">Finished</option>
          <option value="want-to-read">Want to Read</option>
        </select>
        <select value={genreFilter} onChange={e => setGenreFilter(e.target.value as Genre | '')} className={selectClass}>
          <option value="">All genres</option>
          {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <select value={emojiFilter} onChange={e => setEmojiFilter(e.target.value as EmojiVibe | '')} className={selectClass}>
          <option value="">All vibes</option>
          {EMOJI_VIBES.map(({ emoji, label }) => (
            <option key={emoji} value={emoji}>{emoji} {label}</option>
          ))}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as SortOption)} className={selectClass}>
          <option value="dateAdded">Newest first</option>
          <option value="title">Title A-Z</option>
          <option value="author">Author A-Z</option>
          <option value="dateFinished">Recently finished</option>
        </select>
      </div>

      {/* Results */}
      <p className="text-sm text-slate-400 mb-4">{results.length} book{results.length !== 1 ? 's' : ''} found</p>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-5xl mb-3">🔍</p>
          <p className="text-slate-500">No books match your search.</p>
        </div>
      )}
    </div>
  );
}
