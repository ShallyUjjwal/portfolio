/**
 * Original animated pixel wallpaper: a desk by a window. Drawn on a 320×180
 * grid. The person sits in the middle so phones, which crop the sides, still
 * show them. Motion lives in globals.css and stops for reduced-motion users.
 */

const INK = "#231b2e";
const SKIN = "#d99a6c";
const HAIR = "#2e2029";
const TOP = "#d9604c";
const LEAF = "#4f9d5a";
const LEAF_LIGHT = "#7cc46b";
const POT = "#c4683f";
const PAPER = "#f6eedb";

/** One block of pixels. */
export const P = ({ x, y, w = 1, h = 1, c, className }: { x: number; y: number; w?: number; h?: number; c: string; className?: string }) => (
  <rect x={x} y={y} width={w} height={h} style={{ fill: c }} className={className} />
);

export const Cloud = ({ x, y, className }: { x: number; y: number; className: string }) => (
  <g className={className}>
    <P x={x + 8} y={y} w={14} h={4} c="#fdf3e7" />
    <P x={x + 3} y={y + 4} w={28} h={4} c="#fdf3e7" />
    <P x={x} y={y + 8} w={36} h={4} c="#fdf3e7" />
    <P x={x + 4} y={y + 12} w={26} h={2} c="#e9cfd0" />
  </g>
);

export function Plant({ x, y, tall = false }: { x: number; y: number; tall?: boolean }) {
  const top = tall ? y - 24 : y - 14;
  return (
    <g>
      <g className="px-sway">
        <P x={x + 6} y={top} w={2} h={y - top} c={LEAF} />
        <P x={x + 1} y={top + 2} w={5} h={4} c={LEAF_LIGHT} />
        <P x={x + 8} y={top - 2} w={5} h={5} c={LEAF} />
        <P x={x - 1} y={top + 9} w={7} h={4} c={LEAF} />
        <P x={x + 8} y={top + 7} w={7} h={4} c={LEAF_LIGHT} />
        {tall && (
          <>
            <P x={x + 1} y={top + 17} w={5} h={4} c={LEAF_LIGHT} />
            <P x={x + 8} y={top + 15} w={6} h={4} c={LEAF} />
          </>
        )}
      </g>
      <P x={x} y={y} w={14} h={3} c="#dd8353" />
      <P x={x + 1} y={y + 3} w={12} h={9} c={POT} />
    </g>
  );
}

export function PixelDesk() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges" className="h-full w-full">
      {/* evening sky */}
      <P x={0} y={0} w={320} h={40} c="#33406e" />
      <P x={0} y={40} w={320} h={28} c="#5a5590" />
      <P x={0} y={68} w={320} h={22} c="#96669c" />
      <P x={0} y={90} w={320} h={20} c="#d27f8c" />
      <P x={0} y={110} w={320} h={70} c="#f2a97e" />
      <g style={{ display: "inline" }}>
      {[[18, 14], [66, 30], [104, 10], [151, 24], [203, 8], [246, 33], [297, 18], [128, 47], [277, 55], [40, 56]].map(([x, y], i) => (
        <P key={x} x={x} y={y} c="#fff6d5" w={i % 3 ? 1 : 2} h={i % 3 ? 1 : 2} className={i % 2 ? "px-twinkle" : "px-twinkle px-late"} />
      ))}
      </g>
      {/* sun */}
      <g style={{ display: "inline" }}>
        <P x={250} y={88} w={16} h={24} c="#ffd98a" />
        <P x={246} y={92} w={24} h={16} c="#ffd98a" />
      </g>
      <Cloud x={30} y={28} className="px-drift" />
      <Cloud x={150} y={52} className="px-drift px-far" />
      <Cloud x={240} y={16} className="px-drift px-farthest" />
      {/* hills */}
      <path d="M0 122h24v-6h28v-6h34v6h30v8h36v-6h30v-8h40v-4h34v8h28v6h36v60H0z" style={{ fill: "#6d5a86" }} />
      <path d="M0 136h40v-6h44v6h40v6h48v-8h40v-6h46v8h62v44H0z" style={{ fill: "#4c4670" }} />

      {/* window frame */}
      <P x={0} y={0} w={320} h={5} c="#7a4a3a" />
      {[0, 74, 243, 314].map((x) => (
        <P key={x} x={x} y={0} w={6} h={150} c="#7a4a3a" />
      ))}

      {/* sticky notes on the frame */}
      {[[239, 116, "#ffd966"], [251, 122, "#ff9fb5"], [237, 130, "#9fd8cb"]].map(([x, y, c]) => (
        <g key={x}>
          <P x={x as number} y={y as number} w={11} h={11} c={c as string} />
          <P x={(x as number) + 2} y={(y as number) + 3} w={7} c={INK} />
          <P x={(x as number) + 2} y={(y as number) + 6} w={5} c={INK} />
        </g>
      ))}

      {/* chair */}
      <P x={140} y={128} w={40} h={24} c="#3d5a73" />

      {/* person */}
      <g className="px-breathe">
        <P x={147} y={108} w={26} h={24} c={HAIR} />
        <P x={150} y={105} w={20} h={3} c={HAIR} />
        <P x={151} y={113} w={18} h={17} c={SKIN} />
        <P x={151} y={111} w={18} h={3} c={HAIR} />
        <P x={151} y={114} w={5} h={2} c={HAIR} />
        <g className="px-blink">
          <P x={155} y={119} w={2} h={2} c={INK} />
          <P x={163} y={119} w={2} h={2} c={INK} />
        </g>
        <P x={157} y={125} w={6} c="#8d4a3c" />
        <P x={153} y={123} w={2} c="#e07f6c" />
        <P x={165} y={123} w={2} c="#e07f6c" />
        <P x={156} y={130} w={8} h={3} c={SKIN} />
        <P x={144} y={133} w={32} h={19} c={TOP} />
        <P x={148} y={131} w={24} h={3} c={TOP} />
      </g>

      {/* desk */}
      <P x={0} y={150} w={320} h={4} c="#c98d5b" />
      <P x={0} y={154} w={320} h={26} c="#9a6242" />
      {[30, 98, 214, 286].map((x) => (
        <P key={x} x={x} y={162} w={22} h={2} c="#7a4a3a" />
      ))}

      {/* laptop, seen from behind */}
      <P x={145} y={136} w={30} h={16} c="#c9ced8" />
      <P x={147} y={138} w={26} h={12} c="#aab1c0" />
      <path d="M157 141h2v1h2v-1h2v1h1v2h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-2h1z" fill="#ef6f7c" />
      <P x={141} y={151} w={38} h={2} c="#e5e8ee" />
      {/* typing hands */}
      <P x={139} y={147} w={6} h={4} c={SKIN} className="px-tap" />
      <P x={175} y={147} w={6} h={4} c={SKIN} className="px-tap px-late" />

      {/* chai */}
      <P x={129} y={142} w={9} h={9} c={PAPER} />
      <P x={138} y={144} w={2} h={4} c={PAPER} />
      <P x={129} y={145} w={9} h={2} c="#d9604c" />
      <P x={131} y={137} w={2} h={3} c="#fff" className="px-steam" />
      <P x={135} y={135} w={2} h={3} c="#fff" className="px-steam px-late" />

      {/* monitor with a living chart */}
      <P x={188} y={122} w={34} h={24} c={INK} />
      <P x={190} y={124} w={30} h={20} c="#16324a" />
      {[[193, 8, "#7fe0c3"], [199, 13, "#ffd966"], [205, 10, "#7fe0c3"], [211, 16, "#ff9fb5"]].map(([x, h, c], i) => (
        <P key={x} x={x as number} y={142 - (h as number)} w={4} h={h as number} c={c as string} className={`px-bar ${i % 2 ? "px-late" : ""}`} />
      ))}
      <P x={203} y={146} w={4} h={3} c={INK} />
      <P x={197} y={149} w={16} h={2} c={INK} />

      <Plant x={108} y={138} tall />
      <Plant x={272} y={138} />
      <Plant x={52} y={138} tall />

      {/* sleeping cat */}
      <g>
        <P x={228} y={142} w={22} h={9} c="#e09a4f" className="px-breathe" />
        <P x={222} y={139} w={11} h={10} c="#e09a4f" />
        <P x={222} y={136} w={3} h={3} c="#e09a4f" />
        <P x={230} y={136} w={3} h={3} c="#e09a4f" />
        <P x={224} y={143} w={2} c={INK} />
        <P x={229} y={143} w={2} c={INK} />
        <P x={249} y={148} w={9} h={3} c="#c57f3a" className="px-tail" />
        <g className="px-steam" fill="#fff6d5">
          <path d="M234 130h4v1l-2 2h2v1h-4v-1l2-2h-2z" />
        </g>
      </g>
    </svg>
  );
}
