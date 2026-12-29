/**
 * Line doodles behind each case page: small drawings about the product,
 * repeated as a tile and stroked in the page's own light ink, so the backdrop
 * stays one colour family. Each drawing sits in a 48 x 48 box.
 */

const SPARKLE = "M24 8l4 12 12 4-12 4-4 12-4-12-12-4 12-4z";
const BUBBLE = "M6 10h36v22H22l-10 9v-9H6zM14 18h20M14 25h12";
const HEART = "M24 40C8 30 6 22 8 16c3-8 12-8 16-1 4-7 13-7 16 1 2 6 0 14-16 24z";

const DOODLES: Record<string, string[]> = {
  // Plants and the garden market: pot, leaf, watering can, sun, basket.
  niva: [
    "M14 30h20l-3 14H17zM12 26h24v4H12zM24 26V12M24 18c-9 1-12-5-12-9 7-1 12 2 12 9M24 16c0-7 5-10 12-9 0 6-4 10-12 9",
    "M10 38C8 18 22 8 40 8c2 20-10 32-30 30zM8 42L30 18",
    "M10 20h22v20H10zM32 26l12-10M42 12l6 8M14 20c0-10 14-10 14 0",
    "M24 15a9 9 0 1 0 .1 0M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4",
    "M8 22h32l-4 20H12zM16 22c0-18 16-18 16 0M18 28v8M24 28v8M30 28v8",
    SPARKLE,
  ],
  // The data analyst: bars, database, question, line chart, magnifier.
  souly: [
    "M6 6v36h36M14 36V24M24 36V14M34 36V28",
    "M10 12c0-8 28-8 28 0s-28 8-28 0v24c0 8 28 8 28 0V12M10 24c0 8 28 8 28 0",
    BUBBLE,
    "M6 38l12-14 8 8 16-20M34 12h8v8",
    "M20 8a12 12 0 1 0 .1 0M29 29l13 13",
    SPARKLE,
  ],
  // Care at home: house, heart, pill, clock, phone.
  eldercare: [
    "M6 22L24 7l18 15M11 19v22h26V19M20 41V29h8v12",
    HEART,
    "M12 26L26 12a7 7 0 0 1 10 10L22 36a7 7 0 0 1-10-10zM19 19l10 10",
    "M24 8a16 16 0 1 0 .1 0M24 15v10l7 4",
    "M14 6h20v36H14zM21 36h6M19 18h10M19 24h10",
    "M4 26h10l4-10 8 18 5-12 3 4h10",
  ],
  // The agent workspace: window, undo, file, check, cursor.
  freebuff: [
    "M6 9h36v30H6zM6 17h36M11 13h.5M16 13h.5M14 25l6 4-6 4M24 33h10",
    "M16 10L8 18l8 8M8 18h20a11 11 0 0 1 0 22H18",
    "M12 6h16l8 8v28H12zM28 6v8h8M18 24h12M18 31h12",
    "M24 8a16 16 0 1 0 .1 0M16 24l6 6 11-12",
    "M14 8l24 18-11 2 7 12-6 3-6-12-8 8z",
    SPARKLE,
  ],
  // Food delivery: scooter, bag, map pin, burger, clock.
  swiggy: [
    "M12 32a6 6 0 1 0 .1 0M36 32a6 6 0 1 0 .1 0M18 38h12l6-14-4-12h-6M6 30V20h16v12",
    "M10 16h28l-3 26H13zM18 16c0-12 12-12 12 0",
    "M24 6c-18 0-14 22 0 36 14-14 18-36 0-36zM24 14a6 6 0 1 0 .1 0",
    "M8 20c0-16 32-16 32 0zM8 26l5 3 5-3 6 3 6-3 5 3 5-3M9 34h30c0 8-4 8-8 8H17c-4 0-8 0-8-8z",
    "M24 8a16 16 0 1 0 .1 0M24 15v10l7 4",
    "M4 18h12M2 26h10M6 34h8",
  ],
  // Onboarding a language learner: mic, speech, letters, funnel, streak, phone.
  duolingo: [
    "M19 10a5 5 0 0 1 10 0v12a5 5 0 0 1-10 0zM12 22a12 12 0 0 0 24 0M24 34v8M17 42h14",
    BUBBLE,
    "M8 36l8-24 8 24M11 28h10M30 20h12v16H30v-8h12",
    "M6 8h36L29 25v13l-10 5V25z",
    "M24 6c2 10 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 6-12 0 5 2 7 4 7-2-8 0-14 2-19z",
    "M14 6h20v36H14zM21 36h6M19 16h10M19 23h6",
  ],
  // Beauty: hand mirror, lipstick, brush, bottle, flower.
  ugly: [
    "M24 4a13 13 0 1 0 .1 0M19 12l-4 8M24 30v14M20 44h8",
    "M16 26h16v18H16zM19 26V14l10-8v20M16 34h16",
    "M30 6l12 12-10 10-12-12zM23 20L6 37l5 5 17-17",
    "M18 6h12v8H18zM14 18l4-4h12l4 4v24H14zM14 26h20M14 34h20",
    "M24 18a6 6 0 1 0 .1 0M24 18c-6-16 8-16 4 0M30 23c14-9 17 4 0 5M28 30c10 13-4 18-5 0M19 29c-13 10-18-3-1-6M19 20C7 9 19 2 22 18",
    SPARKLE,
  ],
  // Fixing one writing mistake: marked essay, pencil, speech, globe, tick.
  languagetest: [
    "M10 6h28v36H10zM16 14h16M16 21h16M16 30l3-3 3 3 3-3 3 3 3-3M16 36h8",
    "M34 6l8 8-26 26-10 2 2-10zM29 11l8 8",
    BUBBLE,
    "M24 6a18 18 0 1 0 .1 0M6 24h36M24 6c-12 10-12 26 0 36M24 6c12 10 12 26 0 36",
    "M24 8a16 16 0 1 0 .1 0M16 24l6 6 11-12",
    SPARKLE,
  ],
};

// Where drawings sit in the tile: x, y, tilt. Each of the six appears twice or more.
const SPOTS = [
  [8, 8, -12], [86, 26, 9], [168, 4, -6], [242, 30, 12],
  [34, 82, 8], [118, 98, -10], [202, 80, 6], [272, 112, -8],
  [6, 160, -5], [84, 176, 11], [164, 158, -12], [234, 188, 7],
  [42, 244, 10], [124, 252, -7], [198, 238, 9], [268, 260, -11],
];

export function doodleTile(id: string, ink: string) {
  const drawings = DOODLES[id];
  const shapes = (drawings ? SPOTS : [])
    .map(([x, y, tilt], i) => {
      // Stepping by five mixes the drawings so neighbours differ.
      const d = drawings[(i * 5) % drawings.length];
      const at = `translate(${x} ${y}) rotate(${tilt} 24 24) scale(1.05)`;
      // A second, fainter pass slightly off the first, like going over a line.
      return (
        `<path transform="${at}" filter="url(#a)" d="${d}"/>` +
        `<path transform="${at} translate(.8 -.6) rotate(2.5 24 24)" filter="url(#b)" stroke-opacity=".6" stroke-width="1.1" d="${d}"/>`
      );
    })
    .join("");
  // Noise nudges every line, so nothing is ruler straight.
  const wobble = (name: string, seed: number) =>
    `<filter id="${name}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="3.6" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" fill="none" stroke="${ink}" stroke-opacity="0.24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${wobble("a", 3)}${wobble("b", 11)}${shapes}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
