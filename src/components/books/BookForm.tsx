'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBooks } from '@/context/BookContext';
import { Book, BookStatus, Genre, MoodTag, EmojiVibe } from '@/lib/types';
import { GENRES, MOOD_TAGS, COVER_COLORS } from '@/lib/constants';
import EmojiRating from './EmojiRating';

interface BookFormProps {
  editBook?: Book;
}

export default function BookForm({ editBook }: BookFormProps) {
  const { dispatch } = useBooks();
  const router = useRouter();

  const [title, setTitle] = useState(editBook?.title ?? '');
  const [author, setAuthor] = useState(editBook?.author ?? '');
  const [status, setStatus] = useState<BookStatus>(editBook?.status ?? 'want-to-read');
  const [genre, setGenre] = useState<Genre>(editBook?.genre ?? 'Fiction');
  const [pageCount, setPageCount] = useState(editBook?.pageCount ?? 0);
  const [currentPage, setCurrentPage] = useState(editBook?.currentPage ?? 0);
  const [dateStarted, setDateStarted] = useState(editBook?.dateStarted ?? '');
  const [dateFinished, setDateFinished] = useState(editBook?.dateFinished ?? '');
  const [rating, setRating] = useState<EmojiVibe[]>(editBook?.rating ?? []);
  const [notes, setNotes] = useState(editBook?.notes ?? '');
  const [moodTags, setMoodTags] = useState<MoodTag[]>(editBook?.moodTags ?? []);
  const [coverColor, setCoverColor] = useState(
    editBook?.coverColor ?? COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)]
  );

  const toggleMood = (tag: MoodTag) => {
    setMoodTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const bookData = {
      title: title.trim(),
      author: author.trim(),
      status,
      genre,
      pageCount,
      currentPage: status === 'finished' ? pageCount : currentPage,
      dateStarted: dateStarted || null,
      dateFinished: dateFinished || null,
      rating,
      notes,
      moodTags,
      coverColor,
    };

    if (editBook) {
      dispatch({
        type: 'UPDATE_BOOK',
        payload: { ...bookData, id: editBook.id, dateAdded: editBook.dateAdded },
      });
      router.push(`/book/${editBook.id}`);
    } else {
      dispatch({ type: 'ADD_BOOK', payload: bookData });
      router.push('/shelf');
    }
  };

  const inputClass = "w-full border border-slate-200/80 rounded-xl px-4 py-2.5 text-slate-800 bg-white/60 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 focus:bg-white outline-none transition-all duration-200";
  const labelClass = "block text-sm font-semibold text-slate-600 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Title *</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className={inputClass}
            placeholder="Enter book title"
            required
          />
        </div>
        <div>
          <label className={labelClass}>Author *</label>
          <input
            type="text"
            value={author}
            onChange={e => setAuthor(e.target.value)}
            className={inputClass}
            placeholder="Enter author name"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className={labelClass}>Status</label>
          <select
            value={status}
            onChange={e => setStatus(e.target.value as BookStatus)}
            className={inputClass}
          >
            <option value="want-to-read">Want to Read</option>
            <option value="reading">Reading</option>
            <option value="finished">Finished</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Genre</label>
          <select
            value={genre}
            onChange={e => setGenre(e.target.value as Genre)}
            className={inputClass}
          >
            {GENRES.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Spine Color</label>
          <div className="flex gap-2 flex-wrap mt-1">
            {COVER_COLORS.map(color => (
              <button
                key={color}
                type="button"
                onClick={() => setCoverColor(color)}
                className={`w-8 h-8 rounded-full border-2 transition-transform ${
                  coverColor === color ? 'border-slate-800 scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Total Pages</label>
          <input
            type="number"
            value={pageCount || ''}
            onChange={e => setPageCount(Number(e.target.value))}
            className={inputClass}
            placeholder="0"
            min={0}
          />
        </div>
        {status === 'reading' && (
          <div>
            <label className={labelClass}>Current Page</label>
            <input
              type="number"
              value={currentPage || ''}
              onChange={e => setCurrentPage(Number(e.target.value))}
              className={inputClass}
              placeholder="0"
              min={0}
              max={pageCount}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(status === 'reading' || status === 'finished') && (
          <div>
            <label className={labelClass}>Date Started</label>
            <input
              type="date"
              value={dateStarted}
              onChange={e => setDateStarted(e.target.value)}
              className={inputClass}
            />
          </div>
        )}
        {status === 'finished' && (
          <div>
            <label className={labelClass}>Date Finished</label>
            <input
              type="date"
              value={dateFinished}
              onChange={e => setDateFinished(e.target.value)}
              className={inputClass}
            />
          </div>
        )}
      </div>

      <div>
        <label className={labelClass}>Vibe Rating</label>
        <p className="text-xs text-slate-500 mb-2">Select all that apply</p>
        <EmojiRating selected={rating} onChange={setRating} />
      </div>

      <div>
        <label className={labelClass}>Mood Tags</label>
        <p className="text-xs text-slate-500 mb-2">Used for weather-based suggestions</p>
        <div className="flex gap-2 flex-wrap">
          {MOOD_TAGS.map(({ tag, label }) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleMood(tag)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                moodTags.includes(tag)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>Notes</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          className={`${inputClass} min-h-[100px] resize-y`}
          placeholder="Your thoughts on the book..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-full px-8 py-2.5 font-semibold transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-xl"
        >
          {editBook ? 'Save Changes' : 'Add Book'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="bg-white/60 border border-slate-200/80 text-slate-600 hover:bg-white rounded-full px-8 py-2.5 font-semibold transition-all duration-200"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
