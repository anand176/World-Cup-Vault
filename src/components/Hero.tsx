import { useCallback, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Clock3,
  Headphones,
  MapPin,
  Music2,
  Play,
  Search,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import GlobeCanvas from './GlobeCanvas';
import ProgressRing from './ProgressRing';
import SidebarNav from './SidebarNav';
import TournamentPanel from './TournamentPanel';
import { barHeights, getPrimaryTrack, worldCupSongs } from '../data/worldCupSongs';

function formatCompact(value: number) {
  return Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

export default function Hero() {
  const [selectedYear, setSelectedYear] = useState(2022);
  const [selectedTrackIndex, setSelectedTrackIndex] = useState(0);
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());
  const [panelTab, setPanelTab] = useState<'song' | 'tournament'>('song');

  const selectedTournament =
    worldCupSongs.find((tournament) => tournament.year === selectedYear) ?? worldCupSongs[0];
  const selectedTrack =
    selectedTournament.tracks[selectedTrackIndex] ?? getPrimaryTrack(selectedTournament);
  const favoriteId = `${selectedTournament.year}-${selectedTrack.title}`;
  const totalStreams = worldCupSongs.reduce(
    (total, tournament) =>
      total + tournament.tracks.reduce((trackTotal, track) => trackTotal + track.streams, 0),
    0,
  );
  const { maxListeners, maxStreams } = useMemo(() => {
    const allTracks = worldCupSongs.flatMap((tournament) => tournament.tracks);
    return {
      maxListeners: Math.max(...allTracks.map((track) => track.listeners)),
      maxStreams: Math.max(...allTracks.map((track) => track.streams)),
    };
  }, []);
  const filteredTournaments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return worldCupSongs;
    }

    return worldCupSongs.filter((tournament) =>
      [
        tournament.year,
        tournament.host,
        tournament.city,
        ...tournament.tracks.flatMap((track) => [
          track.title,
          track.artist,
          track.theme,
          track.description,
        ]),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  const activeYears = useMemo(
    () => new Set(filteredTournaments.map((tournament) => tournament.year)),
    [filteredTournaments],
  );

  const selectYear = useCallback((year: number) => {
    setSelectedYear(year);
    setSelectedTrackIndex(0);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((current) => {
      const next = new Set(current);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  return (
    <div className="worldcup-shell relative flex min-h-screen bg-[#070a11] text-white">
      <SidebarNav onHome={() => selectYear(worldCupSongs[0].year)} />

      <div className="flex min-w-0 flex-1 flex-col lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="relative z-30 flex flex-wrap items-center justify-between gap-3 px-5 py-5 lg:px-8">
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">
                World Cup <span className="text-white/15">/</span> Anthems
                <span className="text-white/15">/</span>
                <span className="text-blue-300">{selectedTournament.year}</span>
              </p>
              <h1 className="mt-1 flex items-center gap-2 text-lg font-black tracking-tight sm:text-xl">
                <Trophy size={16} className="text-yellow-300" />
                World Cup <span className="text-yellow-300">Anthems</span>
              </h1>
            </div>

            <label className="flat-panel hidden w-full max-w-md items-center gap-3 rounded-full px-4 py-2 text-sm text-white/60 md:flex">
              <Search size={15} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by year, artist, song or host..."
                className="w-full bg-transparent text-white outline-none placeholder:text-white/45"
              />
            </label>

            <div className="flex items-center gap-2">
              <span className="stat-pill stat-pill-blue">
                <Play size={12} /> {formatCompact(totalStreams)} streams
              </span>
              <button className="stat-pill stat-pill-amber">
                <Star size={12} fill={favorites.size ? 'currentColor' : 'none'} />
                Favorites {favorites.size}
              </button>
            </div>
          </header>

          <main className="relative z-20 flex flex-1 flex-col gap-5 px-5 pb-5 lg:px-8">
            <label className="flat-panel flex items-center gap-3 rounded-full px-4 py-3 text-sm text-white/60 md:hidden">
              <Search size={15} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search songs..."
                className="w-full bg-transparent text-white outline-none placeholder:text-white/45"
              />
            </label>

            <div className="flat-panel relative flex min-h-[560px] flex-1 items-center justify-center overflow-hidden rounded-3xl">
              <GlobeCanvas
                tournaments={worldCupSongs}
                selectedYear={selectedTournament.year}
                activeYears={activeYears}
                onSelectYear={selectYear}
              />

              <div className="glass-card absolute left-5 top-5 w-40 rounded-2xl p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Tournaments
                </p>
                <p className="mt-1 font-mono text-2xl font-black tabular-nums">
                  {worldCupSongs.length}
                </p>
                <div className="sparkline mt-2">
                  {barHeights.map((h, i) => (
                    <div key={i} className="sparkline-bar" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>

              <div className="glass-card absolute right-5 top-5 w-44 rounded-2xl p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Total Streams
                </p>
                <p className="mt-1 font-mono text-2xl font-black tabular-nums">
                  {formatCompact(totalStreams)}
                </p>
                <span className="stat-pill stat-pill-green mt-2">
                  <ArrowUpRight size={12} /> all-time
                </span>
              </div>

              <div className="glass-card absolute bottom-5 left-5 w-64 rounded-2xl p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Now Playing
                </p>
                <p className="mt-1 truncate text-sm font-bold text-white">
                  {selectedTrack.title}
                </p>
                <p className="truncate text-xs text-white/50">{selectedTrack.artist}</p>
                <p className="mt-2 font-mono text-xs tabular-nums text-blue-300">
                  {selectedTrackIndex + 1} / {selectedTournament.tracks.length} songs
                </p>
              </div>

              <div className="glass-card absolute bottom-5 right-5 flex gap-4 rounded-2xl p-3">
                <ProgressRing
                  percent={(selectedTrack.listeners / maxListeners) * 100}
                  label="Listeners"
                  color="#38bdf8"
                />
                <ProgressRing
                  percent={(selectedTrack.streams / maxStreams) * 100}
                  label="Streams"
                  color="#facc15"
                />
              </div>
            </div>

            <div className="flat-panel timeline-panel mx-auto w-full max-w-3xl rounded-3xl p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-white/45">
                  Tournament Timeline
                </p>
                <p className="text-xs font-bold text-yellow-300">
                  {selectedTournament.year} / {selectedTournament.tracks.length} songs
                </p>
              </div>
              <div className="timeline-track">
                {worldCupSongs.map((tournament) => {
                  const isSelected = tournament.year === selectedTournament.year;
                  const isSearchMatch = activeYears.has(tournament.year);

                  return (
                    <button
                      key={tournament.year}
                      onClick={() => selectYear(tournament.year)}
                      className={`timeline-node ${isSelected ? 'is-selected' : ''} ${
                        isSearchMatch ? '' : 'is-muted'
                      }`}
                      aria-label={`Select ${tournament.year}`}
                    >
                      <span className="timeline-dot" />
                      <span className="timeline-year">{String(tournament.year).slice(2)}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-white/35">
                Drag to rotate - Scroll to zoom - Click a node
              </p>
            </div>
          </main>
        </div>

        <aside className="flat-panel m-5 mt-0 w-full shrink-0 rounded-3xl p-5 lg:mt-5 lg:w-[360px] lg:self-start">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-blue-300">
                FIFA World Cup // {selectedTournament.year}
              </p>
              {panelTab === 'song' ? (
                <>
                  <h2 className="mt-2 text-3xl font-black leading-none tracking-tight">
                    {selectedTrack.title}
                  </h2>
                  <p className="mt-2 text-sm font-bold text-yellow-300">{selectedTrack.artist}</p>
                </>
              ) : (
                <h2 className="mt-2 text-3xl font-black leading-none tracking-tight">
                  Tournament Result
                </h2>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => toggleFavorite(favoriteId)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:text-yellow-300"
                aria-label="Toggle favorite"
              >
                <Star
                  size={17}
                  fill={favorites.has(favoriteId) ? 'currentColor' : 'none'}
                />
              </button>
              <button
                onClick={() => setQuery('')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:text-white"
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          <div className="mb-4 flex gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-xs">
            <button
              onClick={() => setPanelTab('song')}
              className={`flex-1 rounded-full py-1.5 font-bold transition ${
                panelTab === 'song' ? 'bg-blue-600 text-white' : 'text-white/50'
              }`}
            >
              Song
            </button>
            <button
              onClick={() => setPanelTab('tournament')}
              className={`flex-1 rounded-full py-1.5 font-bold transition ${
                panelTab === 'tournament' ? 'bg-blue-600 text-white' : 'text-white/50'
              }`}
            >
              Tournament
            </button>
          </div>

          {panelTab === 'song' ? (
            <>
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="song-chip">
                  <MapPin size={13} /> {selectedTournament.host} - {selectedTournament.city}
                </span>
                <span className="song-chip">
                  <Clock3 size={13} /> {selectedTrack.duration}
                </span>
                <span className="song-chip">
                  <Music2 size={13} /> {selectedTrack.theme}
                </span>
              </div>

              <div className="video-card">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selectedTrack.youtubeId}`}
                  title={`${selectedTrack.artist} - ${selectedTrack.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="song-list mt-4">
                {selectedTournament.tracks.map((track, index) => (
                  <button
                    key={`${selectedTournament.year}-${track.title}`}
                    onClick={() => setSelectedTrackIndex(index)}
                    className={`song-list-item ${index === selectedTrackIndex ? 'is-selected' : ''}`}
                  >
                    <span>
                      <span className="block truncate text-sm font-bold">{track.title}</span>
                      <span className="block truncate text-xs text-white/45">{track.artist}</span>
                    </span>
                    <span className="text-xs text-yellow-300">{track.duration}</span>
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="flat-panel rounded-2xl p-3">
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
                    <Headphones size={13} /> Listeners
                  </p>
                  <p className="mt-1 font-mono text-2xl font-black tabular-nums">
                    {formatCompact(selectedTrack.listeners)}
                  </p>
                </div>
                <div className="flat-panel rounded-2xl p-3">
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
                    <Play size={13} /> Streams
                  </p>
                  <p className="mt-1 font-mono text-2xl font-black tabular-nums">
                    {formatCompact(selectedTrack.streams)}
                  </p>
                </div>
              </div>

              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.42em] text-white/35">
                Description
              </p>
              <p className="mt-2 text-sm leading-6 text-white/70">{selectedTrack.description}</p>
            </>
          ) : (
            <TournamentPanel year={selectedTournament.year} />
          )}
        </aside>
      </div>
    </div>
  );
}
