import {ArrowLeft, ExternalLink, Search, Star, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {CategoryIcon} from './components/CategoryIcon';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PWAInstallButton} from './components/PWAInstallButton';
import {getInitials, SiteCard} from './components/SiteCard';
import {
  CATEGORY_LAYOUT,
  CATEGORY_MAP,
  type CategoryId,
  CUSTOM_URLS_STORAGE_KEY,
  DEFAULT_CATALOG,
  STORAGE_KEY,
} from './data/catalog';

function loadPinnedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function loadCustomUrls(): Record<string, string> {
  try {
    const raw = localStorage.getItem(CUSTOM_URLS_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const result: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string' && v.trim()) {
          result[k] = v;
        }
      }
      return result;
    }
    return {};
  } catch {
    return {};
  }
}

export default function App() {
  const [pinnedIds, setPinnedIds] = useState<string[]>(loadPinnedIds);
  const [customUrls, setCustomUrls] = useState<Record<string, string>>(loadCustomUrls);
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pinnedIds));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [pinnedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_URLS_STORAGE_KEY, JSON.stringify(customUrls));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [customUrls]);

  const togglePin = (siteId: string) => {
    setPinnedIds((prev) =>
      prev.includes(siteId) ? prev.filter((id) => id !== siteId) : [...prev, siteId]
    );
  };

  const handleSaveCustomUrl = (siteId: string, url: string) => {
    setCustomUrls((prev) => {
      const next = {...prev};
      if (url) {
        next[siteId] = url;
      } else {
        delete next[siteId];
      }
      return next;
    });
  };

  const pinnedSites = useMemo(
    () => DEFAULT_CATALOG.filter((site) => pinnedIds.includes(site.id)),
    [pinnedIds]
  );

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchMatches = useMemo(() => {
    if (!trimmedQuery) return [];
    return DEFAULT_CATALOG.filter((site) => {
      const catTitle = (CATEGORY_MAP.get(site.category)?.title ?? '').toLowerCase();
      return (
        site.name.toLowerCase().includes(trimmedQuery) ||
        site.description.toLowerCase().includes(trimmedQuery) ||
        catTitle.includes(trimmedQuery)
      );
    });
  }, [trimmedQuery]);

  const activeCategoryMeta = activeCategoryId ? CATEGORY_MAP.get(activeCategoryId) : undefined;
  const activeCategorySites = useMemo(
    () => (activeCategoryId ? DEFAULT_CATALOG.filter((s) => s.category === activeCategoryId) : []),
    [activeCategoryId]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<CategoryId, number>();
    for (const site of DEFAULT_CATALOG) {
      counts.set(site.category, (counts.get(site.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const handleOpenCategory = (categoryId: CategoryId) => {
    setActiveCategoryId(categoryId);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleResetHome = () => {
    setActiveCategoryId(null);
    setSearchQuery('');
  };

  const gridColsClass = (cols: 1 | 2 | 3 | 4): string => {
    switch (cols) {
      case 4:
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
      case 3:
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
      case 2:
        return 'grid-cols-1 sm:grid-cols-2';
      case 1:
        return 'grid-cols-1';
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-100">
      <header className="sticky top-0 z-40 border-b border-sky-400/20 bg-[#07090f]/90 backdrop-blur-md">
        <div className="max-w-[1120px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3 sm:gap-6">
          <button
            type="button"
            onClick={handleResetHome}
            className="flex items-center gap-2.5 shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f5d4] rounded-lg"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg font-display font-extrabold text-sm tracking-wider text-[#07090f] bg-gradient-to-br from-[#00f5d4] to-[#3a86ff] shadow-[0_0_14px_rgba(0,245,212,0.3)]">
              LP
            </span>
            <span className="font-display text-xl font-black tracking-[0.14em] text-[#00f5d4] whitespace-nowrap">
              LIPU
            </span>
          </button>

          <div className="relative flex-1 max-w-md min-w-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="searchInput"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search categories or sites..."
              aria-label="Search LIPU directory"
              autoComplete="off"
              className="w-full min-h-[42px] pl-9 pr-10 py-2 rounded-lg border border-sky-400/20 bg-[#0e1320] text-sm text-slate-100 placeholder:text-slate-400 outline-none focus:border-[#00f5d4] focus:ring-2 focus:ring-[#00f5d4]/20 transition"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md text-slate-400 hover:text-[#ff2a85] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="shrink-0">
            <PWAInstallButton />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1120px] mx-auto px-4 pt-5 pb-16">
        {pinnedSites.length > 0 && (
          <section className="mb-8" aria-label="Pinned Vault">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-400/15">
              <h2 className="font-display text-sm font-bold tracking-[0.14em] uppercase text-[#00f5d4]">
                Pinned Vault
              </h2>
              <span className="font-mono-num text-xs font-semibold text-slate-400">
                {pinnedSites.length} saved
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {pinnedSites.map((site) => (
                <div
                  key={site.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#ffb703]/35 bg-[#121829] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-md shrink-0 inline-flex items-center justify-center font-display font-extrabold text-xs text-[#07090f] bg-gradient-to-br from-[#00f5d4] to-[#9b5de5]"
                    >
                      {getInitials(site.name)}
                    </span>
                    <span className="text-sm font-bold text-slate-100 truncate">
                      {site.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={customUrls[site.id] || site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#00f5d4]/70 bg-[#00f5d4]/12 text-[#00f5d4] font-display font-bold text-xs tracking-wider uppercase hover:bg-[#00f5d4] hover:text-[#07090f] transition-colors whitespace-nowrap"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => togglePin(site.id)}
                      aria-label={`Remove ${site.name} from Pinned Vault`}
                      title="Remove from Pinned Vault"
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-[#ffb703]/60 bg-[#ffb703]/15 text-[#ffb703] hover:bg-[#ffb703]/25 transition-colors cursor-pointer"
                    >
                      <Star className="w-4 h-4" fill="currentColor" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {trimmedQuery ? (
          <section aria-label="Search Results">
            <div className="flex items-center justify-between pb-2 mb-4 border-b border-slate-400/15">
              <h2 className="font-display text-sm font-bold tracking-[0.14em] uppercase text-[#00f5d4]">
                Search Results
              </h2>
              <span className="font-mono-num text-xs font-semibold text-slate-400">
                {searchMatches.length} {searchMatches.length === 1 ? 'match' : 'matches'}
              </span>
            </div>

            {searchMatches.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sky-400/25 p-8 text-center text-sm text-slate-400">
                No entries matched &ldquo;{searchQuery.trim()}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchMatches.map((site) => (
                  <SiteCard
                    key={site.id}
                    site={site}
                    customUrl={customUrls[site.id]}
                    isPinned={pinnedIds.includes(site.id)}
                    onTogglePin={togglePin}
                    onSaveCustomUrl={handleSaveCustomUrl}
                    showCategoryLabel
                  />
                ))}
              </div>
            )}
          </section>
        ) : activeCategoryId && activeCategoryMeta ? (
          <section aria-label={activeCategoryMeta.title}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-400/15">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setActiveCategoryId(null)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#ff2a85]/70 bg-[#ff2a85]/12 text-[#ff79b4] font-display font-bold text-xs tracking-wider uppercase hover:bg-[#ff2a85] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2a85]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>All Sections</span>
                </button>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-wide text-[#00f5d4]">
                    {activeCategoryMeta.title}
                  </h2>
                  <p className="text-sm text-slate-400">{activeCategoryMeta.subtitle}</p>
                </div>
              </div>
              <span className="font-mono-num text-xs font-semibold text-slate-400">
                {activeCategorySites.length} sources
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeCategorySites.map((site) => (
                <SiteCard
                  key={site.id}
                  site={site}
                  customUrl={customUrls[site.id]}
                  isPinned={pinnedIds.includes(site.id)}
                  onTogglePin={togglePin}
                  onSaveCustomUrl={handleSaveCustomUrl}
                />
              ))}
            </div>
          </section>
        ) : (
          <div className="space-y-8">
            {CATEGORY_LAYOUT.map((row) => (
              <section key={row.id} aria-labelledby={`heading-${row.id}`}>
                <div className="flex items-center justify-between pb-2 mb-3.5 border-b border-slate-400/15">
                  <h2
                    id={`heading-${row.id}`}
                    className="font-display text-sm font-bold tracking-[0.14em] uppercase text-[#00f5d4]"
                  >
                    {row.label}
                  </h2>
                </div>

                <div className={`grid gap-3.5 ${gridColsClass(row.cols)}`}>
                  {row.items.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleOpenCategory(cat.id)}
                      style={{background: cat.gradient}}
                      className="group flex flex-col justify-between gap-4 text-left w-full min-h-[120px] p-4 rounded-xl border border-sky-400/20 text-slate-100 hover:-translate-y-0.5 hover:border-[#00f5d4] hover:shadow-[0_10px_24px_rgba(0,0,0,0.45),0_0_16px_rgba(0,245,212,0.18)] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f5d4]"
                    >
                      <div className="flex items-center justify-between w-full gap-2">
                        <span
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/30 border border-white/10"
                          style={{color: cat.accentColor}}
                        >
                          <CategoryIcon categoryId={cat.id} className="w-5 h-5" />
                        </span>
                        <span className="font-mono-num text-xs font-medium text-slate-300/80">
                          {categoryCounts.get(cat.id) ?? 0} sources
                        </span>
                      </div>

                      <div>
                        <div className="font-display text-base font-extrabold tracking-wide text-slate-100 group-hover:text-[#00f5d4] transition-colors">
                          {cat.title}
                        </div>
                        <div className="text-sm text-slate-300 mt-0.5 leading-snug">
                          {cat.subtitle}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <OfflineIndicator />
    </div>
  );
}
