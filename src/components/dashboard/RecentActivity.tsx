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
      <div className="glass-card rounded-2xl p-6 shadow-glass">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Recent Activity</h2>
        <p className="text-slate-400 text-sm">No activity yet.</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-6 shadow-glass">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-800">Recent Activity</h2>
        <Link href="/timeline" className="text-sm text-blue-500 hover:text-blue-600 font-medium">
          View all →
        </Link>
      </div>
      <div className="space-y-2">
        {recent.map(activity => (
          <Link
            key={activity.id}
            href={`/book/${activity.bookId}`}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-all duration-200"
          >
            <span className="text-lg">{ACTION_ICONS[activity.action] || '📖'}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-700 truncate">
                <span className="font-semibold">{activity.bookTitle}</span>
                {' · '}
                <span className="text-slate-400">{activity.action}</span>
              </p>
            </div>
            <span className="text-xs text-slate-400 shrink-0 tabular-nums">
              {formatRelativeTime(activity.timestamp)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
