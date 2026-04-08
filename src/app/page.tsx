import CurrentlyReading from '@/components/dashboard/CurrentlyReading';
import GoalProgress from '@/components/dashboard/GoalProgress';
import RecentActivity from '@/components/dashboard/RecentActivity';
import WeatherSuggestion from '@/components/dashboard/WeatherSuggestion';
import BookNews from '@/components/dashboard/BookNews';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Welcome back</h1>
          <p className="text-slate-500 mt-1">Here&apos;s your reading overview.</p>
        </div>
        <Link
          href="/add"
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-6 py-2.5 font-medium transition-colors"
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
