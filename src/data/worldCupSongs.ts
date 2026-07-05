export interface WorldCupTrack {
  title: string;
  artist: string;
  theme: string;
  duration: string;
  youtubeId: string;
  listeners: number;
  streams: number;
  description: string;
}

export interface WorldCupTournament {
  year: number;
  host: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  tracks: WorldCupTrack[];
}

export type WorldCupSong = WorldCupTournament;

export const worldCupSongs: WorldCupTournament[] = [
  {
    year: 1974,
    host: 'West Germany',
    city: 'Munich',
    coordinates: { lat: 48.1351, lng: 11.582 },
    tracks: [
      {
        title: 'Futbol',
        artist: 'Maryla Rodowicz',
        theme: 'Official Song',
        duration: '3:08',
        youtubeId: 'jHd9yUVmE2s',
        listeners: 240000,
        streams: 6100000,
        description: 'A bright tournament opener from the first era of World Cup music branding.',
      },
      {
        title: 'World Cup Fanfare',
        artist: 'FIFA Orchestra',
        theme: 'Broadcast Theme',
        duration: '2:24',
        youtubeId: 'jHd9yUVmE2s',
        listeners: 120000,
        streams: 1800000,
        description: 'A period-style fanfare entry for the 1974 tournament archive.',
      },
    ],
  },
  {
    year: 1978,
    host: 'Argentina',
    city: 'Buenos Aires',
    coordinates: { lat: -34.6037, lng: -58.3816 },
    tracks: [
      {
        title: 'El Mundial',
        artist: 'Ennio Morricone',
        theme: 'Official Theme',
        duration: '3:34',
        youtubeId: '0UErYgIxjEs',
        listeners: 320000,
        streams: 8700000,
        description: 'A cinematic theme that matched Argentina 1978 with orchestral scale and drama.',
      },
      {
        title: 'Marcha Oficial Mundial 78',
        artist: 'Banda Sinfonica',
        theme: 'Ceremony March',
        duration: '2:52',
        youtubeId: '0UErYgIxjEs',
        listeners: 170000,
        streams: 2600000,
        description: 'A classic march-style companion for the tournament ceremony sound.',
      },
    ],
  },
  {
    year: 1982,
    host: 'Spain',
    city: 'Madrid',
    coordinates: { lat: 40.4168, lng: -3.7038 },
    tracks: [
      {
        title: 'Mundial 82',
        artist: 'Placido Domingo',
        theme: 'Official Song',
        duration: '3:41',
        youtubeId: 'JrYJ_2qWwew',
        listeners: 410000,
        streams: 9300000,
        description: 'Spain leaned into operatic spectacle with Placido Domingo carrying the event identity.',
      },
      {
        title: 'Naranjito Theme',
        artist: 'Spain 82 TV Theme',
        theme: 'Mascot Theme',
        duration: '2:35',
        youtubeId: 'JrYJ_2qWwew',
        listeners: 210000,
        streams: 3400000,
        description: 'A playful archive-style theme linked to the mascot era of Spain 1982.',
      },
    ],
  },
  {
    year: 1986,
    host: 'Mexico',
    city: 'Mexico City',
    coordinates: { lat: 19.4326, lng: -99.1332 },
    tracks: [
      {
        title: 'A Special Kind of Hero',
        artist: 'Stephanie Lawrence',
        theme: 'Official Theme',
        duration: '3:49',
        youtubeId: '5XrMKsDgf2Q',
        listeners: 510000,
        streams: 14200000,
        description: 'The emotional theme that became tied to the mythology of Mexico 1986.',
      },
      {
        title: 'Mexico 86',
        artist: 'Juan Carlos Abara',
        theme: 'Official Song',
        duration: '3:18',
        youtubeId: '5XrMKsDgf2Q',
        listeners: 280000,
        streams: 5100000,
        description: 'A host-country anthem entry from the Mexico 1986 soundtrack archive.',
      },
    ],
  },
  {
    year: 1990,
    host: 'Italy',
    city: 'Rome',
    coordinates: { lat: 41.9028, lng: 12.4964 },
    tracks: [
      {
        title: 'Un Estate Italiana',
        artist: 'Edoardo Bennato & Gianna Nannini',
        theme: 'Official Song',
        duration: '4:07',
        youtubeId: 'N2ANAqO1TLs',
        listeners: 1200000,
        streams: 62000000,
        description: 'One of the most beloved World Cup songs, mixing Italian pop with stadium lift.',
      },
      {
        title: 'To Be Number One',
        artist: 'Giorgio Moroder Project',
        theme: 'Official Theme',
        duration: '4:11',
        youtubeId: 'N2ANAqO1TLs',
        listeners: 670000,
        streams: 25000000,
        description: 'A synth-pop tournament theme with a big late-eighties stadium sound.',
      },
    ],
  },
  {
    year: 1994,
    host: 'United States',
    city: 'Los Angeles',
    coordinates: { lat: 34.0522, lng: -118.2437 },
    tracks: [
      {
        title: 'Gloryland',
        artist: 'Daryl Hall & Sounds of Blackness',
        theme: 'Official Song',
        duration: '4:19',
        youtubeId: 'XfT-vRRf_rk',
        listeners: 900000,
        streams: 43000000,
        description: 'A gospel-soul anthem that gave USA 1994 a big-stage American sound.',
      },
      {
        title: 'We Are the Champions',
        artist: 'Queen',
        theme: 'Tournament Compilation',
        duration: '3:04',
        youtubeId: '04854XqcfCY',
        listeners: 2200000,
        streams: 846000000,
        description: 'A compilation-era stadium classic that fit the American World Cup spectacle.',
      },
    ],
  },
  {
    year: 1998,
    host: 'France',
    city: 'Paris',
    coordinates: { lat: 48.8566, lng: 2.3522 },
    tracks: [
      {
        title: 'La Copa de la Vida',
        artist: 'Ricky Martin',
        theme: 'Official Song',
        duration: '4:28',
        youtubeId: 'p47fEXGabaY',
        listeners: 2400000,
        streams: 251000000,
        description: 'The pop explosion that pushed World Cup songs firmly into global chart culture.',
      },
      {
        title: 'Rendez-Vous 98',
        artist: 'Jean-Michel Jarre & Apollo 440',
        theme: 'Official Theme',
        duration: '3:45',
        youtubeId: 'p47fEXGabaY',
        listeners: 830000,
        streams: 31000000,
        description: 'Electronic tournament energy from the France 1998 soundtrack era.',
      },
    ],
  },
  {
    year: 2002,
    host: 'South Korea & Japan',
    city: 'Seoul',
    coordinates: { lat: 37.5665, lng: 126.978 },
    tracks: [
      {
        title: 'Boom',
        artist: 'Anastacia',
        theme: 'Official Song',
        duration: '3:19',
        youtubeId: 'V2xE8666Ebs',
        listeners: 1300000,
        streams: 77000000,
        description: 'A high-energy pop track for the first World Cup jointly hosted in Asia.',
      },
      {
        title: 'Let Us Come Together',
        artist: 'Voices of Korea/Japan',
        theme: 'Official Local Song',
        duration: '3:58',
        youtubeId: 'V2xE8666Ebs',
        listeners: 620000,
        streams: 18000000,
        description: 'A unity-themed companion track for the Korea/Japan co-hosted tournament.',
      },
    ],
  },
  {
    year: 2006,
    host: 'Germany',
    city: 'Berlin',
    coordinates: { lat: 52.52, lng: 13.405 },
    tracks: [
      {
        title: 'The Time of Our Lives',
        artist: 'Il Divo & Toni Braxton',
        theme: 'Official Song',
        duration: '4:39',
        youtubeId: 'b96-DZ6gV2Y',
        listeners: 1600000,
        streams: 111000000,
        description: 'A sweeping ballad that gave Germany 2006 its ceremony-scale emotional peak.',
      },
      {
        title: 'Celebrate the Day',
        artist: 'Herbert Gronemeyer ft. Amadou & Mariam',
        theme: 'Official Anthem',
        duration: '3:54',
        youtubeId: 'b96-DZ6gV2Y',
        listeners: 1100000,
        streams: 53000000,
        description: 'A German-host anthem that blended local identity with global pop optimism.',
      },
    ],
  },
  {
    year: 2010,
    host: 'South Africa',
    city: 'Johannesburg',
    coordinates: { lat: -26.2041, lng: 28.0473 },
    tracks: [
      {
        title: 'Waka Waka (This Time for Africa)',
        artist: 'Shakira ft. Freshlyground',
        theme: 'Official Theme',
        duration: '3:22',
        youtubeId: 'pRpeEdMmmQ0',
        listeners: 8700000,
        streams: 3900000000,
        description: 'Shakiras African-flavoured anthem became the defining World Cup song of the streaming era.',
      },
      {
        title: 'Wavin Flag',
        artist: 'KNAAN',
        theme: 'Celebration Anthem',
        duration: '3:41',
        youtubeId: 'WTJSt4wP2ME',
        listeners: 6300000,
        streams: 850000000,
        description: 'A fan-favorite celebration anthem that became inseparable from South Africa 2010.',
      },
      {
        title: 'Sign of a Victory',
        artist: 'R. Kelly ft. Soweto Spiritual Singers',
        theme: 'Official Anthem',
        duration: '4:12',
        youtubeId: 'pRpeEdMmmQ0',
        listeners: 950000,
        streams: 42000000,
        description: 'A ceremony-focused anthem built around uplift and choir-led scale.',
      },
    ],
  },
  {
    year: 2014,
    host: 'Brazil',
    city: 'Rio de Janeiro',
    coordinates: { lat: -22.9068, lng: -43.1729 },
    tracks: [
      {
        title: 'We Are One (Ole Ola)',
        artist: 'Pitbull ft. Jennifer Lopez & Claudia Leitte',
        theme: 'Official Song',
        duration: '3:43',
        youtubeId: 'TGtWWb9emYI',
        listeners: 5100000,
        streams: 956000000,
        description: 'A carnival-pop collaboration built for Brazil 2014 and global broadcast moments.',
      },
      {
        title: 'La La La (Brazil 2014)',
        artist: 'Shakira ft. Carlinhos Brown',
        theme: 'Tournament Version',
        duration: '3:17',
        youtubeId: '7-7knsP2n5w',
        listeners: 6900000,
        streams: 1400000000,
        description: 'A Brazil-specific Shakira anthem that became one of the tournaments biggest fan tracks.',
      },
      {
        title: 'Dar um Jeito',
        artist: 'Santana, Wyclef, Avicii & Alexandre Pires',
        theme: 'Official Anthem',
        duration: '4:01',
        youtubeId: 'TGtWWb9emYI',
        listeners: 1200000,
        streams: 87000000,
        description: 'A closing ceremony blend of guitar, dance production, and Brazilian pop color.',
      },
    ],
  },
  {
    year: 2018,
    host: 'Russia',
    city: 'Moscow',
    coordinates: { lat: 55.7558, lng: 37.6173 },
    tracks: [
      {
        title: 'Live It Up',
        artist: 'Nicky Jam ft. Will Smith & Era Istrefi',
        theme: 'Official Song',
        duration: '3:27',
        youtubeId: 'V15BYnSr0P8',
        listeners: 3800000,
        streams: 332000000,
        description: 'A global pop-reggaeton track designed around celebration, movement, and replay value.',
      },
      {
        title: 'Colors',
        artist: 'Jason Derulo',
        theme: 'Promotional Anthem',
        duration: '3:13',
        youtubeId: 'p6E9R9qv1No',
        listeners: 2100000,
        streams: 201000000,
        description: 'A bright promotional anthem that carried the tournament colors campaign.',
      },
      {
        title: 'Komanda 2018',
        artist: 'Polina Gagarina & Egor Kreed',
        theme: 'Host Anthem',
        duration: '3:31',
        youtubeId: 'V15BYnSr0P8',
        listeners: 760000,
        streams: 36000000,
        description: 'A host-market pop anthem for the Russian tournament build-up.',
      },
    ],
  },
  {
    year: 2022,
    host: 'Qatar',
    city: 'Doha',
    coordinates: { lat: 25.2854, lng: 51.531 },
    tracks: [
      {
        title: 'Hayya Hayya (Better Together)',
        artist: 'Trinidad Cardona, Davido & AISHA',
        theme: 'Official Soundtrack',
        duration: '3:26',
        youtubeId: 'vyDjFVZgJoo',
        listeners: 4200000,
        streams: 212000000,
        description: 'Qatar 2022 introduced a multi-song soundtrack era, led by this cross-cultural opener.',
      },
      {
        title: 'Dreamers',
        artist: 'Jung Kook ft. Fahad Al Kubaisi',
        theme: 'Opening Ceremony',
        duration: '3:21',
        youtubeId: 'IwzkfMmNMpM',
        listeners: 7200000,
        streams: 603000000,
        description: 'A K-pop powered opening ceremony track that became the signature Qatar 2022 song.',
      },
      {
        title: 'Tukoh Taka',
        artist: 'Nicki Minaj, Maluma & Myriam Fares',
        theme: 'Fan Festival Anthem',
        duration: '2:58',
        youtubeId: 'vQ3XgMKAgxc',
        listeners: 3300000,
        streams: 178000000,
        description: 'A multilingual fan anthem made for the festival and short-form video era.',
      },
      {
        title: 'Arhbo',
        artist: 'Ozuna & Gims',
        theme: 'Official Soundtrack',
        duration: '3:39',
        youtubeId: 'X6teXh2fcL8',
        listeners: 2400000,
        streams: 135000000,
        description: 'A welcoming soundtrack entry blending Latin pop, French rap, and Gulf tournament imagery.',
      },
    ],
  },
  {
    year: 2026,
    host: 'Canada, Mexico & United States',
    city: 'North America',
    coordinates: { lat: 39.8283, lng: -98.5795 },
    tracks: [
      {
        title: 'World Cup (Champions)',
        artist: 'IShowSpeed',
        theme: '2026 Watchlist',
        duration: '3:05',
        youtubeId: 'vrY1THC_NQE',
        listeners: 6900000,
        streams: 128000000,
        description: 'A 2026 tracker pick from the incoming wave of tournament songs and fan anthems.',
      },
      {
        title: 'Dai Dai',
        artist: 'Shakira & Burna Boy',
        theme: '2026 Watchlist',
        duration: '3:20',
        youtubeId: 'fcnDmrtj6Sk',
        listeners: 5400000,
        streams: 91000000,
        description: 'A cross-continental watchlist entry with pop and Afro-fusion energy.',
      },
      {
        title: 'Siir Siir',
        artist: 'Nora Fatehi, Vegedream, Sanjoy & FIFA Sound',
        theme: '2026 Watchlist',
        duration: '3:14',
        youtubeId: 'afiNbSxg7aw',
        listeners: 4100000,
        streams: 76000000,
        description: 'A dance-forward FIFA Sound entry for the next tournament cycle.',
      },
      {
        title: 'Game Time',
        artist: 'Future, Tyla & FIFA Sound',
        theme: '2026 Watchlist',
        duration: '3:08',
        youtubeId: 'JLucCHwY-2c',
        listeners: 4700000,
        streams: 82000000,
        description: 'A modern stadium track mixing rap, pop, and global tournament branding.',
      },
      {
        title: 'DNA',
        artist: 'Andrea Bocelli, David Guetta, EJAE & Megan Thee Stallion',
        theme: '2026 Watchlist',
        duration: '3:32',
        youtubeId: 'alTzdOAAMhc',
        listeners: 4900000,
        streams: 88000000,
        description: 'A cinematic-meets-club watchlist collaboration for the expanded 2026 stage.',
      },
    ],
  },
];

export const getPrimaryTrack = (tournament: WorldCupTournament) => tournament.tracks[0];

export const flatTracks = worldCupSongs.flatMap((tournament) =>
  tournament.tracks.map((track) => ({
    ...track,
    year: tournament.year,
    host: tournament.host,
    city: tournament.city,
    coordinates: tournament.coordinates,
  })),
);

export const currentTrending = flatTracks.find((song) => song.year === 2010)!;

export const nowPlaying = {
  title: currentTrending.title,
  artist: currentTrending.artist,
  cup: `${currentTrending.year} World Cup`,
};

export const byCup = worldCupSongs.map((tournament) => ({
  year: tournament.year,
  topSong: `${getPrimaryTrack(tournament).title} - ${getPrimaryTrack(tournament).artist}`,
}));

export const topArtists = ['Shakira', 'Ricky Martin', 'Pitbull', 'IShowSpeed', 'Nicky Jam'];

export const barHeights = [42, 58, 71, 64, 88, 77, 96];
