import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];

    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (c === '\r') {
      // skip
    } else {
      field += c;
    }
  }

  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function toRecords(rows) {
  const header = rows[0];
  return rows
    .slice(1)
    .filter((r) => r.length > 1)
    .map((r) => {
      const record = {};
      header.forEach((key, i) => {
        record[key] = r[i] ?? '';
      });
      return record;
    });
}

function parseScorers(field) {
  if (!field) return [];

  return field
    .split('|')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [name, minute] = entry.split(' · ').map((s) => s.trim());
      return { name: name ?? entry, minute: minute ?? '' };
    });
}

function decideWinner(match) {
  if (match.homeScore !== match.awayScore) {
    return match.homeScore > match.awayScore ? 'home' : 'away';
  }

  if (match.homePenalty != null && match.awayPenalty != null) {
    if (match.homePenalty !== match.awayPenalty) {
      return match.homePenalty > match.awayPenalty ? 'home' : 'away';
    }
  }

  return null;
}

const NAME_FIXES = {
  'Old?ich': 'Oldřich',
  'Jerkovi?': 'Jerković',
  Draan: 'Dražan',
  '?muda': 'Żmuda',
  'W?adys?aw': 'Władysław',
  'Prosine?ki': 'Prosinečki',
  'Modri?': 'Modrić',
};

function fixName(value) {
  return NAME_FIXES[value] ?? value;
}

const matchesCsv = readFileSync(path.join(root, 'matches_1930_2022.csv'), 'utf8');
const awardsCsv = readFileSync(
  path.join(root, 'FIFA World Cup Award Winner 1930-2022.csv'),
  'latin1',
);

const matchRecords = toRecords(parseCSV(matchesCsv));
const awardRecords = toRecords(parseCSV(awardsCsv));

const AWARD_KEY_BY_NAME = {
  'Golden Boot': 'goldenBoot',
  'Silver Boot': 'silverBoot',
  'Bronze Boot': 'bronzeBoot',
  'Golden Ball': 'goldenBall',
  'Silver Ball': 'silverBall',
  'Bronze Ball': 'bronzeBall',
  'Golden Glove': 'goldenGlove',
  'Best Young Player': 'bestYoungPlayer',
};

const history = {};

function ensureYear(year, host) {
  if (!history[year]) {
    history[year] = {
      year: Number(year),
      host,
      winner: null,
      runnerUp: null,
      thirdPlace: null,
      fourthPlace: null,
      awards: {},
      matches: [],
    };
  }
  return history[year];
}

matchRecords.forEach((record) => {
  const year = record.Year;
  if (!year) return;

  const entry = ensureYear(year, record.Host);

  const match = {
    round: record.Round,
    date: record.Date,
    homeTeam: record.home_team,
    awayTeam: record.away_team,
    homeScore: Number(record.home_score),
    awayScore: Number(record.away_score),
    homePenalty: record.home_penalty ? Number(record.home_penalty) : null,
    awayPenalty: record.away_penalty ? Number(record.away_penalty) : null,
    venue: record.Venue,
    attendance: record.Attendance,
    referee: record.Referee,
    notes: record.Notes,
    homeScorers: parseScorers(record.home_goal),
    awayScorers: parseScorers(record.away_goal),
  };

  entry.matches.push(match);

  const winnerSide = decideWinner(match);
  const winnerTeam = winnerSide === 'home' ? match.homeTeam : winnerSide === 'away' ? match.awayTeam : null;
  const loserTeam = winnerSide === 'home' ? match.awayTeam : winnerSide === 'away' ? match.homeTeam : null;

  if (record.Round === 'Final' && winnerTeam) {
    entry.winner = winnerTeam;
    entry.runnerUp = loserTeam;
  }

  if (record.Round === 'Third-place match' && winnerTeam) {
    entry.thirdPlace = winnerTeam;
    entry.fourthPlace = loserTeam;
  }
});

awardRecords.forEach((record) => {
  const yearMatch = /^(\d{4})/.exec(record['Tournament Name'] ?? '');
  if (!yearMatch) return;

  const entry = ensureYear(yearMatch[1]);
  const awardKey = AWARD_KEY_BY_NAME[record['Award Name']];
  if (!awardKey) return;

  const award = {
    player: `${fixName(record['Give Name'])} ${fixName(record['Family Name'])}`.trim(),
    team: record['Team Name'],
    shared: record.Shared === '1',
  };

  if (!entry.awards[awardKey]) {
    entry.awards[awardKey] = [award];
  } else {
    entry.awards[awardKey].push(award);
  }
});

// 1950 had no single "Final" match — the title was decided by a four-team final
// round-robin group, so the CSV's Round/score-based winner detection can't apply.
if (history['1950']) {
  history['1950'].winner = 'Uruguay';
  history['1950'].runnerUp = 'Brazil';
  history['1950'].thirdPlace = 'Sweden';
  history['1950'].fourthPlace = 'Spain';
}

const sortedYears = Object.keys(history).sort((a, b) => Number(a) - Number(b));
const output = {};
sortedYears.forEach((year) => {
  output[year] = history[year];
});

const outDir = path.join(root, 'src', 'data');
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, 'worldCupHistory.json'), JSON.stringify(output));

console.log(`Wrote history for ${sortedYears.length} tournaments (${sortedYears[0]}-${sortedYears.at(-1)})`);
