import { Medal, Trophy } from 'lucide-react';
import {
  AWARD_LABELS,
  formatMatchScore,
  getMatchesByRound,
  getTournamentHistory,
  type AwardKey,
} from '../data/worldCupHistory';

interface TournamentPanelProps {
  year: number;
}

const AWARD_ORDER: AwardKey[] = [
  'goldenBall',
  'silverBall',
  'bronzeBall',
  'goldenBoot',
  'silverBoot',
  'bronzeBoot',
  'goldenGlove',
  'bestYoungPlayer',
];

export default function TournamentPanel({ year }: TournamentPanelProps) {
  const tournament = getTournamentHistory(year);

  if (!tournament) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/60">
        Tournament data for {year} isn&apos;t available yet.
      </div>
    );
  }

  const roundGroups = getMatchesByRound(tournament);
  const awards = AWARD_ORDER.filter((key) => tournament.awards[key]?.length);

  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-yellow-300/20 bg-yellow-300/5 p-3 text-center">
          <Trophy className="mx-auto text-yellow-300" size={16} />
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/45">Winner</p>
          <p className="mt-1 text-xs font-bold text-white">{tournament.winner ?? '—'}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
          <Medal className="mx-auto text-white/50" size={16} />
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/45">Runner-up</p>
          <p className="mt-1 text-xs font-bold text-white">{tournament.runnerUp ?? '—'}</p>
        </div>
        <div className="rounded-2xl border border-blue-300/15 bg-blue-300/5 p-3 text-center">
          <Medal className="mx-auto text-blue-200/70" size={16} />
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/45">Third</p>
          <p className="mt-1 text-xs font-bold text-white">{tournament.thirdPlace ?? '—'}</p>
        </div>
      </div>

      {awards.length > 0 && (
        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-white/35">
            Awards
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {awards.map((key) => (
              <div
                key={key}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
              >
                <p className="text-[10px] uppercase tracking-[0.14em] text-white/40">
                  {AWARD_LABELS[key]}
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-white">
                  {tournament.awards[key]?.map((award) => award.player).join(' / ')}
                </p>
                <p className="truncate text-[11px] text-white/50">
                  {tournament.awards[key]?.[0]?.team}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-white/35">
          Matches
        </p>
        <div className="song-list mt-2 max-h-[220px]">
          {roundGroups.map(([round, matches]) => (
            <div key={round}>
              <p className="mb-1 mt-2 text-[10px] uppercase tracking-[0.18em] text-white/35 first:mt-0">
                {round}
              </p>
              {matches.map((match, index) => (
                <div key={`${round}-${index}`} className="song-list-item">
                  <span className="truncate text-xs text-white/80">
                    {match.homeTeam} vs {match.awayTeam}
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-yellow-300">
                    {formatMatchScore(match)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
