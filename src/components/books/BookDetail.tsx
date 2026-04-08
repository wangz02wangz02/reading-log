'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBooks } from '@/context/BookContext';
import { Book } from '@/lib/types';
import { STATUS_CONFIG } from '@/lib/constants';
import { formatDate, getProgressPercent } from '@/lib/utils';
import BookForm from './BookForm';

export default function BookDetail({ book }: { book: Book }) {
  const { dispatch } = useBooks();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const statusConfig = STATUS_CONFIG[book.status];
  const progress = getProgressPercent(book.currentPage, book.pageCount);

  const handleDelete = () => {
    dispatch({ type: 'DELETE_BOOK', payload: book.id });
    router.push('/shelf');
  };

  if (editing) {
    return (
      <div>
        <button
          onClick={() => setEditing(false)}
          className="text-slate-500 hover:text-slate-700 mb-6 text-sm font-medium"
        >
          ← Back to detail
        </button>
        <BookForm editBook={book} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-1">{book.title}</h1>
          <p className="text-lg text-slate-500">by {book.author}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${statusConfig.textColor} ${statusConfig.bgLight} backdrop-blur-sm`}>
            {statusConfig.label}
          </span>
        </div>
      </div>

      {/* Spine color preview */}
      <div className="flex items-center gap-4">
        <div
          className="w-3 h-20 rounded-sm"
          style={{ backgroundColor: book.coverColor }}
        />
        <div className="text-sm text-slate-500">
          <p>{book.genre} · {book.pageCount} pages</p>
          {book.dateStarted && <p>Started {formatDate(book.dateStarted)}</p>}
          {book.dateFinished && <p>Finished {formatDate(book.dateFinished)}</p>}
          <p>Added {formatDate(book.dateAdded)}</p>
        </div>
      </div>

      {/* Progress */}
      {book.status === 'reading' && book.pageCount > 0 && (
        <div className="bg-slate-50 rounded-xl p-6">
          <div className="flex justify-between text-sm text-slate-600 mb-2">
            <span>Progress</span>
            <span>{book.currentPage} / {book.pageCount} pages ({progress}%)</span>
          </div>
          <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Vibes */}
      {book.rating.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-slate-700 mb-2">Vibes</h2>
          <div className="flex gap-2">
            {book.rating.map((emoji, i) => (
              <span key={i} className="text-3xl">{emoji}</span>
            ))}
          </div>
        </div>
      )}

      {/* Mood Tags */}
      {book.moodTags.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-slate-700 mb-2">Mood Tags</h2>
          <div className="flex gap-2 flex-wrap">
            {book.moodTags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {book.notes && (
        <div>
          <h2 className="text-sm font-medium text-slate-700 mb-2">Notes</h2>
          <p className="text-slate-600 bg-slate-50 rounded-xl p-4 whitespace-pre-wrap">{book.notes}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-slate-200">
        <button
          onClick={() => setEditing(true)}
          className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-full px-7 py-3 font-semibold transition-all duration-200 shadow-lg shadow-blue-200"
        >
          Edit Book
        </button>
        {confirmDelete ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Are you sure?</span>
            <button
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white rounded-lg px-4 py-2.5 text-sm font-medium transition-colors"
            >
              Yes, delete
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-slate-500 hover:text-slate-700 text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-full px-6 py-3 font-medium transition-all duration-200"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
