export type CategoryId =
  | 'movies'
  | 'anime'
  | 'bd_movies'
  | 'live_shows'
  | 'pc_games'
  | 'mobile_games'
  | 'books'
  | 'manga'
  | 'comics'
  | 'premium_apps';

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  subtitle: string;
  gradient: string;
  accentColor: string;
}

export interface CategoryRow {
  id: string;
  label: string;
  cols: 1 | 2 | 3 | 4;
  items: CategoryMeta[];
}

export interface SiteEntry {
  id: string;
  category: CategoryId;
  name: string;
  url: string;
  hasDirectUrl: boolean;
  logo: string;
  description: string;
}

export const STORAGE_KEY = 'lipu_pinned_sites_v1';
export const CUSTOM_URLS_STORAGE_KEY = 'lipu_custom_urls_v1';

const OFFICIAL_URLS: Record<string, string> = {
  Tubi: 'https://tubitv.com/',
  'Pluto TV': 'https://pluto.tv/',
  'Internet Archive Film': 'https://archive.org/details/movies',
  'Internet Archive Books': 'https://archive.org/details/texts',
  'Red Bull TV': 'https://www.redbull.com/int-en/discover/red-bull-tv',
  Chorki: 'https://www.chorki.net/',
  Hoichoi: 'https://www.hoichoi.tv/',
  Bongo: 'https://www.bongobd.com/',
  Toffee: 'https://toffeelive.com/',
  RabbitholeBD: 'https://www.rabbitholebd.com/',
  'F-Droid': 'https://f-droid.org/',
  Obtainium: 'https://github.com/ImranR98/Obtainium',
  PCGamingWiki: 'https://www.pcgamingwiki.com/',
  MyAbandonware: 'https://www.myabandonware.com/',
  'Open Library': 'https://openlibrary.org/',
  'MANGA Plus': 'https://mangaplus.shueisha.co.jp/',
  WEBTOON: 'https://www.webtoons.com/',
  Mihon: 'https://mihon.app/',
  HakuNeko: 'https://hakuneko.download/',
  GlobalComix: 'https://globalcomix.com/',
  'Digital Comic Museum': 'https://www.digitalcomicmuseum.com/',
  ComicBookPlus: 'https://comicbookplus.com/',
  'Panel Syndicate': 'http://panelsyndicate.com/',
  CDisplayEx: 'https://www.cdisplayex.com/',
  YACReader: 'https://www.yacreader.com/',
  PortableApps: 'https://portableapps.com/',
  MajorGeeks: 'https://www.majorgeeks.com/',
  SourceForge: 'https://sourceforge.net/',
  'GitHub Releases': 'https://github.com/explore',
};

export const CATEGORY_LAYOUT: CategoryRow[] = [
  {
    id: 'rowWatch',
    label: 'Watch',
    cols: 4,
    items: [
      {
        id: 'movies',
        title: 'Movies',
        subtitle: 'Films & web series',
        gradient: 'linear-gradient(135deg, #0b2538 0%, #16193b 100%)',
        accentColor: '#00f5d4',
      },
      {
        id: 'anime',
        title: 'Anime',
        subtitle: 'Subbed & dubbed anime',
        gradient: 'linear-gradient(135deg, #2b1038 0%, #141c38 100%)',
        accentColor: '#9b5de5',
      },
      {
        id: 'bd_movies',
        title: 'BD Movies',
        subtitle: 'Bangladeshi cinema & natok',
        gradient: 'linear-gradient(135deg, #0d2f2b 0%, #132238 100%)',
        accentColor: '#00f5d4',
      },
      {
        id: 'live_shows',
        title: 'Live Shows',
        subtitle: 'Live sports matches & news',
        gradient: 'linear-gradient(135deg, #361227 0%, #171936 100%)',
        accentColor: '#ff2a85',
      },
    ],
  },
  {
    id: 'rowPlaying',
    label: 'Playing',
    cols: 2,
    items: [
      {
        id: 'pc_games',
        title: 'PC Games',
        subtitle: 'Direct downloads & pre-installed PC games',
        gradient: 'linear-gradient(135deg, #102447 0%, #261447 100%)',
        accentColor: '#3a86ff',
      },
      {
        id: 'mobile_games',
        title: 'Mobile Games',
        subtitle: 'Android games & APKs',
        gradient: 'linear-gradient(135deg, #0e2e36 0%, #281738 100%)',
        accentColor: '#00f5d4',
      },
    ],
  },
  {
    id: 'rowBooks',
    label: 'Books',
    cols: 3,
    items: [
      {
        id: 'books',
        title: 'Books',
        subtitle: 'E-books, novels & PDFs',
        gradient: 'linear-gradient(135deg, #172342 0%, #103238 100%)',
        accentColor: '#3a86ff',
      },
      {
        id: 'manga',
        title: 'Manga',
        subtitle: 'Manga, manhwa & manhua',
        gradient: 'linear-gradient(135deg, #331336 0%, #14223d 100%)',
        accentColor: '#ff2a85',
      },
      {
        id: 'comics',
        title: 'Comics',
        subtitle: 'Western comics & graphic novels',
        gradient: 'linear-gradient(135deg, #381e12 0%, #1b1838 100%)',
        accentColor: '#ffb703',
      },
    ],
  },
  {
    id: 'rowPremium',
    label: 'Premium Applications',
    cols: 1,
    items: [
      {
        id: 'premium_apps',
        title: 'Premium Applications',
        subtitle: 'Unlocked & full-version apps across devices',
        gradient: 'linear-gradient(135deg, #0d2b3e 0%, #2d1242 55%, #122838 100%)',
        accentColor: '#00f5d4',
      },
    ],
  },
];

function makeSites(
  category: CategoryId,
  prefix: string,
  names: string[],
  descs: string[]
): SiteEntry[] {
  return names.map((name, idx) => {
    const officialUrl = OFFICIAL_URLS[name];
    return {
      id: `${prefix}_${idx + 1}`,
      category,
      name,
      url: officialUrl || `https://www.google.com/search?q=${encodeURIComponent(name)}`,
      hasDirectUrl: Boolean(officialUrl),
      logo: '',
      description: descs[idx],
    };
  });
}

export const DEFAULT_CATALOG: SiteEntry[] = [
  ...makeSites(
    'movies',
    'mov',
    [
      'Bflix',
      'LookMovie',
      'FlixHQ',
      'Soap2Day',
      'Braflix',
      'Nunflix',
      'RiveStream',
      'Vidbinge',
      'Hurawatch',
      'HydraHD',
    ],
    [
      'Features a modern, Netflix-inspired dark UI with instant 1080p playback, multi-language subtitles, and a built-in episode auto-next feature. Note that unlicensed streaming domains frequently experience downtime, blocks, or lookalike clones.',
      'Known for a clean custom web player with high-bitrate streams, minimal intrusive pop-ups or redirects, and subtitle syncing.',
      'Presents a sleek, subscription-style web portal featuring a "Continue Watching" bar and multiple backup servers per title, though specific domains can go offline periodically.',
      'Operates as a straightforward streaming hub with a broad catalog of movies and television seasons organized by genre and release year.',
      'Designed as a high-contrast dark-mode web aggregator that routes playback through multiple external stream sources. The original project shut down in late 2024, so third-party mirror domains vary in availability and safety.',
      'Uses a minimalist dark-mode grid layout with no account requirement and fast-loading streams across movies and series.',
      'Acts as a lightweight web player interface that pulls streams from external providers into a single layout without pop-up overlays.',
      'Uses a clean dark theme tailored for binge-watching TV episodes and browsing recent releases with quick server switching.',
      'Offers a dark, organized layout with trending carousels, quick-loading servers, and multi-language subtitle support.',
      'Provides a modern layout with category filtering, HD playback options, and alternate server mirrors for movies and shows.',
    ]
  ),
  ...makeSites(
    'anime',
    'ani',
    [
      'HiAnime', 'FMHY Anime', 'AnimeSuge', 'Animo', 'Mkissa',
      'AnimeWave', 'JKAnime', 'Kayoanime', 'AnimeOut', 'Tokyo Insider',
      'KotoPlay', 'AniZone', 'Kaido', 'KickAssAnime', 'AnimeKaizoku',
      'Anikoto', 'Miruro', 'AnimePahe', 'AllManga', 'Nyaa Anime',
    ],
    Array.from({length: 20}, (_, i) => `Anime streaming or batch download hub #${i + 1} for subbed, dubbed, and film releases.`)
  ),
  ...makeSites(
    'bd_movies',
    'bdm',
    [
      'MoviBD', 'MLWBD', 'MLSBD', 'MovieZilo', 'Fojik',
      'BDIX Movies', 'Doridro', 'Bangla Cineplex', 'DhakaMovie', 'SamOnline',
      'SkymoviesHD', 'CoolMoviez', 'MKVCinemas', 'KatMovieHD', 'ExtraMovies',
      '9xMovies', 'Bongo', 'BanglaFlix', 'Chorki', 'Hoichoi',
    ],
    Array.from({length: 20}, (_, i) => `Bangladeshi film, natok, web series, or regional WEB-DL source #${i + 1}.`)
  ),
  ...makeSites(
    'live_shows',
    'liv',
    [
      'FMHY Live Sports', 'Streameast', 'Buffstreams', 'Totalsportek', 'Footybite',
      'VIPBox', 'Cricfree', 'Touchcric', 'Webcric', 'RojaDirecta',
      'LiveTV', 'CrackStreams', 'MethStreams', 'DaddyLiveHD', 'CricHD',
      'Sportsurge', 'Sportzfy', 'Toffee', 'RabbitholeBD', 'Red Bull TV',
    ],
    Array.from({length: 20}, (_, i) => `Live sports match and broadcast channel feed #${i + 1} across football, cricket, and live TV.`)
  ),
  ...makeSites(
    'pc_games',
    'pcg',
    [
      'SteamRIP', 'AnkerGames', 'GOG Games', 'SteamGG', 'RexaGames',
      'Gload', 'CS.RIN.RU', 'Online-Fix', 'FitGirl Repacks', 'DODI Repacks',
      'ElAmigos', 'KaOsKrew', 'Rutracker', 'FMHY Gaming', 'MyAbandonware',
      'OVA Games', 'FitGirl Mirrors', 'DODI Mirrors', 'Repack Lab', 'PCGamingWiki',
    ],
    Array.from({length: 20}, (_, i) => `PC game direct download, repack, or release source #${i + 1} for Windows titles.`)
  ),
  ...makeSites(
    'mobile_games',
    'mob',
    [
      'Mobilism', 'HappyMod', 'AN1', 'APKDone', 'APKModY',
      'ModDroid', 'RexDL', 'Androeed', 'RevDL', 'APKCombo',
      'F-Droid', 'Obtainium', 'APKPure', 'LiteAPKs', 'ModYOLO',
      '5Play', 'PDAlife', 'BlackMod', 'Sbenny', 'FMHY Android',
    ],
    Array.from({length: 20}, (_, i) => `Android game APK, XAPK, or mod repository #${i + 1} for mobile devices.`)
  ),
  ...makeSites(
    'books',
    'bok',
    [
      "Anna's Archive", 'Z-Library', 'LibGen', 'WeLib', 'OceanofPDF',
      'PDF Drive', 'Sci-Hub', 'Dokumen.pub', 'PDF Room', 'PDFCoffee',
      'EbookPDF', 'Mobilism Books', 'AudioBookBay', 'VK Docs', 'MyAnonamouse',
      'IRC Bookz', 'FMHY Reading', 'OpenSLUM', 'Internet Archive Books', 'Open Library',
    ],
    Array.from({length: 20}, (_, i) => `E-book, textbook, or reference PDF/EPUB archive #${i + 1}.`)
  ),
  ...makeSites(
    'manga',
    'mng',
    [
      'MangaDex', 'MangaFire', 'Weeb Central', 'Comick', 'Bato.to',
      'MangaKatana', 'MangaReader', 'MangaPark', 'MangaDot', 'OniSaga',
      'Manganato', 'TCB Scans', 'Asura Scans', 'Nyaa Manga', 'Rawkuma',
      'FMHY Manga', 'MANGA Plus', 'WEBTOON', 'Mihon', 'HakuNeko',
    ],
    Array.from({length: 20}, (_, i) => `Manga, manhwa, or manhua reader and archive source #${i + 1}.`)
  ),
  ...makeSites(
    'comics',
    'com',
    [
      'GetComics', 'ReadComicOnline', 'BatCave', 'ZipComic', 'Comics-All',
      'XOXOComics', 'ComicExtra', 'OceComic', 'ComicsCodes', 'YSK Comics',
      'OldComicsWorld', 'ComicBookPlus', 'Digital Comic Museum', '4chan /co/', 'GlobalComix',
      'Panel Syndicate', 'Comic CSE', 'FMHY Comics', 'CDisplayEx', 'YACReader',
    ],
    Array.from({length: 20}, (_, i) => `Comic book, single-issue, or graphic novel source #${i + 1}.`)
  ),
  ...makeSites(
    'premium_apps',
    'prm',
    [
      'FileCR', 'Mobilism Apps', 'APKDone Apps', 'APKModY Apps', 'LiteAPKs Apps',
      'Get Into PC', 'Taiwebs', 'Softonic Mirrors', 'F-Droid', 'Obtainium',
      'GitHub Releases', 'FMHY Software', 'iK4us', 'CracksHash', 'Nsane Forums',
      'TeamOS', 'Mondo', 'MajorGeeks', 'PortableApps', 'SourceForge',
    ],
    Array.from({length: 20}, (_, i) => `Full-version or unlocked software and mobile application source #${i + 1}.`)
  ),
];

export const CATEGORY_MAP = new Map<CategoryId, CategoryMeta>(
  CATEGORY_LAYOUT.flatMap((row) => row.items.map((cat) => [cat.id, cat]))
);
