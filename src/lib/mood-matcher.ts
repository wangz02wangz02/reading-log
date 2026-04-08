import { Book, MoodTag, WeatherData } from './types';

const WEATHER_MOOD_MAP: Record<string, MoodTag[]> = {
  clear: ['adventure', 'upbeat', 'energetic'],
  cloudy: ['peaceful', 'romantic', 'reflective'],
  fog: ['mysterious', 'reflective'],
  rain: ['cozy', 'reflective', 'melancholy'],
  snow: ['cozy', 'peaceful'],
  storm: ['thrilling', 'mysterious'],
};

function getWeatherCategory(code: number): string {
  if (code <= 1) return 'clear';
  if (code <= 3) return 'cloudy';
  if (code <= 48) return 'fog';
  if (code <= 67 || (code >= 80 && code <= 82)) return 'rain';
  if (code <= 77 || (code >= 85 && code <= 86)) return 'snow';
  if (code >= 95) return 'storm';
  return 'cloudy';
}

export function getWeatherEmoji(code: number): string {
  const cat = getWeatherCategory(code);
  const emojis: Record<string, string> = {
    clear: '☀️',
    cloudy: '☁️',
    fog: '🌫️',
    rain: '🌧️',
    snow: '❄️',
    storm: '⛈️',
  };
  return emojis[cat] || '🌤️';
}

export function getWeatherMoods(weather: WeatherData): MoodTag[] {
  const category = getWeatherCategory(weather.weatherCode);
  return WEATHER_MOOD_MAP[category] || ['peaceful'];
}

export function matchBooksToWeather(books: Book[], weather: WeatherData): Book[] {
  const moods = getWeatherMoods(weather);
  const scored = books
    .map(book => {
      const matchCount = book.moodTags.filter(tag => moods.includes(tag)).length;
      return { book, matchCount };
    })
    .filter(({ matchCount }) => matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount);

  return scored.slice(0, 3).map(({ book }) => book);
}
