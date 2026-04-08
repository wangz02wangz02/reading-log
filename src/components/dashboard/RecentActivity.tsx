'use client';

import Link from 'next/link';
import { useBooks } from '@/context/BookContext';
import { formatRelativeTime } from '@/lib/utils';

const ACTION_ICONS: Record<string, string> = {
  added: '📥',
  started: '▶️',
  finished: '✅',
  updated: '✏️',
  rated: '⭐',
};

export default function RecentActivity() {
  const { state } = useBooks();
  const recent = [...state.activities]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  if (recent.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Recent Activity</h2>
        <p className="text-slate-400 text-sm">No activity yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800">Recent Activity</h2>
        <Link href="/timeline" className="text-sm text-blue-500 hover:text-blue-600">
          View all →
        </Link>
      </div>
      <div className="space-y-3">
        {recent.map(activity => (
          <Link
            key={activity.id}
            href={`/book/${activity.bookId}`}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <span className="text-lg">{ACTION_ICONS[activity.action] || '📖'}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-700 truncate">
                <span className="font-medium">{activity.bookTitle}</span>
                {' · '}
                <span className="text-slate-500">{activity.action}</span>
              </p>
            </div>
            <span className="text-xs text-slate-400 shrink-0">
              {formatRelativeTime(activity.timestamp)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
