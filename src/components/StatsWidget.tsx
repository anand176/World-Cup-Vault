import { currentTrending, barHeights } from '../data/worldCupSongs';

export default function StatsWidget() {
  return (
    <div className="animate-fade-up delay-5 absolute bottom-4 left-4 z-20 w-[280px] sm:bottom-6 sm:left-6 sm:w-80 md:bottom-8 md:left-10">
      <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/70 sm:text-sm">
          Right Now Trending
        </p>
        <p className="mt-2 text-sm font-bold text-white sm:text-base">
          {currentTrending.artist} — {currentTrending.title} ({currentTrending.year})
        </p>
        <p className="mt-1 text-xs text-white/70">
          {(currentTrending.listeners / 1e6).toFixed(1)}M listeners globally
        </p>

        <div className="mt-3 flex h-6 items-end gap-1">
          {barHeights.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-blue-500"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="mt-3 flex gap-2">
          <button className="flex-1 rounded-lg bg-blue-600 py-1.5 text-xs text-white transition-transform duration-200 hover:bg-blue-700">
            Previous
          </button>
          <button className="flex-1 rounded-lg bg-blue-600 py-1.5 text-xs text-white transition-transform duration-200 hover:bg-blue-700">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
