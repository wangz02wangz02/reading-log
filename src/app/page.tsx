import CurrentlyReading from '@/components/dashboard/CurrentlyReading';
import GoalProgress from '@/components/dashboard/GoalProgress';
import RecentActivity from '@/components/dashboard/RecentActivity';
import WeatherSuggestion from '@/components/dashboard/WeatherSuggestion';
import BookNews from '@/components/dashboard/BookNews';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Welcome back
          </h1>
          <p className="text-slate-400 mt-2 text-lg">Here&apos;s your reading overview.</p>
        </div>
        <Link
          href="/add"
          className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-full px-7 py-3 font-semibold transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 hover:-translate-y-0.5"
        >
          + Add Book
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <CurrentlyReading />
          <RecentActivity />
        </div>
        <div className="space-y-6">
          <GoalProgress />
          <WeatherSuggestion />
          <BookNews />
        </div>
      </div>
    </div>
  );
}
