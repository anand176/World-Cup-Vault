import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Music2 } from 'lucide-react';
import { nowPlaying } from '../data/worldCupSongs';

export default function NowPlayingCard() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="animate-fade-up delay-5 absolute bottom-4 right-4 z-20 w-[270px] sm:bottom-6 sm:right-6 sm:w-72 md:bottom-8 md:right-10">
      <div className="rounded-2xl border border-white/20 bg-white/10 p-3 shadow-lg backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700">
            <Music2 size={22} strokeWidth={2} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {nowPlaying.artist} — {nowPlaying.title}
            </p>
            <p className="text-xs text-white/70">{nowPlaying.cup}</p>
          </div>
        </div>

        <div className="mt-3 h-1 rounded-full bg-white/20">
          <div className="h-1 w-[45%] rounded-full bg-blue-500" />
        </div>
        <div className="mt-1 flex justify-between text-[10px] text-white/60">
          <span>0:45</span>
          <span>-3:15</span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <button className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-blue-600 py-1.5 text-xs text-white transition-transform duration-200 hover:bg-blue-700">
            <ChevronLeft size={14} /> Prev
          </button>
          <button
            onClick={() => setLiked((v) => !v)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95"
          >
            <Heart
              size={16}
              className="text-blue-700"
              fill={liked ? 'currentColor' : 'none'}
            />
          </button>
          <button className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-blue-600 py-1.5 text-xs text-white transition-transform duration-200 hover:bg-blue-700">
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
