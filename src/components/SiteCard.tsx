import {Check, ExternalLink, Pencil, RotateCcw, Search, Star, X} from 'lucide-react';
import {useState} from 'react';
import {CATEGORY_MAP, type SiteEntry} from '../data/catalog';

interface SiteCardProps {
  site: SiteEntry;
  customUrl?: string;
  isPinned: boolean;
  onTogglePin: (siteId: string) => void;
  onSaveCustomUrl: (siteId: string, url: string) => void;
  showCategoryLabel?: boolean;
}

export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function formatHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function normalizeUserUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function SiteCard({
  site,
  customUrl,
  isPinned,
  onTogglePin,
  onSaveCustomUrl,
  showCategoryLabel = false,
}: SiteCardProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draftUrl, setDraftUrl] = useState(customUrl ?? (site.hasDirectUrl ? site.url : ''));
  const [urlError, setUrlError] = useState('');

  const categoryMeta = CATEGORY_MAP.get(site.category);
  const activeUrl = customUrl || site.url;
  const isDirect = Boolean(customUrl) || site.hasDirectUrl;

  const handleOpenEdit = () => {
    setDraftUrl(customUrl ?? (site.hasDirectUrl ? site.url : ''));
    setUrlError('');
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      onSaveCustomUrl(site.id, '');
      setIsEditing(false);
      return;
    }
    const normalized = normalizeUserUrl(trimmed);
    if (!normalized) {
      setUrlError('Enter a valid website address (e.g. https://example.com).');
      return;
    }
    onSaveCustomUrl(site.id, normalized);
    setIsEditing(false);
  };

  const handleReset = () => {
    onSaveCustomUrl(site.id, '');
    setDraftUrl(site.hasDirectUrl ? site.url : '');
    setUrlError('');
    setIsEditing(false);
  };

  return (
    <article className="rounded-xl border border-sky-400/20 bg-[#121829] p-4 flex flex-col gap-3 transition-colors hover:border-[#00f5d4]/45">
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          {site.logo && !logoFailed ? (
            <img
              src={site.logo}
              alt={`${site.name} logo`}
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="w-10 h-10 rounded-lg object-cover shrink-0 border border-white/15"
            />
          ) : (
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-lg shrink-0 inline-flex items-center justify-center font-display font-extrabold text-xs tracking-wider text-[#07090f] bg-gradient-to-br from-[#00f5d4] to-[#9b5de5]"
            >
              {getInitials(site.name)}
            </span>
          )}

          <div className="min-w-0">
            <h3 className="text-base font-bold text-slate-100 truncate">
              {site.name}
            </h3>
            <p className="text-xs text-slate-400 truncate">
              {showCategoryLabel && categoryMeta ? (
                <>
                  <span className="text-[#c084fc] font-medium">{categoryMeta.title}</span>
                  <span aria-hidden="true"> · </span>
                </>
              ) : null}
              <span>{isDirect ? formatHostname(activeUrl) : 'Web search · Set URL'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleOpenEdit}
            aria-label={`Set link for ${site.name}`}
            title="Set or edit website URL"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-[#0e1320] text-slate-400 hover:text-[#00f5d4] hover:border-[#00f5d4]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f5d4]"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onTogglePin(site.id)}
            aria-pressed={isPinned}
            aria-label={isPinned ? `Unpin ${site.name} from vault` : `Pin ${site.name} to vault`}
            title={isPinned ? 'Unpin site' : 'Pin site to vault'}
            className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f5d4] ${
              isPinned
                ? 'border-[#ffb703] bg-[#ffb703]/15 text-[#ffb703]'
                : 'border-slate-700/80 bg-[#0e1320] text-slate-400 hover:text-slate-200 hover:border-slate-500'
            }`}
          >
            <Star
              className="w-4 h-4"
              fill={isPinned ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-2 rounded-lg border border-sky-400/20 bg-[#0e1320] p-3">
          <label className="block text-xs font-medium text-slate-300" htmlFor={`url-${site.id}`}>
            Website URL for {site.name}
          </label>
          <input
            id={`url-${site.id}`}
            type="text"
            value={draftUrl}
            onChange={(e) => {
              setDraftUrl(e.target.value);
              setUrlError('');
            }}
            placeholder="https://example.com"
            autoFocus
            className="w-full min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-700 bg-[#07090f] text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-[#00f5d4]"
          />
          {urlError && <p className="text-xs text-[#ff79b4]">{urlError}</p>}
          <div className="flex items-center gap-2 pt-1">
            <button
              type="submit"
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00f5d4] text-[#07090f] font-bold text-xs cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Save</span>
            </button>
            {customUrl && (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 text-xs hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="min-h-[38px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-slate-400 text-xs hover:text-slate-200 ml-auto cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cancel</span>
            </button>
          </div>
        </form>
      ) : (
        <a
          href={activeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-display font-extrabold text-sm tracking-widest uppercase transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00f5d4] ${
            isDirect
              ? 'text-[#07090f] bg-gradient-to-r from-[#00f5d4] to-[#38bdf8] shadow-[0_0_16px_rgba(0,245,212,0.22)] hover:brightness-110'
              : 'text-slate-100 bg-[#0e1320] border border-[#00f5d4]/45 hover:border-[#00f5d4] hover:text-[#00f5d4]'
          }`}
        >
          <span>{isDirect ? 'Open' : `Find ${site.name}`}</span>
          {isDirect ? (
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
        </a>
      )}

      <p className="text-sm text-slate-300 leading-relaxed">{site.description}</p>
    </article>
  );
}
