import { ExternalLink, Pencil, Plus, Link2 } from 'lucide-react';
import type { Link } from '../backend';

interface LinkBoxProps {
  index: number;
  link: Link;
  onEdit: () => void;
}

// Vibrant gradient palette for each slot
const BOX_GRADIENTS = [
  'from-teal-500 to-cyan-400',
  'from-amber-500 to-orange-400',
  'from-violet-500 to-purple-400',
  'from-rose-500 to-pink-400',
  'from-emerald-500 to-green-400',
  'from-sky-500 to-blue-400',
];

const BOX_SHADOWS = [
  'shadow-teal-500/30',
  'shadow-amber-500/30',
  'shadow-violet-500/30',
  'shadow-rose-500/30',
  'shadow-emerald-500/30',
  'shadow-sky-500/30',
];

function normalizeUrl(url: string): string {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

function getDomain(url: string): string {
  try {
    const normalized = normalizeUrl(url);
    const u = new URL(normalized);
    return u.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export default function LinkBox({ index, link, onEdit }: LinkBoxProps) {
  const isEmpty = !link.url.trim();
  const gradient = BOX_GRADIENTS[index % BOX_GRADIENTS.length];
  const shadow = BOX_SHADOWS[index % BOX_SHADOWS.length];
  const normalizedUrl = normalizeUrl(link.url);

  if (isEmpty) {
    return (
      <button
        onClick={onEdit}
        className={`
          relative flex flex-col items-center justify-center
          min-h-[120px] rounded-2xl
          bg-app-card border-2 border-dashed border-app-border
          hover:border-accent-teal hover:bg-app-card-hover
          active:scale-95 transition-all duration-200
          group cursor-pointer w-full
        `}
        aria-label={`Add link to slot ${index + 1}`}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-app-border/60 flex items-center justify-center group-hover:bg-accent-teal/20 transition-colors">
            <Plus className="w-5 h-5 text-app-subtitle group-hover:text-accent-teal transition-colors" />
          </div>
          <span className="text-xs font-semibold text-app-subtitle group-hover:text-accent-teal transition-colors tracking-wide uppercase">
            Add Link
          </span>
        </div>
        <span className="absolute top-2 right-2 text-[10px] font-bold text-app-border/60 group-hover:text-accent-teal/60">
          {index + 1}
        </span>
      </button>
    );
  }

  const label = link.displayLabel.trim() || getDomain(link.url);

  return (
    <div className="relative group">
      <a
        href={normalizedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`
          flex flex-col justify-between
          min-h-[120px] rounded-2xl p-4
          bg-gradient-to-br ${gradient}
          shadow-lg ${shadow}
          active:scale-95 transition-all duration-200
          cursor-pointer block
          hover:shadow-xl hover:brightness-105
        `}
        aria-label={`Open ${label}`}
      >
        <div className="flex items-start justify-between">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Link2 className="w-4 h-4 text-white" />
          </div>
          <ExternalLink className="w-4 h-4 text-white/70 mt-0.5" />
        </div>

        <div className="mt-3">
          <p className="text-white font-bold text-sm leading-tight line-clamp-2 break-all">
            {label}
          </p>
          {link.displayLabel.trim() && (
            <p className="text-white/70 text-[11px] mt-0.5 truncate">
              {getDomain(link.url)}
            </p>
          )}
        </div>
      </a>

      {/* Edit button — stops propagation so it doesn't trigger the anchor */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onEdit();
        }}
        className="
          absolute top-2 right-2
          w-7 h-7 rounded-lg
          bg-black/20 hover:bg-black/40
          flex items-center justify-center
          opacity-0 group-hover:opacity-100 group-focus-within:opacity-100
          transition-all duration-150
          backdrop-blur-sm
        "
        aria-label={`Edit link ${index + 1}`}
      >
        <Pencil className="w-3.5 h-3.5 text-white" />
      </button>

      <span className="absolute bottom-2 right-3 text-[10px] font-bold text-white/40">
        {index + 1}
      </span>
    </div>
  );
}
