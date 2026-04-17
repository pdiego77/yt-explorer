export default function Logo() {
  return (
    <div className="flex items-center gap-2.5" data-testid="logo">
      {/* Custom inline SVG logo: play button + magnifier motif */}
      <svg
        aria-label="YT Explorer logo"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
        {/* Play triangle */}
        <polygon points="12,10 24,16 12,22" fill="white" />
        {/* Lens circle overlay (bottom-right) */}
        <circle cx="23" cy="23" r="5" fill="var(--color-surface)" stroke="var(--color-primary)" strokeWidth="2" />
        <line x1="27" y1="27" x2="30" y2="30" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span
        style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700, letterSpacing: "-0.02em" }}
        className="text-[var(--color-text)]"
      >
        YT<span className="text-[var(--color-primary)]">Explorer</span>
      </span>
    </div>
  );
}
