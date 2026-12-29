/**
 * The animated pixel wallpapers, all drawn on a 320×180 grid. Open windows
 * cover the upper part and phones crop the sides, so each scene keeps its
 * subject low and in the middle.
 */
import { Cloud, P, PixelDesk, Plant } from "./pixel-desk";

const INK = "#231b2e";
const SKIN = "#d99a6c";
const HAIR = "#2e2029";
const TOP = "#d9604c";
const PAPER = "#f6eedb";
const GOLD = "#ffd966";
const PINK = "#ff9fb5";
const MINT = "#9fd8cb";

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges" className="h-full w-full">
      {children}
    </svg>
  );
}

/** The same character in every scene; (x, y) is the top left of the hair. */
function Her({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="px-breathe">
        <P x={0} y={3} w={26} h={24} c={HAIR} />
        <P x={3} y={0} w={20} h={3} c={HAIR} />
        <P x={4} y={8} w={18} h={17} c={SKIN} />
        <P x={4} y={6} w={18} h={3} c={HAIR} />
        <g className="px-blink">
          <P x={8} y={14} w={2} h={2} c={INK} />
          <P x={16} y={14} w={2} h={2} c={INK} />
        </g>
        <P x={10} y={20} w={6} c="#8d4a3c" />
        <P x={9} y={25} w={8} h={3} c={SKIN} />
        <P x={-3} y={28} w={32} h={20} c={TOP} />
        <P x={1} y={26} w={24} h={3} c={TOP} />
      </g>
    </g>
  );
}

const Stars = ({ n, depth }: { n: number; depth: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <P key={i} x={(i * 67 + 13) % 318} y={(i * 41 + 7) % depth} c="#fff6d5" className={i % 2 ? "px-twinkle" : "px-twinkle px-late"} />
    ))}
  </>
);

/* ---- 2: city rooftop at night ---- */
function Rooftop() {
  return (
    <Svg>
      <P x={0} y={0} w={320} h={60} c="#0f1438" />
      <P x={0} y={60} w={320} h={40} c="#1a2150" />
      <P x={0} y={100} w={320} h={80} c="#2c356b" />
      <Stars n={45} depth={90} />
      <P x={262} y={24} w={14} h={22} c="#f4f1d0" />
      <P x={258} y={28} w={22} h={14} c="#f4f1d0" />
      {[[0, 96, 30], [32, 112, 24], [58, 84, 28], [88, 120, 34], [198, 108, 26], [226, 80, 30], [258, 116, 26], [286, 94, 34]].map(([x, y, w], b) => (
        <g key={x}>
          <P x={x} y={y} w={w} h={180 - y} c="#161b3d" />
          {Array.from({ length: 18 }, (_, i) => (
            <P key={i} x={x + 4 + (i % 3) * 8} y={y + 6 + Math.floor(i / 3) * 9} w={3} h={4} c={(i * 7 + b) % 5 < 2 ? GOLD : "#2b3160"} className={(i + b) % 11 === 0 ? "px-twinkle" : undefined} />
          ))}
        </g>
      ))}
      {/* string lights */}
      {Array.from({ length: 27 }, (_, i) => {
        const y = 100 + Math.round(Math.sin((i / 26) * Math.PI) * 10);
        return (
          <g key={i}>
            <P x={i * 12} y={y} w={12} c="#0a0d24" />
            <P x={i * 12 + 4} y={y + 1} w={3} h={4} c={[GOLD, PINK, MINT][i % 3]} className={i % 2 ? "px-twinkle" : "px-twinkle px-late"} />
          </g>
        );
      })}
      {/* roof and bench */}
      <P x={0} y={156} w={320} h={4} c="#8a5a6a" />
      <P x={0} y={160} w={320} h={20} c="#5c3d52" />
      <P x={116} y={146} w={88} h={5} c="#a06a4a" />
      {[120, 196].map((x) => (
        <P key={x} x={x} y={151} w={4} h={8} c="#6b4432" />
      ))}
      <Her x={147} y={108} />
      <P x={148} y={142} w={24} h={12} c="#aab1c0" />
      <P x={157} y={146} w={6} h={4} c={PINK} className="px-twinkle" />
      <P x={141} y={145} w={6} h={4} c={SKIN} className="px-tap" />
      <P x={173} y={145} w={6} h={4} c={SKIN} className="px-tap px-late" />
      <Plant x={96} y={144} tall />
      <Plant x={212} y={144} />
      <P x={188} y={139} w={8} h={7} c={PAPER} />
      <P x={190} y={134} w={2} h={3} c="#fff" className="px-steam" />
    </Svg>
  );
}

/* ---- 3: plant nursery, for NIVA ---- */
function Nursery() {
  return (
    <Svg>
      <P x={0} y={0} w={320} h={180} c="#cfe9d8" />
      <Cloud x={60} y={30} className="px-drift" />
      <Cloud x={220} y={60} className="px-drift px-far" />
      {/* greenhouse frame */}
      {[0, 52, 104, 210, 262, 314].map((x) => (
        <P key={x} x={x} y={0} w={5} h={150} c="#f7f3e6" />
      ))}
      {[24, 78].map((y) => (
        <P key={y} x={0} y={y} w={320} h={4} c="#f7f3e6" />
      ))}
      {/* shelves of pots */}
      {[[8, 100], [8, 134], [232, 100], [232, 134]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {[6, 32, 58].map((dx) => (
            <Plant key={dx} x={x + dx} y={y - 12} tall={(dx + y) % 3 === 0} />
          ))}
          <P x={x} y={y} w={80} h={4} c="#a8734f" />
        </g>
      ))}
      <P x={0} y={150} w={320} h={30} c="#b07a58" />
      {Array.from({ length: 16 }, (_, i) => (
        <P key={i} x={i * 20 + (i % 2) * 6} y={158 + (i % 3) * 6} w={10} h={2} c="#8f5f42" />
      ))}
      <Her x={142} y={108} />
      {/* watering can */}
      <P x={170} y={138} w={18} h={12} c="#4a8fa8" />
      <P x={188} y={134} w={10} h={3} c="#4a8fa8" />
      <P x={197} y={131} w={4} h={5} c="#4a8fa8" />
      <P x={173} y={134} w={12} h={2} c="#32667a" />
      <P x={166} y={141} w={6} h={5} c={SKIN} />
      {[[200, 138], [204, 142], [198, 146]].map(([x, y], i) => (
        <P key={x} x={x} y={y} w={2} h={3} c="#5ab4e0" className={i % 2 ? "px-fall" : "px-fall px-late"} />
      ))}
      <Plant x={196} y={160} tall />
      <Plant x={110} y={158} tall />
      <Plant x={126} y={164} />
      {/* butterfly */}
      <g className="px-flutter">
        <P x={120} y={104} w={4} h={5} c={PINK} />
        <P x={126} y={104} w={4} h={5} c={PINK} />
        <P x={124} y={105} w={2} h={6} c={INK} />
      </g>
    </Svg>
  );
}

/* ---- 4: product whiteboard ---- */
function Whiteboard() {
  const notes = [GOLD, PINK, MINT];
  return (
    <Svg>
      <P x={0} y={0} w={320} h={180} c="#e8b98a" />
      <P x={38} y={58} w={244} h={96} c="#6b5a63" />
      <P x={41} y={61} w={238} h={90} c="#fbfaf4" />
      {/* three columns of notes */}
      {[48, 80, 112].map((x, col) => (
        <g key={x}>
          <P x={x} y={68} w={24} h={3} c={notes[col]} />
          {Array.from({ length: 4 - col }, (_, i) => (
            <g key={i}>
              <P x={x + 2} y={76 + i * 17} w={20} h={13} c={notes[(col + i) % 3]} />
              <P x={x + 5} y={80 + i * 17} w={14} c={INK} />
              <P x={x + 5} y={84 + i * 17} w={9} c={INK} />
            </g>
          ))}
        </g>
      ))}
      {/* user flow */}
      {[[196, 72], [240, 72], [240, 104], [196, 104]].map(([x, y], i) => (
        <g key={i}>
          <P x={x} y={y} w={28} h={18} c="#5a7fd0" />
          <P x={x + 3} y={y + 3} w={22} h={12} c="#dbe6ff" />
        </g>
      ))}
      <path d="M224 80h16M254 90v14M240 113h-16" stroke={INK} strokeWidth="2" strokeDasharray="4 3" fill="none" className="px-dash" />
      {[[200, 14], [210, 20], [220, 17], [230, 26], [240, 23], [250, 31]].map(([x, h], i) => (
        <P key={x} x={x} y={146 - h} w={6} h={h} c={notes[i % 3]} className={i % 2 ? "px-bar" : "px-bar px-late"} />
      ))}
      {/* idea bulb */}
      <g className="px-twinkle">
        <P x={153} y={72} w={14} h={14} c={GOLD} />
        <P x={156} y={86} w={8} h={5} c="#6b5a63" />
        {[[159, 64], [143, 78], [175, 78]].map(([x, y]) => (
          <P key={x} x={x} y={y} w={2} h={4} c="#e09a2f" />
        ))}
      </g>
      <P x={0} y={160} w={320} h={20} c="#8d5a45" />
      <Her x={147} y={112} />
      <P x={176} y={130} w={5} h={8} c={SKIN} className="px-tap" />
      <P x={178} y={122} w={3} h={9} c="#d94f4f" className="px-tap" />
      <Plant x={14} y={150} tall />
      <Plant x={292} y={150} tall />
      {/* cat on the floor */}
      <g transform="translate(94 150)">
        <P x={6} y={6} w={22} h={9} c="#e09a4f" className="px-breathe" />
        <P x={0} y={3} w={11} h={10} c="#e09a4f" />
        <P x={0} y={0} w={3} h={3} c="#e09a4f" />
        <P x={8} y={0} w={3} h={3} c="#e09a4f" />
        <P x={27} y={12} w={9} h={3} c="#c57f3a" className="px-tail" />
      </g>
    </Svg>
  );
}

/* ---- 5: AI explorer, under a network of stars ---- */
const NODES = [[40, 40], [78, 88], [118, 52], [160, 96], [204, 56], [246, 92], [284, 46], [160, 30]];
const LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [2, 7], [7, 4], [0, 2], [4, 6]];

function Explorer() {
  return (
    <Svg>
      <P x={0} y={0} w={320} h={70} c="#160f33" />
      <P x={0} y={70} w={320} h={40} c="#26184d" />
      <P x={0} y={110} w={320} h={70} c="#3d2266" />
      <Stars n={60} depth={130} />
      {LINKS.map(([a, b], i) => (
        <path key={i} d={`M${NODES[a][0]} ${NODES[a][1]}L${NODES[b][0]} ${NODES[b][1]}`} stroke="#8f7ae0" strokeWidth="1" strokeDasharray="3 4" fill="none" className="px-dash" />
      ))}
      {NODES.map(([x, y], i) => (
        <g key={i} className={i % 2 ? "px-twinkle" : "px-twinkle px-late"}>
          <P x={x - 3} y={y - 3} w={7} h={7} c={[MINT, PINK, GOLD][i % 3]} />
          <P x={x - 1} y={y - 1} w={3} h={3} c="#fff" />
        </g>
      ))}
      {/* a small planet to sit on */}
      <path d="M40 180v-10h20v-8h30v-6h40v-3h60v3h40v6h30v8h20v10z" fill="#6a4bb0" />
      {[[70, 168], [120, 172], [206, 166], [240, 172]].map(([x, y]) => (
        <P key={x} x={x} y={y} w={10} h={3} c="#4f3690" />
      ))}
      <Her x={134} y={108} />
      {/* robot friend */}
      <g className="px-float">
        <P x={186} y={122} w={2} h={6} c="#c9ced8" />
        <P x={184} y={119} w={6} h={4} c={PINK} className="px-twinkle" />
        <P x={174} y={128} w={26} h={20} c="#c9ced8" />
        <P x={177} y={131} w={20} h={12} c="#1d2b4a" />
        <P x={181} y={135} w={3} h={3} c={MINT} />
        <P x={190} y={135} w={3} h={3} c={MINT} />
        <P x={180} y={148} w={14} h={5} c="#aab1c0" />
        <P x={183} y={154} w={8} h={3} c={GOLD} className="px-twinkle" />
      </g>
    </Svg>
  );
}

/* ---- 6: first contact ---- */
const ALIEN = "#8fe388";

function Alien() {
  return (
    <Svg>
      <P x={0} y={0} w={320} h={70} c="#07131f" />
      <P x={0} y={70} w={320} h={40} c="#0d2433" />
      <P x={0} y={110} w={320} h={70} c="#163a45" />
      <Stars n={55} depth={120} />
      {/* ringed planet */}
      <P x={40} y={30} w={22} h={30} c="#e9896a" />
      <P x={36} y={34} w={30} h={22} c="#e9896a" />
      <P x={26} y={44} w={50} h={3} c={GOLD} />
      {/* moon surface */}
      <P x={0} y={156} w={320} h={24} c="#5b6b7a" />
      <P x={0} y={156} w={320} h={3} c="#7d8e9c" />
      {[[20, 164, 24], [78, 170, 14], [214, 168, 28], [284, 163, 18]].map(([x, y, w]) => (
        <P key={x} x={x} y={y} w={w} h={4} c="#47545f" />
      ))}
      <g className="px-abducted">
        <Her x={127} y={108} />
      </g>
      {/* flying saucer and its beam */}
      <g className="px-ufo">
        <path d="M236 62h28l18 94h-64z" fill={ALIEN} fillOpacity="0.28" className="px-beam" />
        <P x={240} y={40} w={20} h={10} c={MINT} />
        <P x={226} y={50} w={48} h={8} c="#c9ced8" />
        <P x={234} y={58} w={32} h={4} c="#8e96a8" />
        {[230, 242, 254, 266].map((x, i) => (
          <P key={x} x={x} y={52} w={4} h={4} c={i % 2 ? PINK : GOLD} className={i % 2 ? "px-twinkle" : "px-twinkle px-late"} />
        ))}
      </g>
      {/* the alien, waving */}
      <g transform="translate(174 120)">
        <g className="px-breathe">
          <P x={5} y={-6} w={2} h={8} c={ALIEN} />
          <P x={17} y={-6} w={2} h={8} c={ALIEN} />
          <P x={3} y={-10} w={6} h={5} c={PINK} className="px-twinkle" />
          <P x={15} y={-10} w={6} h={5} c={PINK} className="px-twinkle px-late" />
          <P x={2} y={1} w={20} h={3} c={ALIEN} />
          <P x={0} y={4} w={24} h={14} c={ALIEN} />
          <P x={4} y={8} w={6} h={6} c={INK} />
          <P x={14} y={8} w={6} h={6} c={INK} />
          <P x={5} y={9} w={2} h={2} c="#fff" />
          <P x={15} y={9} w={2} h={2} c="#fff" />
          <P x={9} y={15} w={6} c={INK} />
          <P x={5} y={18} w={14} h={14} c="#6f7fd6" />
          <P x={6} y={32} w={4} h={4} c={ALIEN} />
          <P x={14} y={32} w={4} h={4} c={ALIEN} />
          <P x={1} y={20} w={4} h={8} c={ALIEN} />
        </g>
        <g className="px-wave">
          <P x={19} y={20} w={5} h={4} c={ALIEN} />
          <P x={23} y={13} w={4} h={8} c={ALIEN} />
          <P x={22} y={9} w={6} h={5} c={ALIEN} />
        </g>
      </g>
      <Plant x={98} y={144} />
    </Svg>
  );
}

export const PIXEL_SCENES = [
  { id: "desk", name: "My Desk", color: "#33406e", Scene: PixelDesk },
  { id: "rooftop", name: "Rooftop Night", color: "#0f1438", Scene: Rooftop },
  { id: "nursery", name: "Plant Nursery", color: "#cfe9d8", Scene: Nursery },
  { id: "board", name: "Idea Board", color: "#e8b98a", Scene: Whiteboard },
  { id: "explorer", name: "AI Explorer", color: "#160f33", Scene: Explorer },
  { id: "alien", name: "Alien Friend", color: "#07131f", Scene: Alien },
];
