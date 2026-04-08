export type EmojiVibe = '🔥' | '💤' | '🤯' | '❤️' | '😭' | '😐';

export type BookStatus = 'reading' | 'finished' | 'want-to-read';

export type MoodTag =
  | 'cozy' | 'reflective' | 'melancholy'
  | 'adventure' | 'upbeat' | 'energetic'
  | 'mysterious' | 'thrilling'
  | 'romantic' | 'peaceful';

export type Genre =
  | 'Fiction' | 'Non-Fiction' | 'Fantasy' | 'Sci-Fi'
  | 'Mystery' | 'Romance' | 'Thriller' | 'Horror'
  | 'Biography' | 'Self-Help' | 'History' | 'Poetry'
  | 'Philosophy' | 'Science' | 'Other';

export interface Book {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
  rating: EmojiVibe[];
  notes: string;
  genre: Genre;
  pageCount: number;
  currentPage: number;
  dateStarted: string | null;
  dateFinished: string | null;
  dateAdded: string;
  moodTags: MoodTag[];
  coverColor: string;
}

export interface ReadingGoal {
  year: number;
  targetBooks: number;
}

export interface ActivityEntry {
  id: string;
  bookId: string;
  bookTitle: string;
  action: 'added' | 'started' | 'finished' | 'updated' | 'rated';
  timestamp: string;
  details?: string;
}

export interface WeatherData {
  temperature: number;
  weatherCode: number;
  description: string;
  isDay: boolean;
}

export interface AppState {
  books: Book[];
  goals: ReadingGoal[];
  activities: ActivityEntry[];
}

export type BookAction =
  | { type: 'ADD_BOOK'; payload: Omit<Book, 'id' | 'dateAdded'> }
  | { type: 'UPDATE_BOOK'; payload: Book }
  | { type: 'DELETE_BOOK'; payload: string }
  | { type: 'SET_GOAL'; payload: ReadingGoal }
  | { type: 'ADD_ACTIVITY'; payload: Omit<ActivityEntry, 'id' | 'timestamp'> };
