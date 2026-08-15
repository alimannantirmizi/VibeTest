export interface Accent {
  /** Gradient start */
  from: string;
  /** Gradient end */
  to: string;
  /** Glow color (rgba) for shadows/blooms */
  glow: string;
}

/**
 * Each built-in course gets a hand-picked accent drawn from its world:
 * Nimbus the cloud city (amber sky), the Atelier of Minds (violet/magenta),
 * the Sapphire Realm (azure), the Verdant Grid (emerald→sky).
 * Generated courses fall back to a deterministic pick so they still feel styled.
 */
const THEMES: Record<string, Accent> = {
  'aws-saa-c03': { from: '#fbbf24', to: '#fb7185', glow: 'rgba(251, 146, 60, 0.55)' },
  'claude-architect': { from: '#a855f7', to: '#ec4899', glow: 'rgba(168, 85, 247, 0.55)' },
  'az-900': { from: '#38bdf8', to: '#6366f1', glow: 'rgba(56, 189, 248, 0.55)' },
  'gcp-cdl': { from: '#34d399', to: '#38bdf8', glow: 'rgba(52, 211, 153, 0.5)' },
};

const FALLBACKS: Accent[] = [
  { from: '#f472b6', to: '#a855f7', glow: 'rgba(244, 114, 182, 0.5)' },
  { from: '#22d3ee', to: '#34d399', glow: 'rgba(34, 211, 238, 0.5)' },
  { from: '#f59e0b', to: '#ef4444', glow: 'rgba(245, 158, 11, 0.5)' },
  { from: '#818cf8', to: '#22d3ee', glow: 'rgba(129, 140, 248, 0.5)' },
  { from: '#fb7185', to: '#fbbf24', glow: 'rgba(251, 113, 133, 0.5)' },
];

export function courseAccent(id: string): Accent {
  if (THEMES[id]) return THEMES[id];
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return FALLBACKS[h % FALLBACKS.length];
}

/** Inline CSS custom properties to hang an accent on any element. */
export function accentVars(a: Accent): React.CSSProperties {
  return {
    ['--accent-from' as string]: a.from,
    ['--accent-to' as string]: a.to,
    ['--accent-glow' as string]: a.glow,
  };
}
