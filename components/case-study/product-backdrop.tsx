/**
 * The animated pixel background of a product page: little drawings of things
 * from that product, scattered so some show around every panel. Each sprite is
 * a grid of characters; a letter is a colour and "." is empty.
 */
import type { AnalysisId } from "@/lib/case-content/analysis";
import type { ProjectThemeId } from "@/lib/project-themes";

const COLORS: Record<string, string> = {
  k: "#231b2e", w: "#f6eedb", y: "#ffd966", o: "#f08a3c", r: "#e0584e",
  p: "#ff9fb5", g: "#7fc96b", d: "#4e9a5a", b: "#6fb7e8", t: "#b4683f",
  s: "#c9ced8", v: "#a78be8",
};

type Sprite = string[];

/* NIVA: a potted plant, a flower, a watering can, a leaf */
const PLANT: Sprite = ["...g....", ".g.g.gg.", ".gggggg.", "..gddg..", "...dd...", ".tttttt.", "..tttt..", "..tttt.."];
const FLOWER: Sprite = ["..pp....", ".pyyp...", ".pyyp...", "..pp....", "..d..gg.", "..d.gg..", "..dgg...", "..d....."];
const CAN: Sprite = [".....bb...", "....b..b..", "b..bbbbbb.", "bb.bbbbbbb", ".bbbbbbbbb", "...bbbbbbb", "...bbbbbb."];
const LEAF: Sprite = [".....ggg", "...ggggg", "..gggdgg", ".gggdggg", ".ggdggg.", ".gdggg..", ".dgg....", "d......."];

/* ElderCare: a heart, a house, a pill, a first-aid kit */
const HEART: Sprite = [".rr..rr.", "rwrrrrrr", "rrrrrrrr", "rrrrrrrr", ".rrrrrr.", "..rrrr..", "...rr..."];
const HOUSE: Sprite = ["...rr...", "..rrrr..", ".rrrrrr.", "rrrrrrrr", ".wwwwww.", ".wbwwtw.", ".wwwwtw."];
const PILL: Sprite = [".....rr.", "....rrrr", "...wrrrr", "..wwwrr.", ".wwwww..", "wwwww...", "wwww....", ".ww....."];
const KIT: Sprite = ["..kkkk..", "..k..k..", "wwwwwwww", "wwwrrwww", "wrrrrrrw", "wrrrrrrw", "wwwrrwww", "wwwwwwww"];

/* Souly: a bar chart, a magnifier, a database, a sparkle */
const CHART: Sprite = ["......y.", "......y.", "...b..y.", "...b..y.", "p..b..y.", "p..b..y.", "p..b..y.", "wwwwwwww"];
const LENS: Sprite = [".wwww...", "wbbbbw..", "wbwbbw..", "wbbbbw..", "wbbbbw..", ".wwwwt..", "......t.", ".......t"];
const DATA: Sprite = [".vvvvvv.", "vwwwwwwv", ".vvvvvv.", "vvvvvvvv", ".wwwwww.", "vvvvvvvv", "vvvvvvvv", ".vvvvvv."];
const SPARKLE: Sprite = ["...y...", "...y...", "..yyy..", "yyywyyy", "..yyy..", "...y...", "...y..."];

/* Freebuff: a robot, code brackets, an undo arrow, an approval tick */
const ROBOT: Sprite = ["...p....", "...s....", ".ssssss.", ".skkkks.", ".skgkgs.", ".skkkks.", ".ssssss.", "..s..s.."];
const CODE: Sprite = ["..g....g..", ".g......g.", "g...ww...g", ".g.ww...g.", "..gw...g.."];
const UNDO: Sprite = ["..y.....", ".yy.....", "yyyyyy..", ".yy...y.", "..y....y", ".......y", "......y.", "..yyyy.."];
const TICK: Sprite = [".......g", "......gg", ".....gg.", "g...gg..", "gg.gg...", ".ggg....", "..g....."];

/* Swiggy: a burger, a delivery bag, a scooter, a map pin */
const BURGER: Sprite = [".oooooo.", "owoowooo", "oooooooo", "gggggggg", "tttttttt", "yyyyyyyy", "oooooooo", ".oooooo."];
const BAG: Sprite = ["..kkkk..", "..k..k..", "wwwwwwww", "wwwwwwww", "wwoooww.", "wwoooww.", "wwwwwwww", "wwwwwwww"];
const SCOOTER: Sprite = ["........k.", "ww......k.", "ww.....kk.", "wwwwwwwwk.", ".wwwwwwww.", ".kk....kk.", "kssk..kssk", ".kk....kk."];
const PIN: Sprite = [".rrrr.", "rrrrrr", "rrwwrr", "rrwwrr", "rrrrrr", ".rrrr.", "..rr..", "..rr.."];

/* Duolingo teardown: a speech bubble, a streak flame, a book, a trophy */
const BUBBLE: Sprite = [".wwwwww.", "wwwwwwww", "wkwkwkww", "wwwwwwww", ".wwwwww.", "..ww....", ".w......"];
const FLAME: Sprite = ["...o....", "...oo...", "..ooo.o.", ".oooooo.", ".ooyyoo.", "ooyyyyoo", ".oyyyyo.", "..oooo.."];
const BOOK: Sprite = ["bbbb.bbbb.", "bwwwbwwwb.", "bwkwbwkwb.", "bwwwbwwwb.", "bwkwbwkwb.", "bwwwbwwwb.", "bbbbbbbbb."];
const TROPHY: Sprite = ["yyyyyyyy", "y.yyyy.y", "y.yyyy.y", ".yyyyyy.", "...yy...", "...yy...", "..tttt..", ".tttttt."];

/* UGLY beauty brand: a lipstick, a bottle, a refill loop, a hand mirror */
const LIPSTICK: Sprite = ["..rr..", ".rrr..", ".rrr..", ".rrr..", ".ssss.", ".yyyy.", ".yyyy.", ".yyyy."];
const BOTTLE: Sprite = ["..kk..", "..kk..", ".pppp.", "pppppp", "pwwwwp", "pwwwwp", "pppppp", ".pppp."];
const REFILL: Sprite = ["..ggg...", ".g...ggg", "g.....gg", "g....g.g", "g.g....g", "gg.....g", "ggg...g.", "...ggg.."];
const MIRROR: Sprite = [".yyyy.", "ybbbby", "ybwbby", "ybbbby", ".yyyy.", "..tt..", "..tt..", "..tt.."];

/* LanguageTest: a marked essay, a pencil, a globe, a letter in a bubble */
const ESSAY: Sprite = ["wwwwwww", "wkkkkkw", "wwwwwww", "wrrrwww", "wwwwwww", "wkkkkkw", "wwwwwww", "wkkkwww"];
const PENCIL: Sprite = [".....pp.", "....yppp", "...yyyp.", "..yyyy..", ".yyyy...", "wyyy....", "wwy.....", "kw......"];
const GLOBE: Sprite = ["..bbbb..", ".bggbbb.", "bgggbbgb", "bbggbggb", "bbbgbggb", "bbbbbgbb", ".bbgbbb.", "..bbbb.."];
const LETTER: Sprite = ["vvvvvvvv", "vvvwwvvv", "vvwvvwvv", "vvwwwwvv", "vvwvvwvv", "vvvvvvvv", "..vv....", ".v......"];

const SETS: Record<ProjectThemeId | AnalysisId, Sprite[]> = {
  niva: [PLANT, FLOWER, CAN, LEAF],
  eldercare: [HEART, HOUSE, PILL, KIT],
  souly: [CHART, LENS, DATA, SPARKLE],
  freebuff: [ROBOT, CODE, UNDO, TICK],
  swiggy: [BURGER, BAG, SCOOTER, PIN],
  duolingo: [BUBBLE, FLAME, BOOK, TROPHY],
  ugly: [LIPSTICK, BOTTLE, REFILL, MIRROR],
  languagetest: [ESSAY, PENCIL, GLOBE, LETTER],
};

const COLS = 9;
const ROWS = 7;
const MOTION = ["px-float", "px-float px-late", "px-twinkle", "px-sway"];

function Pixels({ sprite }: { sprite: Sprite }) {
  return (
    <svg viewBox={`0 0 ${sprite[0].length} ${sprite.length}`} shapeRendering="crispEdges" className="h-full w-full">
      {sprite.flatMap((row, y) => [...row].map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={COLORS[c]} />)))}
    </svg>
  );
}

export function ProductBackdrop({ id, color }: { id: ProjectThemeId | AnalysisId; color: string }) {
  const sprites = SETS[id];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: color }}>
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        // Alternate rows are shifted and each drawing nudged, so it doesn't read as a grid.
        const left = ((col + (row % 2) * 0.5) / COLS) * 100 + ((i * 7) % 5) - 1;
        const top = (row / ROWS) * 100 + ((i * 11) % 7);
        return (
          <div key={i} className="absolute h-8 w-8 opacity-80 sm:h-11 sm:w-11" style={{ left: `${left}%`, top: `${top}%` }}>
            <div className={`h-full w-full ${MOTION[(i * 3) % MOTION.length]}`}>
              <Pixels sprite={sprites[(col + row * 3) % sprites.length]} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
