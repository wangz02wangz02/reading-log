'use client';

import Link from 'next/link';
import { useBooks } from '@/context/BookContext';
import { formatDate } from '@/lib/utils';

const ACTION_CONFIG: Record<string, { icon: string; color: string; label: string }> = {
  added: { icon: '📥', color: 'bg-slate-400', label: 'Added to library' },
  started: { icon: '▶️', color: 'bg-blue-500', label: 'Started reading' },
  finished: { icon: '✅', color: 'bg-green-500', label: 'Finished reading' },
  updated: { icon: '✏️', color: 'bg-amber-500', label: 'Updated' },
  rated: { icon: '⭐', color: 'bg-purple-500', label: 'Rated' },
};

function groupByDate(activities: { timestamp: string }[]): Map<string, typeof activities> {
  const groups = new Map<string, typeof activities>();
  activities.forEach(a => {
    const dateKey = new Date(a.timestamp).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const existing = groups.get(dateKey) || [];
    existing.push(a);
    groups.set(dateKey, existing);
  });
  return groups;
}

export default function TimelinePage() {
  const { state } = useBooks();
  const sorted = [...state.activities].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  const grouped = groupByDate(sorted);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-8">Timeline</h1>

      {sorted.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-3">📅</p>
          <p className="text-slate-500">No activity yet. Add some books to get started!</p>
        </div>
      ) : (
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-slate-200" />

          <div className="space-y-8">
            {Array.from(grouped.entries()).map(([dateLabel, activities]) => (
              <div key={dateLabel}>
                <h2 className="text-sm font-semibold text-slate-500 mb-4 pl-12">{dateLabel}</h2>
                <div className="space-y-4">
                  {activities.map((activity: any) => {
                    const config = ACTION_CONFIG[activity.action] || ACTION_CONFIG.added;
                    return (
                      <div key={activity.id} className="relative flex items-start gap-4">
                        {/* Dot */}
                        <div className={`relative z-10 w-10 h-10 rounded-full ${config.color} flex items-center justify-center text-lg shadow-sm shrink-0`}>
                          {config.icon}
                        </div>

                        {/* Content */}
                        <div className="flex-1 glass-card rounded-2xl p-4 min-w-0 shadow-glass">
                          <Link
                            href={`/book/${activity.bookId}`}
                            className="font-medium text-slate-800 hover:text-blue-600"
                          >
                            {activity.bookTitle}
                          </Link>
                          <p className="text-sm text-slate-500 mt-0.5">
                            {config.label}
                            {activity.details && ` · ${activity.details}`}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {new Date(activity.timestamp).toLocaleTimeString('en-US', {
                              hour: 'numeric',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
