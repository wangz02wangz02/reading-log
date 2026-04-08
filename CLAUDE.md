# Reading Log

A personal reading tracker built with Next.js, TypeScript, and Tailwind CSS.

## Project Overview
Track books you're reading, have finished, or want to read. Features emoji-based ratings, a skeuomorphic bookshelf view, weather-based book suggestions, and reading goal tracking.

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- React Context + useReducer for state (client-side only, no database)

## Pages
1. `/` — Dashboard (currently reading, goal progress, weather suggestions, recent activity)
2. `/add` — Add a new book with emoji ratings and mood tags
3. `/shelf` — Visual bookshelf with book spines on wooden shelves
4. `/book/[id]` — Book detail page with related books from Google Books API
5. `/stats` — Reading statistics (status breakdown, emoji usage, genre distribution)
6. `/search` — Search and filter books by title, author, status, genre
7. `/goals` — Set and track yearly reading goals
8. `/timeline` — Chronological activity log

## Data Model
- **Book**: title, author, status, emoji ratings, notes, genre, page count, dates, mood tags, cover color
- **ReadingGoal**: year + target number of books
- **ActivityEntry**: logged automatically when books are added/updated/finished

## Style
- Clean & modern: white backgrounds, slate gray text, blue accents
- Inter font via next/font/google
- Skeuomorphic bookshelf with CSS gradients for wood texture
- Emoji vibes for ratings: 🔥 💤 🤯 ❤️ 😭 😐

## Key Patterns
- All state managed via `BookContext` (src/context/BookContext.tsx)
- Types defined in `src/lib/types.ts`
- Seed data loaded on startup for demo purposes
- Weather via Open-Meteo API (no key needed)
- Related books via Google Books API (no key needed)
