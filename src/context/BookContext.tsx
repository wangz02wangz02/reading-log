'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, BookAction } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { seedBooks, seedActivities, seedGoals } from '@/lib/seed-data';

const initialState: AppState = {
  books: seedBooks,
  goals: seedGoals,
  activities: seedActivities,
};

function bookReducer(state: AppState, action: BookAction): AppState {
  switch (action.type) {
    case 'ADD_BOOK': {
      const newBook = {
        ...action.payload,
        id: generateId(),
        dateAdded: new Date().toISOString(),
      };
      const activity = {
        id: generateId(),
        bookId: newBook.id,
        bookTitle: newBook.title,
        action: 'added' as const,
        timestamp: new Date().toISOString(),
      };
      return {
        ...state,
        books: [...state.books, newBook],
        activities: [...state.activities, activity],
      };
    }
    case 'UPDATE_BOOK': {
      const oldBook = state.books.find(b => b.id === action.payload.id);
      const activities = [...state.activities];

      if (oldBook && oldBook.status !== action.payload.status) {
        activities.push({
          id: generateId(),
          bookId: action.payload.id,
          bookTitle: action.payload.title,
          action: action.payload.status === 'finished' ? 'finished' : 'started',
          timestamp: new Date().toISOString(),
          details: `Status changed to ${action.payload.status}`,
        });
      }

      return {
        ...state,
        books: state.books.map(b => b.id === action.payload.id ? action.payload : b),
        activities,
      };
    }
    case 'DELETE_BOOK':
      return {
        ...state,
        books: state.books.filter(b => b.id !== action.payload),
        activities: state.activities.filter(a => a.bookId !== action.payload),
      };
    case 'SET_GOAL': {
      const existing = state.goals.findIndex(g => g.year === action.payload.year);
      const goals = existing >= 0
        ? state.goals.map((g, i) => i === existing ? action.payload : g)
        : [...state.goals, action.payload];
      return { ...state, goals };
    }
    case 'ADD_ACTIVITY':
      return {
        ...state,
        activities: [...state.activities, {
          ...action.payload,
          id: generateId(),
          timestamp: new Date().toISOString(),
        }],
      };
    default:
      return state;
  }
}

const BookContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<BookAction>;
} | null>(null);

export function BookProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookReducer, initialState);
  return (
    <BookContext.Provider value={{ state, dispatch }}>
      {children}
    </BookContext.Provider>
  );
}

export function useBooks() {
  const context = useContext(BookContext);
  if (!context) throw new Error('useBooks must be used within BookProvider');
  return context;
}
