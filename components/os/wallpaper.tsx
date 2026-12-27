/**
 * Original Bliss-style wallpaper: blue sky, soft clouds, one big green hill.
 * (Drawn from scratch — not Microsoft's photograph.) Hidden when a solid
 * colour is chosen in Settings, via --wallpaper-opacity.
 */
export function Wallpaper() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0"
      style={{ opacity: "var(--wallpaper-opacity, 1)" }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f63c8" />
            <stop offset="0.55" stopColor="#5a9be0" />
            <stop offset="1" stopColor="#bcdcf7" />
          </linearGradient>
          <linearGradient id="wp-hill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7cc443" />
            <stop offset="0.5" stopColor="#4a9d2a" />
            <stop offset="1" stopColor="#2f7a1c" />
          </linearGradient>
          <linearGradient id="wp-hill-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fd05a" />
            <stop offset="1" stopColor="#5eaa34" />
          </linearGradient>
          <filter id="wp-blur" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <rect width="1440" height="900" fill="url(#wp-sky)" />

        {/* clouds */}
        <g fill="#ffffff" opacity="0.92" filter="url(#wp-blur)">
          <ellipse cx="260" cy="190" rx="150" ry="34" />
          <ellipse cx="350" cy="168" rx="100" ry="32" />
          <ellipse cx="190" cy="172" rx="80" ry="26" />
          <ellipse cx="900" cy="120" rx="170" ry="30" />
          <ellipse cx="990" cy="100" rx="110" ry="28" />
          <ellipse cx="1220" cy="270" rx="140" ry="26" />
          <ellipse cx="620" cy="300" rx="120" ry="22" opacity="0.8" />
        </g>

        {/* distant hill + big foreground hill */}
        <path
          d="M0 560 C 220 500, 460 520, 700 560 C 960 604, 1180 520, 1440 556 L1440 900 L0 900 Z"
          fill="url(#wp-hill-back)"
        />
        <path
          d="M0 690 C 240 560, 560 520, 860 580 C 1100 628, 1300 600, 1440 570 L1440 900 L0 900 Z"
          fill="url(#wp-hill)"
        />
        <path
          d="M0 760 C 300 700, 620 720, 900 770 C 1120 808, 1300 790, 1440 760 L1440 900 L0 900 Z"
          fill="#2f7a1c"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}
