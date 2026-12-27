/**
 * Y2K scrapbook layer: sticker, hand-drawn arrow + note, stars, squiggle.
 * Purely decorative (aria-hidden, pointer-events none) and sits between the
 * wallpaper and the icons/windows. Desktop viewport only.
 */

const INK = "#1f2430";

function Star({ className, color = "#ffd23f" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 2.5l2.7 6.2 6.8.6-5.1 4.5 1.5 6.7L12 17l-5.9 3.5 1.5-6.7L2.5 9.3l6.8-.6Z"
        fill={color}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Scrapbook() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] hidden lg:block">
      {/* sticker, taped to the hill */}
      <div className="absolute bottom-10 left-10 -rotate-3">
        <div className="relative border-2 border-[#2b3a67] bg-[#fffcf4] px-4 py-3 shadow-[4px_4px_0_0_rgba(31,36,48,0.55)]">
          <span className="absolute -top-2.5 left-6 h-4 w-16 rotate-[-6deg] bg-[#ffd23f]/80" />
          <p className="font-display text-xl font-black uppercase leading-none tracking-tight text-[#1f2430]">
            Welcome to
            <br />
            my world!
          </p>
          <p className="mt-1.5 font-hand text-lg leading-none text-[#0b5fd8]">
            Shally&apos;s personal workspace · Product &amp; AI
          </p>
        </div>
      </div>

      {/* stars + squiggle */}
      <Star className="absolute bottom-40 right-24 h-8 w-8 rotate-12" />
      <Star className="absolute bottom-24 right-44 h-5 w-5 -rotate-6" color="#ff7eb6" />
      <Star className="absolute bottom-52 left-[44%] h-6 w-6 rotate-3" color="#ffffff" />
      <svg viewBox="0 0 120 24" className="absolute bottom-16 right-16 h-6 w-28" fill="none" stroke="#fffcf4" strokeWidth="4" strokeLinecap="round">
        <path d="M4 12c10-14 20 14 30 0s20 14 30 0 20 14 30 0 10 6 20 0" />
      </svg>
    </div>
  );
}
