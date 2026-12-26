const STORAGE_KEY = "lipu_pinned_sites_v1";

const CATEGORY_LAYOUT = [
  {
    rowId: "rowWatch",
    items: [
      {
        id: "movies",
        title: "MOVIES",
        subtitle: "Films & web series",
        icon: "🎬",
        gradient: "linear-gradient(135deg, #0b2538 0%, #16193b 100%)"
      },
      {
        id: "anime",
        title: "ANIME",
        subtitle: "Subbed & dubbed anime",
        icon: "⚡",
        gradient: "linear-gradient(135deg, #2b1038 0%, #141c38 100%)"
      },
      {
        id: "bd_movies",
        title: "BD MOVIES",
        subtitle: "Bangladeshi cinema & natok",
        icon: "🎞️",
        gradient: "linear-gradient(135deg, #0d2f2b 0%, #132238 100%)"
      },
      {
        id: "live_shows",
        title: "LIVE SHOWS",
        subtitle: "Live sports matches & news",
        icon: "📡",
        gradient: "linear-gradient(135deg, #361227 0%, #171936 100%)"
      }
    ]
  },
  {
    rowId: "rowPlaying",
    items: [
      {
        id: "pc_games",
        title: "PC GAMES",
        subtitle: "Direct downloads & pre-installed PC games",
        icon: "🖥️",
        gradient: "linear-gradient(135deg, #102447 0%, #261447 100%)"
      },
      {
        id: "mobile_games",
        title: "MOBILE GAMES",
        subtitle: "Android games & APKs",
        icon: "📱",
        gradient: "linear-gradient(135deg, #0e2e36 0%, #281738 100%)"
      }
    ]
  },
  {
    rowId: "rowBooks",
    items: [
      {
        id: "books",
        title: "BOOKS",
        subtitle: "E-books, novels & PDFs",
        icon: "📚",
        gradient: "linear-gradient(135deg, #172342 0%, #103238 100%)"
      },
      {
        id: "manga",
        title: "MANGA",
        subtitle: "Manga, manhwa & manhua",
        icon: "📖",
        gradient: "linear-gradient(135deg, #331336 0%, #14223d 100%)"
      },
      {
        id: "comics",
        title: "COMICS",
        subtitle: "Western comics & graphic novels",
        icon: "💥",
        gradient: "linear-gradient(135deg, #381e12 0%, #1b1838 100%)"
      }
    ]
  },
  {
    rowId: "rowPremium",
    items: [
      {
        id: "premium_apps",
        title: "PREMIUM APPLICATIONS",
        subtitle: "Unlocked & full-version apps across devices",
        icon: "🔓",
        gradient: "linear-gradient(135deg, #0d2b3e 0%, #2d1242 55%, #122838 100%)"
      }
    ]
  }
];

function makeSites(category, prefix, names, descs, urls) {
  return names.map((name, idx) => ({
    id: `${prefix}_${idx + 1}`,
    category,
    name,
    url: urls[idx] || `https://example.com/${prefix}/${idx + 1}`,
    logo: "",
    description: descs[idx]
  }));
}

const DEFAULT_CATALOG = [
  ...makeSites(
    "movies",
    "mov",
    [
      "NetMirror", "FlixVision", "FMHY Streaming", "Braflix", "Cineby",
      "Watchug", "123Movies Hub", "FMovies Mirror", "Soap2Day Mirror", "Hurawatch",
      "MoviesJoy", "FlixHQ", "LookMovie", "YTS Index", "EZTV",
      "1337x", "MKV Cinema", "Tubi", "Pluto TV", "Internet Archive Film"
    ],
    Array.from({ length: 20 }, (_, i) => `Movie and series streaming or release source #${i + 1} with multi-server playback options.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/videopiracyguide#movies-${i + 1}`)
  ),
  ...makeSites(
    "anime",
    "ani",
    [
      "HiAnime", "FMHY Anime", "AnimeSuge", "Animo", "Mkissa",
      "AnimeWave", "JKAnime", "Kayoanime", "AnimeOut", "Tokyo Insider",
      "KotoPlay", "AniZone", "Kaido", "KickAssAnime", "AnimeKaizoku",
      "Anikoto", "Miruro", "AnimePahe", "AllManga", "Nyaa Anime"
    ],
    Array.from({ length: 20 }, (_, i) => `Anime streaming or batch download hub #${i + 1} for subbed, dubbed, and film releases.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/videopiracyguide#anime-${i + 1}`)
  ),
  ...makeSites(
    "bd_movies",
    "bdm",
    [
      "MoviBD", "MLWBD", "MLSBD", "MovieZilo", "Fojik",
      "BDIX Movies", "Doridro", "Bangla Cineplex", "DhakaMovie", "SamOnline",
      "SkymoviesHD", "CoolMoviez", "MKVCinemas", "KatMovieHD", "ExtraMovies",
      "9xMovies", "Bongo", "BanglaFlix", "Chorki", "Hoichoi"
    ],
    Array.from({ length: 20 }, (_, i) => `Bangladeshi film, natok, web series, or regional WEB-DL source #${i + 1}.`),
    Array.from({ length: 20 }, (_, i) => `https://www.google.com/search?q=bd+movies+source+${i + 1}`)
  ),
  ...makeSites(
    "live_shows",
    "liv",
    [
      "FMHY Live Sports", "Streameast", "Buffstreams", "Totalsportek", "Footybite",
      "VIPBox", "Cricfree", "Touchcric", "Webcric", "RojaDirecta",
      "LiveTV", "CrackStreams", "MethStreams", "DaddyLiveHD", "CricHD",
      "Sportsurge", "Sportzfy", "Toffee", "RabbitholeBD", "Red Bull TV"
    ],
    Array.from({ length: 20 }, (_, i) => `Live sports match and broadcast channel feed #${i + 1} across football, cricket, and live TV.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/videopiracyguide#live-sports-${i + 1}`)
  ),
  ...makeSites(
    "pc_games",
    "pcg",
    [
      "SteamRIP", "AnkerGames", "GOG Games", "SteamGG", "RexaGames",
      "Gload", "CS.RIN.RU", "Online-Fix", "FitGirl Repacks", "DODI Repacks",
      "ElAmigos", "KaOsKrew", "Rutracker", "FMHY Gaming", "MyAbandonware",
      "OVA Games", "FitGirl Mirrors", "DODI Mirrors", "Repack Lab", "PCGamingWiki"
    ],
    Array.from({ length: 20 }, (_, i) => `PC game direct download, repack, or release source #${i + 1} for Windows titles.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/gamingpiracyguide#pc-games-${i + 1}`)
  ),
  ...makeSites(
    "mobile_games",
    "mob",
    [
      "Mobilism", "HappyMod", "AN1", "APKDone", "APKModY",
      "ModDroid", "RexDL", "Androeed", "RevDL", "APKCombo",
      "F-Droid", "Obtainium", "APKPure", "LiteAPKs", "ModYOLO",
      "5Play", "PDAlife", "BlackMod", "Sbenny", "FMHY Android"
    ],
    Array.from({ length: 20 }, (_, i) => `Android game APK, XAPK, or mod repository #${i + 1} for mobile devices.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/android-iosguide#android-${i + 1}`)
  ),
  ...makeSites(
    "books",
    "bok",
    [
      "Anna's Archive", "Z-Library", "LibGen", "WeLib", "OceanofPDF",
      "PDF Drive", "Sci-Hub", "Dokumen.pub", "PDF Room", "PDFCoffee",
      "EbookPDF", "Mobilism Books", "AudioBookBay", "VK Docs", "MyAnonamouse",
      "IRC Bookz", "FMHY Reading", "OpenSLUM", "Internet Archive Books", "Open Library"
    ],
    Array.from({ length: 20 }, (_, i) => `E-book, textbook, or reference PDF/EPUB archive #${i + 1}.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/readingpiracyguide#ebooks-${i + 1}`)
  ),
  ...makeSites(
    "manga",
    "mng",
    [
      "MangaDex", "MangaFire", "Weeb Central", "Comick", "Bato.to",
      "MangaKatana", "MangaReader", "MangaPark", "MangaDot", "OniSaga",
      "Manganato", "TCB Scans", "Asura Scans", "Nyaa Manga", "Rawkuma",
      "FMHY Manga", "MANGA Plus", "WEBTOON", "Mihon", "HakuNeko"
    ],
    Array.from({ length: 20 }, (_, i) => `Manga, manhwa, or manhua reader and archive source #${i + 1}.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/readingpiracyguide#manga-${i + 1}`)
  ),
  ...makeSites(
    "comics",
    "com",
    [
      "GetComics", "ReadComicOnline", "BatCave", "ZipComic", "Comics-All",
      "XOXOComics", "ComicExtra", "OceComic", "ComicsCodes", "YSK Comics",
      "OldComicsWorld", "ComicBookPlus", "Digital Comic Museum", "4chan /co/", "GlobalComix",
      "Panel Syndicate", "Comic CSE", "FMHY Comics", "CDisplayEx", "YACReader"
    ],
    Array.from({ length: 20 }, (_, i) => `Comic book, single-issue, or graphic novel source #${i + 1}.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/readingpiracyguide#comics-${i + 1}`)
  ),
  ...makeSites(
    "premium_apps",
    "prm",
    [
      "FileCR", "Mobilism Apps", "APKDone Apps", "APKModY Apps", "LiteAPKs Apps",
      "Get Into PC", "Taiwebs", "Softonic Mirrors", "F-Droid", "Obtainium",
      "GitHub Releases", "FMHY Software", "iK4us", "CracksHash", "Nsane Forums",
      "TeamOS", "Mondo", "MajorGeeks", "PortableApps", "SourceForge"
    ],
    Array.from({ length: 20 }, (_, i) => `Full-version or unlocked software and mobile application source #${i + 1}.`),
    Array.from({ length: 20 }, (_, i) => `https://fmhy.net/downloadingpiracyguide#software-${i + 1}`)
  )
];

const CATEGORY_MAP = new Map();
CATEGORY_LAYOUT.forEach((row) => {
  row.items.forEach((cat) => CATEGORY_MAP.set(cat.id, cat));
});

let pinnedIds = loadPinnedIds();
let activeCategoryId = null;

function loadPinnedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePinnedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pinnedIds));
  } catch {
    // Ignore storage quota issues in restricted environments
  }
}

function togglePin(siteId) {
  if (pinnedIds.includes(siteId)) {
    pinnedIds = pinnedIds.filter((id) => id !== siteId);
  } else {
    pinnedIds.push(siteId);
  }
  savePinnedIds();
  renderAll();
}

function getInitials(name) {
  const words = String(name || "LP").trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return String(name || "LP").slice(0, 2).toUpperCase();
}

function createLogoElement(site) {
  if (site.logo) {
    const img = document.createElement("img");
    img.className = "site-logo";
    img.src = site.logo;
    img.alt = `${site.name} logo`;
    img.addEventListener("error", () => {
      img.replaceWith(createFallbackLogo(site.name));
    });
    return img;
  }
  return createFallbackLogo(site.name);
}

function createFallbackLogo(name) {
  const badge = document.createElement("span");
  badge.className = "logo-fallback";
  badge.textContent = getInitials(name);
  return badge;
}

function renderCategoryRows() {
  CATEGORY_LAYOUT.forEach((row) => {
    const container = document.getElementById(row.rowId);
    if (!container) return;
    container.innerHTML = "";

    row.items.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-card";
      btn.style.setProperty("--grad", cat.gradient);
      btn.innerHTML = `
        <div class="category-card-top">
          <span class="category-icon" aria-hidden="true">${cat.icon}</span>
        </div>
        <div>
          <div class="category-name">${cat.title}</div>
          <div class="category-sub">${cat.subtitle}</div>
        </div>
      `;
      btn.addEventListener("click", () => openCategory(cat.id));
      container.appendChild(btn);
    });
  });
}

function renderPinnedVault() {
  const section = document.getElementById("pinnedSection");
  const grid = document.getElementById("pinnedGrid");
  const countEl = document.getElementById("pinnedCount");

  const pinnedSites = DEFAULT_CATALOG.filter((site) => pinnedIds.includes(site.id));
  countEl.textContent = `${pinnedSites.length} SAVED`;

  if (!pinnedSites.length) {
    section.classList.add("hidden");
    grid.innerHTML = "";
    return;
  }

  section.classList.remove("hidden");
  grid.innerHTML = "";

  pinnedSites.forEach((site) => {
    const chip = document.createElement("div");
    chip.className = "pinned-chip";

    const main = document.createElement("div");
    main.className = "pinned-chip-main";
    main.appendChild(createLogoElement(site));

    const title = document.createElement("span");
    title.className = "pinned-chip-title";
    title.textContent = site.name;
    main.appendChild(title);

    const actions = document.createElement("div");
    actions.className = "pinned-chip-actions";

    const openLink = document.createElement("a");
    openLink.className = "mini-open-btn";
    openLink.href = site.url;
    openLink.target = "_blank";
    openLink.rel = "noopener noreferrer";
    openLink.textContent = "OPEN";

    const unpinBtn = document.createElement("button");
    unpinBtn.type = "button";
    unpinBtn.className = "fav-btn active";
    unpinBtn.title = "Remove from Pinned Vault";
    unpinBtn.textContent = "★";
    unpinBtn.addEventListener("click", () => togglePin(site.id));

    actions.appendChild(openLink);
    actions.appendChild(unpinBtn);

    chip.appendChild(main);
    chip.appendChild(actions);
    grid.appendChild(chip);
  });
}

function createSiteBox(site, showCategoryLabel = false) {
  const isPinned = pinnedIds.includes(site.id);
  const catMeta = CATEGORY_MAP.get(site.category);

  const box = document.createElement("article");
  box.className = "site-box";

  const top = document.createElement("div");
  top.className = "site-box-top";

  const identity = document.createElement("div");
  identity.className = "site-identity";
  identity.appendChild(createLogoElement(site));

  const nameWrap = document.createElement("div");
  nameWrap.className = "site-name-wrap";

  const nameEl = document.createElement("div");
  nameEl.className = "site-name";
  nameEl.textContent = site.name;
  nameWrap.appendChild(nameEl);

  if (showCategoryLabel && catMeta) {
    const tag = document.createElement("div");
    tag.className = "site-cat-tag";
    tag.textContent = catMeta.title;
    nameWrap.appendChild(tag);
  }

  identity.appendChild(nameWrap);

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.className = `fav-btn ${isPinned ? "active" : ""}`;
  favBtn.setAttribute("aria-pressed", String(isPinned));
  favBtn.title = isPinned ? "Unpin site" : "Pin site to vault";
  favBtn.textContent = isPinned ? "★" : "☆";
  favBtn.addEventListener("click", () => togglePin(site.id));

  top.appendChild(identity);
  top.appendChild(favBtn);

  const openBtn = document.createElement("a");
  openBtn.className = "open-btn";
  openBtn.href = site.url;
  openBtn.target = "_blank";
  openBtn.rel = "noopener noreferrer";
  openBtn.textContent = "OPEN";

  const desc = document.createElement("p");
  desc.className = "site-desc";
  desc.textContent = site.description;

  box.appendChild(top);
  box.appendChild(openBtn);
  box.appendChild(desc);

  return box;
}

function openCategory(categoryId) {
  activeCategoryId = categoryId;
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeCategory() {
  activeCategoryId = null;
  renderAll();
}

function renderSearchResults(query) {
  const trimmed = query.trim().toLowerCase();
  const searchSection = document.getElementById("searchResultsSection");
  const resultsList = document.getElementById("searchResultsList");
  const countEl = document.getElementById("searchCount");
  const homeView = document.getElementById("homeView");
  const categoryView = document.getElementById("categoryView");

  if (!trimmed) {
    searchSection.classList.add("hidden");
    resultsList.innerHTML = "";
    if (activeCategoryId) {
      homeView.classList.add("hidden");
      categoryView.classList.remove("hidden");
    } else {
      categoryView.classList.add("hidden");
      homeView.classList.remove("hidden");
    }
    return;
  }

  homeView.classList.add("hidden");
  categoryView.classList.add("hidden");
  searchSection.classList.remove("hidden");

  const matches = DEFAULT_CATALOG.filter((site) => {
    const catTitle = (CATEGORY_MAP.get(site.category)?.title || "").toLowerCase();
    return (
      site.name.toLowerCase().includes(trimmed) ||
      site.description.toLowerCase().includes(trimmed) ||
      catTitle.includes(trimmed)
    );
  });

  countEl.textContent = `${matches.length} MATCHES`;
  resultsList.innerHTML = "";

  if (!matches.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = `No entries matched "${query.trim()}".`;
    resultsList.appendChild(empty);
    return;
  }

  matches.forEach((site) => resultsList.appendChild(createSiteBox(site, true)));
}

function renderActiveCategory() {
  const categoryView = document.getElementById("categoryView");
  const listEl = document.getElementById("categorySitesList");
  const titleEl = document.getElementById("activeCategoryTitle");
  const subEl = document.getElementById("activeCategorySubtitle");

  if (!activeCategoryId || !CATEGORY_MAP.has(activeCategoryId)) {
    categoryView.classList.add("hidden");
    return;
  }

  const meta = CATEGORY_MAP.get(activeCategoryId);
  titleEl.textContent = meta.title;
  subEl.textContent = meta.subtitle;

  const sites = DEFAULT_CATALOG.filter((s) => s.category === activeCategoryId);
  listEl.innerHTML = "";
  sites.forEach((site) => listEl.appendChild(createSiteBox(site, false)));
}

function renderAll() {
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const query = searchInput ? searchInput.value : "";

  if (clearBtn) {
    clearBtn.classList.toggle("hidden", query.trim().length === 0);
  }

  renderPinnedVault();
  renderActiveCategory();
  renderSearchResults(query);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCategoryRows();
  renderAll();

  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const backBtn = document.getElementById("backBtn");

  searchInput.addEventListener("input", renderAll);
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderAll();
    searchInput.focus();
  });
  backBtn.addEventListener("click", closeCategory);
});