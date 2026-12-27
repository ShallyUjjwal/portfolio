/**
 * SHALLY OS 1.0 — Art-directed homepage poster composition.
 *
 * The desktop wallpaper layer: oversized typography, geometric shapes,
 * technical annotations, arrows, and stickers composed asymmetrically —
 * "a graphic designer in 1995 designing a personal computer interface with
 * today's design knowledge." Sits behind the icon grid; pointer-events none.
 */

const INK = "#111111";
const RED = "#e74732";
const COBALT = "#3157a6";
const YELLOW = "#e2b83f";
const GREEN = "#42634f";
const PURPLE = "#68518f";

/**
 * Responsive poster: uses a fixed 1440×900 viewBox scaled to cover the
 * viewport via preserveAspectRatio="xMidYMid slice" so the composition
 * stays art-directed at any size.
 */
export function DesktopPoster() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {/* oversized name — bottom-left anchoring the composition */}
        <text
          x="620"
          y="852"
          fontFamily="var(--font-archivo), sans-serif"
          fontWeight="900"
          fontSize="188"
          letterSpacing="-6"
          fill={INK}
        >
          SHALLY
        </text>
        <text
          x="625"
          y="800"
          fontFamily="var(--font-archivo), sans-serif"
          fontWeight="900"
          fontSize="64"
          letterSpacing="14"
          fill={RED}
        >
          PORTFOLIO / 2026
        </text>

        {/* PRODUCT × DATA × AI stacked block, top-right */}
        <g transform="translate(1058 96)">
          <rect x="-14" y="-34" width="330" height="170" fill={INK} />
          <text x="0" y="0" fontFamily="var(--font-mono), monospace" fontWeight="700" fontSize="26" fill="#f3ebdd">
            PRODUCT
          </text>
          <text x="0" y="44" fontFamily="var(--font-mono), monospace" fontWeight="700" fontSize="26" fill={YELLOW}>
            ×DATA
          </text>
          <text x="0" y="88" fontFamily="var(--font-mono), monospace" fontWeight="700" fontSize="26" fill={COBALT}>
            ×AI
          </text>
          <text x="0" y="126" fontFamily="var(--font-mono), monospace" fontSize="13" fill="#f3ebdd" opacity="0.75">
            SYSTEM 1.0 · SHALLY.OS
          </text>
        </g>

        {/* technical annotations */}
        <text x="60" y="590" fontFamily="var(--font-mono), monospace" fontSize="12" fill={INK} opacity="0.72">
          BOOT SEQUENCE ............................. OK
        </text>
        <text x="60" y="612" fontFamily="var(--font-mono), monospace" fontSize="12" fill={INK} opacity="0.72">
          LOADING PORTFOLIO ......................... OK
        </text>
        <text x="60" y="634" fontFamily="var(--font-mono), monospace" fontSize="12" fill={INK} opacity="0.72">
          DOUBLE-CLICK A PROJECT TO LAUNCH ..........
        </text>
        <text x="60" y="470" fontFamily="var(--font-mono), monospace" fontSize="11" fill={COBALT}>
          ← FIG 1.0 — WORKSTATION OF SHALLY UJJWAL
        </text>

        {/* geometric objects */}
        <circle cx="120" cy="180" r="64" fill={RED} />
        <circle cx="120" cy="180" r="64" stroke={INK} strokeWidth="3" fill="none" />
        <rect x="205" y="150" width="86" height="86" fill={YELLOW} stroke={INK} strokeWidth="3" />
        <path d="M132 300l40 68H92Z" fill={COBALT} stroke={INK} strokeWidth="3" strokeLinejoin="miter" />
        {/* halftone dot cluster */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 6 }).map((__, col) => (
            <circle key={`${row}-${col}`} cx={228 + col * 14} cy={264 + row * 14} r="2.6" fill={INK} opacity="0.55" />
          )),
        )}

        {/* arrows + markers */}
        <g stroke={INK} strokeWidth="3" fill="none">
          <path d="M330 190 C 380 190, 400 210, 430 236" />
          <path d="M430 236l-14 -4M430 236l-2 -14" />
        </g>
        <g stroke={RED} strokeWidth="3" fill="none">
          <path d="M980 320 C 940 380, 900 420, 860 440" />
          <path d="M860 440l16 0M860 440l6 -15" />
        </g>

        {/* project wordmark stickers, per-project colors */}
        <g transform="translate(700 470) rotate(-4)">
          <rect x="0" y="0" width="120" height="42" fill={GREEN} stroke={INK} strokeWidth="2.5" />
          <text x="60" y="29" textAnchor="middle" fontFamily="var(--font-archivo), sans-serif" fontWeight="900" fontSize="21" fill="#f3ebdd">
            NIVA
          </text>
        </g>
        <g transform="translate(840 500) rotate(3)">
          <rect x="0" y="0" width="120" height="42" fill="#2f7a72" stroke={INK} strokeWidth="2.5" />
          <text x="60" y="27" textAnchor="middle" fontFamily="var(--font-archivo), sans-serif" fontWeight="900" fontSize="14" fill="#f3ebdd">
            ELDERCARE
          </text>
        </g>
        <g transform="translate(985 468) rotate(-2)">
          <rect x="0" y="0" width="120" height="42" fill={PURPLE} stroke={INK} strokeWidth="2.5" />
          <text x="60" y="29" textAnchor="middle" fontFamily="var(--font-archivo), sans-serif" fontWeight="900" fontSize="21" fill="#f3ebdd">
            SOULY
          </text>
        </g>

        {/* system status chip, top-left of composition */}
        <g transform="translate(60 60)">
          <rect x="0" y="0" width="240" height="30" fill={INK} />
          <text x="12" y="21" fontFamily="var(--font-mono), monospace" fontSize="13" fill="#f3ebdd">
            ● SHALLY OS 1.0 — READY
          </text>
        </g>

        {/* big faded watermark word, right edge */}
        <text
          x="1330"
          y="760"
          fontFamily="var(--font-archivo), sans-serif"
          fontWeight="900"
          fontSize="120"
          fill={INK}
          opacity="0.07"
          textAnchor="middle"
        >
          OS
        </text>
      </svg>
    </div>
  );
}
