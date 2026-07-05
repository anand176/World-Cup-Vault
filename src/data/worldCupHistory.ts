import rawHistory from './worldCupHistory.json';

export interface HistoricGoalScorer {
  name: string;
  minute: string;
}

export interface HistoricMatch {
  round: string;
  date: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  homePenalty: number | null;
  awayPenalty: number | null;
  venue: string;
  attendance: string;
  referee: string;
  notes: string;
  homeScorers: HistoricGoalScorer[];
  awayScorers: HistoricGoalScorer[];
}

export interface HistoricAward {
  player: string;
  team: string;
  shared: boolean;
}

export type AwardKey =
  | 'goldenBoot'
  | 'silverBoot'
  | 'bronzeBoot'
  | 'goldenBall'
  | 'silverBall'
  | 'bronzeBall'
  | 'goldenGlove'
  | 'bestYoungPlayer';

export interface TournamentHistory {
  year: number;
  host: string;
  winner: string | null;
  runnerUp: string | null;
  thirdPlace: string | null;
  fourthPlace: string | null;
  awards: Partial<Record<AwardKey, HistoricAward[]>>;
  matches: HistoricMatch[];
}

const history = rawHistory as unknown as Record<string, TournamentHistory>;

export const AWARD_LABELS: Record<AwardKey, string> = {
  goldenBoot: 'Golden Boot',
  silverBoot: 'Silver Boot',
  bronzeBoot: 'Bronze Boot',
  goldenBall: 'Golden Ball',
  silverBall: 'Silver Ball',
  bronzeBall: 'Bronze Ball',
  goldenGlove: 'Golden Glove',
  bestYoungPlayer: 'Best Young Player',
};

const ROUND_ORDER = [
  'First round',
  'Second round',
  'First group stage',
  'Group stage',
  'Second group stage',
  'Group stage play-off',
  'Final stage',
  'Round of 16',
  'Quarter-finals',
  'Semi-finals',
  'Third-place match',
  'Final',
];

export function getTournamentHistory(year: number): TournamentHistory | undefined {
  return history[String(year)];
}

export function getMatchesByRound(tournament: TournamentHistory) {
  const groups = new Map<string, HistoricMatch[]>();

  tournament.matches.forEach((match) => {
    const bucket = groups.get(match.round) ?? [];
    bucket.push(match);
    groups.set(match.round, bucket);
  });

  return [...groups.entries()].sort(
    (a, b) => ROUND_ORDER.indexOf(a[0]) - ROUND_ORDER.indexOf(b[0]),
  );
}

export function formatMatchScore(match: HistoricMatch) {
  const base = `${match.homeScore}–${match.awayScore}`;

  if (match.homePenalty != null && match.awayPenalty != null) {
    return `${base} (${match.homePenalty}–${match.awayPenalty} pens)`;
  }

  return base;
}
