'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useBooks } from '@/context/BookContext';
import { WeatherData } from '@/lib/types';
import { fetchWeather, getLocation } from '@/lib/weather';
import { matchBooksToWeather, getWeatherEmoji } from '@/lib/mood-matcher';

export default function WeatherSuggestion() {
  const { state } = useBooks();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLocation()
      .then(({ lat, lon }) => fetchWeather(lat, lon))
      .then(setWeather)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="animate-pulse">
          <div className="h-5 w-48 bg-slate-100 rounded mb-3" />
          <div className="h-4 w-32 bg-slate-100 rounded" />
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const suggestions = matchBooksToWeather(state.books, weather);
  const emoji = getWeatherEmoji(weather.weatherCode);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">{emoji}</span>
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Weather Picks</h2>
          <p className="text-sm text-slate-500">
            {weather.description} · {weather.temperature}°C
          </p>
        </div>
      </div>

      {suggestions.length > 0 ? (
        <div className="space-y-2">
          <p className="text-sm text-slate-500">Perfect weather for:</p>
          {suggestions.map(book => (
            <Link
              key={book.id}
              href={`/book/${book.id}`}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <div
                className="w-2 h-8 rounded-full shrink-0"
                style={{ backgroundColor: book.coverColor }}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-700 truncate">{book.title}</p>
                <p className="text-xs text-slate-500">{book.author}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400">
          Add mood tags to your books for weather-based suggestions!
        </p>
      )}
    </div>
  );
}
