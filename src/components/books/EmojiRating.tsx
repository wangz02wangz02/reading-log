'use client';

import { EmojiVibe } from '@/lib/types';
import { EMOJI_VIBES } from '@/lib/constants';

interface EmojiRatingProps {
  selected: EmojiVibe[];
  onChange: (emojis: EmojiVibe[]) => void;
  size?: 'sm' | 'lg';
}

export default function EmojiRating({ selected, onChange, size = 'lg' }: EmojiRatingProps) {
  const toggle = (emoji: EmojiVibe) => {
    if (selected.includes(emoji)) {
      onChange(selected.filter(e => e !== emoji));
    } else {
      onChange([...selected, emoji]);
    }
  };

  return (
    <div className="flex gap-2 flex-wrap">
      {EMOJI_VIBES.map(({ emoji, label }) => {
        const isSelected = selected.includes(emoji);
        return (
          <button
            key={emoji}
            type="button"
            onClick={() => toggle(emoji)}
            title={label}
            className={`
              ${size === 'lg' ? 'text-2xl px-3 py-2' : 'text-lg px-2 py-1'}
              rounded-xl border-2 transition-all duration-200
              ${isSelected
                ? 'border-blue-500 bg-blue-50 shadow-md scale-110'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }
            `}
          >
            {emoji}
          </button>
        );
      })}
    </div>
  );
}
