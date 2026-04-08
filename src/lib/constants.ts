import { EmojiVibe, Genre, MoodTag } from './types';

export const EMOJI_VIBES: { emoji: EmojiVibe; label: string }[] = [
  { emoji: '🔥', label: 'Fire' },
  { emoji: '💤', label: 'Sleepy' },
  { emoji: '🤯', label: 'Mind-blown' },
  { emoji: '❤️', label: 'Love' },
  { emoji: '😭', label: 'Emotional' },
  { emoji: '😐', label: 'Meh' },
];

export const GENRES: Genre[] = [
  'Fiction', 'Non-Fiction', 'Fantasy', 'Sci-Fi',
  'Mystery', 'Romance', 'Thriller', 'Horror',
  'Biography', 'Self-Help', 'History', 'Poetry',
  'Philosophy', 'Science', 'Other',
];

export const MOOD_TAGS: { tag: MoodTag; label: string }[] = [
  { tag: 'cozy', label: '🧣 Cozy' },
  { tag: 'reflective', label: '🪞 Reflective' },
  { tag: 'melancholy', label: '🌧️ Melancholy' },
  { tag: 'adventure', label: '🏔️ Adventure' },
  { tag: 'upbeat', label: '☀️ Upbeat' },
  { tag: 'energetic', label: '⚡ Energetic' },
  { tag: 'mysterious', label: '🔮 Mysterious' },
  { tag: 'thrilling', label: '🎢 Thrilling' },
  { tag: 'romantic', label: '💕 Romantic' },
  { tag: 'peaceful', label: '🕊️ Peaceful' },
];

export const COVER_COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6',
  '#8b5cf6', '#ec4899', '#14b8a6', '#6366f1', '#d946ef',
  '#0891b2', '#059669', '#dc2626', '#7c3aed', '#db2777',
];

export const STATUS_CONFIG = {
  'reading': { label: 'Reading', color: 'bg-blue-500', textColor: 'text-blue-700', bgLight: 'bg-blue-50' },
  'finished': { label: 'Finished', color: 'bg-green-500', textColor: 'text-green-700', bgLight: 'bg-green-50' },
  'want-to-read': { label: 'Want to Read', color: 'bg-amber-500', textColor: 'text-amber-700', bgLight: 'bg-amber-50' },
} as const;
