/**
 * Fixed, purely decorative atmosphere behind every screen: slow-drifting
 * color blooms over a faint star-dot grid. Freezes under prefers-reduced-motion
 * (handled in CSS). No layout impact; pointer-events disabled.
 */
export function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="orb orb-1" />
      <span className="orb orb-2" />
      <span className="orb orb-3" />
    </div>
  );
}
