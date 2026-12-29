/**
 * NIVA's three user archetypes, with hand-drawn SVG portraits. They are
 * illustrations of target users, not real people.
 */
export const LINE = "#3b2f2a";
const SAGE = "#a9bc94";
const OLIVE = "#6f7f4e";
export const LEAF = "#5c8a5a";
const CREAM = "#f6eedb";
const TERRA = "#c8704f";
const MUSTARD = "#e3b755";

export const outline = { stroke: LINE, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Leaf({ x, y, r, s = 1, fill = LEAF }: { x: number; y: number; r: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0C-13-8-13-28 0-38 13-28 13-8 0 0Z" fill={fill} {...outline} strokeWidth={2.5 / s} />
      <path d="M0-4V-28" fill="none" {...outline} strokeWidth={1.6 / s} />
    </g>
  );
}

function Pot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Leaf x={0} y={2} r={-42} s={0.8} />
      <Leaf x={0} y={2} r={40} s={0.8} fill={SAGE} />
      <Leaf x={0} y={0} r={0} />
      <path d="M-17 2h34l-5 27h-24z" fill={TERRA} {...outline} strokeWidth={2.5 / s} />
      <path d="M-20-2h40v8h-40z" fill="#d98663" {...outline} strokeWidth={2.5 / s} />
    </g>
  );
}

/** Neck, ears, head and features, shared so the three read as one set. */
export function Head({ skin }: { skin: string }) {
  return (
    <>
      <path d="M90 100h20v24q-10 9-20 0z" fill={skin} {...outline} />
      <circle cx="72" cy="83" r="6" fill={skin} {...outline} />
      <circle cx="128" cy="83" r="6" fill={skin} {...outline} />
      <path d="M73 70c0-20 12-32 27-32s27 12 27 32v10c0 20-13 33-27 33S73 100 73 80z" fill={skin} {...outline} />
      <path d="M82 71q6-4 12-1M106 70q6-3 12 1" fill="none" {...outline} strokeWidth={2.2} />
      <ellipse cx="89" cy="80" rx="3" ry="3.8" fill={LINE} />
      <ellipse cx="111" cy="80" rx="3" ry="3.8" fill={LINE} />
      <circle cx="90" cy="78.6" r="1" fill="#fff" />
      <circle cx="112" cy="78.6" r="1" fill="#fff" />
      <path d="M100 83q3 7-2 9" fill="none" {...outline} strokeWidth={2} />
      <ellipse cx="83" cy="91" rx="6" ry="3.5" fill="#d9745c" opacity=".35" />
      <ellipse cx="117" cy="91" rx="6" ry="3.5" fill="#d9745c" opacity=".35" />
    </>
  );
}

function Customer() {
  const skin = "#d99e73";
  return (
    <>
      <rect width="200" height="200" fill={SAGE} />
      <Leaf x={34} y={150} r={-28} s={1.9} fill={OLIVE} />
      <Leaf x={24} y={120} r={-58} s={1.3} />
      <Leaf x={168} y={148} r={26} s={1.9} />
      <Leaf x={180} y={112} r={52} s={1.2} fill={OLIVE} />
      {/* hair behind */}
      <path d="M100 30c-30 0-40 22-40 48 0 24-8 34-12 46 14 8 30 6 38-4h28c8 10 24 12 38 4-4-12-12-22-12-46 0-26-10-48-40-48z" fill="#33221d" {...outline} />
      <path d="M44 205c2-55 24-84 56-86 32 2 54 31 56 86z" fill={MUSTARD} {...outline} />
      <path d="M86 120q14 16 28 0" fill={skin} {...outline} />
      <Head skin={skin} />
      <path d="M73 72c-2-26 12-37 29-37 16 0 27 11 26 33-12-1-24-8-29-19-5 11-14 20-26 23z" fill="#33221d" {...outline} />
      <circle cx="71" cy="94" r="3.5" fill={TERRA} {...outline} strokeWidth={1.8} />
      <circle cx="129" cy="94" r="3.5" fill={TERRA} {...outline} strokeWidth={1.8} />
      <path d="M89 97q11 11 22 0z" fill="#fff" {...outline} strokeWidth={2.2} />
      <Pot x={100} y={158} s={1.15} />
      <path d="M62 178q10-12 22-6 6 6-2 11l-18 6zM138 178q-10-12-22-6-6 6 2 11l18 6z" fill={skin} {...outline} />
    </>
  );
}

function Vendor() {
  const skin = "#bd8159";
  return (
    <>
      <rect width="200" height="200" fill={MUSTARD} />
      <path d="M0 152h200" stroke={LINE} strokeWidth="2.5" />
      <Pot x={30} y={128} s={0.95} />
      <Pot x={174} y={126} s={1.05} />
      <path d="M38 205c2-56 28-83 62-85 34 2 60 29 62 85z" fill={OLIVE} {...outline} />
      <path d="M84 121l16 20 16-20" fill={CREAM} {...outline} />
      <Head skin={skin} />
      <path d="M73 74c-5-28 9-41 29-40 19 0 30 13 25 38-4-9-6-15-9-19-10 6-27 6-36 1-4 5-7 11-9 20z" fill="#2f2624" {...outline} />
      <path d="M76 66q-3 8-2 14M124 66q3 8 2 14" fill="none" stroke="#b9ada4" strokeWidth="3" strokeLinecap="round" />
      <path d="M89 99q11 8 22 0" fill="none" {...outline} />
      <path d="M84 96q8-7 16-1 8-6 16 1-8 7-16 2-8 5-16-2z" fill="#2f2624" {...outline} strokeWidth={1.8} />
      {/* apron */}
      <path d="M78 146h44l5 22h8l4 37H61l4-37h8z" fill={TERRA} {...outline} />
      <path d="M78 146l-8-19M122 146l8-19" fill="none" {...outline} />
      <path d="M86 178h28v14H86z" fill="none" {...outline} strokeWidth={2} />
      <Pot x={139} y={156} s={0.85} />
      <path d="M125 178q8-9 20-5 8 5 0 10l-16 5z" fill={skin} {...outline} />
    </>
  );
}

function Admin() {
  const skin = "#cf9168";
  return (
    <>
      <rect width="200" height="200" fill="#e7b9a0" />
      <Leaf x={28} y={136} r={-20} s={1.4} fill={OLIVE} />
      <Leaf x={176} y={130} r={24} s={1.5} />
      <circle cx="100" cy="30" r="17" fill="#2b1f1c" {...outline} />
      <path d="M100 34c-28 0-37 20-36 44 1 18 4 26 10 32h52c6-6 9-14 10-32 1-24-8-44-36-44z" fill="#2b1f1c" {...outline} />
      <path d="M42 205c2-55 26-83 58-85 32 2 56 30 58 85z" fill={CREAM} {...outline} />
      <path d="M42 205c2-46 18-72 42-81l16 36 16-36c24 9 40 35 42 81z" fill={OLIVE} {...outline} />
      <Head skin={skin} />
      <path d="M73 70c0-23 13-33 28-33 17 0 27 12 26 31-18 1-33-6-39-17-2 8-8 15-15 19z" fill="#2b1f1c" {...outline} />
      <g fill="none" {...outline} strokeWidth={2}>
        <circle cx="89" cy="80" r="9" />
        <circle cx="111" cy="80" r="9" />
        <path d="M98 78q2-2 4 0" />
      </g>
      <path d="M90 98q10 9 20 0" fill="none" {...outline} />
      {/* laptop */}
      <path d="M58 146h84l-4 42H62z" fill="#d9dbd3" {...outline} />
      <circle cx="100" cy="166" r="7" fill={SAGE} {...outline} strokeWidth={2} />
      <path d="M46 188h108l-6 10H52z" fill="#b9bdb2" {...outline} />
    </>
  );
}

const PERSONAS = [
  {
    id: "customer",
    role: "Customer",
    title: "Urban Plant Enthusiast",
    tint: "#eef1e4",
    badge: OLIVE,
    Art: Customer,
    alt: "Illustration of a young woman holding a small potted plant, surrounded by indoor plants",
    description: "Apartment residents looking for convenient access to plants, gardening supplies and reliable plant-care guidance.",
    goal: "Get healthy plants quickly and keep them alive.",
    pain: "Unknown sellers, uncertain stock and no help with aftercare.",
  },
  {
    id: "vendor",
    role: "Vendor",
    title: "Local Nursery Owner",
    tint: "#f8efd9",
    badge: "#9a5034",
    Art: Vendor,
    alt: "Illustration of a middle-aged man in an apron holding a plant among nursery pots",
    description: "Small and neighbourhood nurseries looking to expand their digital reach, manage inventory and receive online orders.",
    goal: "Reach more customers and earn a predictable income.",
    pain: "Limited online reach, stock mismatches and unclear earnings.",
  },
  {
    id: "admin",
    role: "Admin",
    title: "Marketplace Operations Lead",
    tint: "#f7e9e0",
    badge: "#4f5d37",
    Art: Admin,
    alt: "Illustration of a young professional woman with glasses working on a laptop",
    description: "Administrators responsible for vendor verification, catalogue quality, order oversight and marketplace operations.",
    goal: "Keep supply trustworthy, orders moving and money reconciled.",
    pain: "Manual approvals and payouts, with little support tooling.",
  },
];

export function Portrait({ id, alt, Art, className }: { id: string; alt: string; Art: () => React.JSX.Element; className: string }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={alt} className={className}>
      <clipPath id={id}>
        <circle cx="100" cy="100" r="96" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Art />
      </g>
      <circle cx="100" cy="100" r="96" fill="none" stroke={LINE} strokeWidth="3" />
    </svg>
  );
}

/** Shopping: a phone listing a plant, beside a filled bag and a location pin. */
function Shop() {
  return (
    <>
      <rect width="200" height="200" fill={SAGE} />
      <path d="M0 160h200v40H0z" fill={CREAM} {...outline} />
      <rect x="46" y="40" width="66" height="124" rx="11" fill={LINE} />
      <rect x="52" y="52" width="54" height="98" rx="4" fill="#fffaf0" />
      <Pot x={79} y={84} s={0.8} />
      <path d="M60 120h38M60 129h26" fill="none" {...outline} strokeWidth={3} />
      <rect x="60" y="136" width="38" height="9" rx="4.5" fill={TERRA} />
      <Leaf x={126} y={116} r={-22} />
      <Leaf x={146} y={116} r={20} fill={OLIVE} />
      <path d="M108 112h56l6 56h-68z" fill={MUSTARD} {...outline} />
      <path d="M122 124v-6c0-19 28-19 28 0v6" fill="none" {...outline} />
      <path d="M150 34c-12 0-20 9-20 19 0 14 20 32 20 32s20-18 20-32c0-10-8-19-20-19z" fill={TERRA} {...outline} />
      <circle cx="150" cy="53" r="7" fill={CREAM} {...outline} />
    </>
  );
}

/** Nursery: a storefront with a striped awning and stock out front. */
function Stall() {
  return (
    <>
      <rect width="200" height="200" fill={MUSTARD} />
      <path d="M38 70h124v96H38z" fill={CREAM} {...outline} />
      <path d="M52 100h44v36H52z" fill={SAGE} {...outline} />
      <path d="M74 100v36M52 118h44" fill="none" {...outline} />
      <path d="M112 100h34v66h-34z" fill={OLIVE} {...outline} />
      <circle cx="139" cy="134" r="2.5" fill={CREAM} />
      <path d="M46 46h108l18 34H28z" fill={TERRA} {...outline} />
      <path d="M68 46l-10 34h22l4-34zM116 46l4 34h22l-10-34z" fill={CREAM} {...outline} />
      <path d="M28 80q12 16 24 0 12 16 24 0 12 16 24 0 12 16 24 0 12 16 24 0 12 16 24 0" fill={TERRA} {...outline} />
      <path d="M0 166h200v34H0z" fill="#d9c9a3" {...outline} />
      <Pot x={56} y={150} s={0.75} />
      <Pot x={90} y={156} s={0.55} />
      <Pot x={166} y={146} s={0.9} />
    </>
  );
}

/** Administration: an approval checklist with a verified shield. */
function Checklist() {
  return (
    <>
      <rect width="200" height="200" fill="#e7b9a0" />
      <Leaf x={36} y={158} r={-30} s={1.5} fill={OLIVE} />
      <rect x="54" y="40" width="88" height="124" rx="9" fill={OLIVE} {...outline} />
      <rect x="62" y="52" width="72" height="104" rx="3" fill="#fffaf0" {...outline} />
      <rect x="80" y="32" width="36" height="18" rx="5" fill={MUSTARD} {...outline} />
      {[74, 100, 126].map((y) => (
        <g key={y}>
          <rect x="70" y={y - 8} width="15" height="15" rx="3" fill={SAGE} {...outline} strokeWidth={2} />
          <path d={`M73 ${y}l4 4 7-10`} fill="none" {...outline} />
          <path d={`M93 ${y - 3}h32M93 ${y + 6}h20`} fill="none" {...outline} strokeWidth={2.2} />
        </g>
      ))}
      <path d="M146 112l28 10v20c0 19-14 30-28 36-14-6-28-17-28-36v-20z" fill={TERRA} {...outline} />
      <path d="M134 143l9 9 17-19" fill="none" stroke={CREAM} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** Services: a watering can, a seedling and a trowel. */
function Services() {
  return (
    <>
      <rect width="200" height="200" fill="#b9c9c0" />
      <circle cx="152" cy="44" r="17" fill={MUSTARD} {...outline} />
      <path d="M0 160h200v40H0z" fill={CREAM} {...outline} />
      <path d="M62 80c0-30 48-30 48 0" fill="none" stroke={LINE} strokeWidth="11" strokeLinecap="round" />
      <path d="M62 80c0-30 48-30 48 0" fill="none" stroke={TERRA} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 80h72v62q-36 14-72 0z" fill={TERRA} {...outline} />
      <path d="M122 98l34-22 8 12-42 34z" fill={TERRA} {...outline} />
      <path d="M150 68l20 26 8-7-20-26z" fill="#d98663" {...outline} />
      <path d="M176 100q4 7 0 10-4-3 0-10M168 112q4 7 0 10-4-3 0-10M180 120q4 7 0 10-4-3 0-10" fill="#6fa3b8" {...outline} strokeWidth={1.6} />
      <Pot x={158} y={146} s={0.7} />
      <g transform="rotate(-28 40 152)">
        <path d="M34 118h12v26H34z" fill={OLIVE} {...outline} />
        <path d="M30 144h20l-3 24-7 10-7-10z" fill="#d9dbd3" {...outline} />
      </g>
    </>
  );
}

/** Customer journey: a delivered box with a plant, under a route to the door. */
function Delivery() {
  return (
    <>
      <rect width="200" height="200" fill={SAGE} />
      <path d="M0 160h200v40H0z" fill={CREAM} {...outline} />
      <path d="M36 62q40-38 78 0t58-8" fill="none" {...outline} strokeDasharray="2 9" strokeWidth={4} />
      <circle cx="36" cy="62" r="9" fill={MUSTARD} {...outline} />
      <path d="M158 34l20 16v22h-40V50z" fill={TERRA} {...outline} />
      <path d="M152 72V58h12v14z" fill={CREAM} {...outline} />
      <Pot x={100} y={86} s={1.2} />
      <path d="M52 108h96v60H52z" fill="#d9a86c" {...outline} />
      <path d="M52 108l-14-16h50l12 16 12-16h50l-14 16z" fill="#e6bb83" {...outline} />
      <path d="M92 108h16v26l-8-6-8 6z" fill={CREAM} {...outline} />
    </>
  );
}

/** Vendor journey: stocked shelves and a new order. */
function Shelves() {
  return (
    <>
      <rect width="200" height="200" fill={MUSTARD} />
      <Pot x={62} y={60} s={0.75} />
      <Pot x={104} y={60} s={0.75} />
      <Pot x={62} y={116} s={0.75} />
      <Pot x={104} y={116} s={0.75} />
      <Pot x={146} y={116} s={0.75} />
      <path d="M32 83h136v9H32zM32 139h136v9H32z" fill={OLIVE} {...outline} />
      <path d="M40 92v76M160 92v76" fill="none" {...outline} strokeWidth={5} />
      <circle cx="145" cy="52" r="23" fill={CREAM} {...outline} />
      <path d="M135 52q0-16 10-16t10 16l4 7h-28z" fill={TERRA} {...outline} />
      <path d="M140 63q5 7 10 0" fill="none" {...outline} />
    </>
  );
}

/** Admin journey: a dashboard with order and payout figures. */
function Dashboard() {
  return (
    <>
      <rect width="200" height="200" fill="#e7b9a0" />
      <path d="M0 164h200v36H0z" fill={CREAM} {...outline} />
      <path d="M88 138h24l5 28H83z" fill="#b9bdb2" {...outline} />
      <rect x="36" y="48" width="128" height="92" rx="9" fill={LINE} />
      <rect x="43" y="55" width="114" height="78" rx="3" fill="#fffaf0" />
      <path d="M52 66h44" fill="none" {...outline} strokeWidth={4} />
      <path d="M54 122V98h12v24zM72 122V86h12v36zM90 122v-18h12v18z" fill={OLIVE} {...outline} strokeWidth={2} />
      <circle cx="130" cy="97" r="19" fill={MUSTARD} {...outline} />
      <path d="M130 97V78a19 19 0 0 1 17 28z" fill={TERRA} {...outline} />
      <Pot x={170} y={140} s={0.8} />
    </>
  );
}

const JOURNEYS = [
  {
    id: "customer",
    title: "Customer Experience",
    tint: "#eef1e4",
    badge: OLIVE,
    Art: Delivery,
    alt: "Illustration of a delivery box with a plant and a route to a home",
    steps: ["Discover nearby nurseries", "Browse products", "Check availability", "Add items to a cart", "Complete checkout", "Track orders"],
  },
  {
    id: "vendor",
    title: "Vendor Experience",
    tint: "#f8efd9",
    badge: "#9a5034",
    Art: Shelves,
    alt: "Illustration of nursery shelves with potted plants and a new order alert",
    steps: ["Register a nursery", "Complete verification", "Manage products and inventory", "Receive orders", "Monitor earnings"],
  },
  {
    id: "admin",
    title: "Admin Experience",
    tint: "#f7e9e0",
    badge: "#4f5d37",
    Art: Dashboard,
    alt: "Illustration of a screen showing marketplace charts",
    steps: ["Review vendor applications", "Oversee orders", "Manage the catalogue", "Coordinate refunds", "Coordinate vendor payouts"],
  },
];

export function JourneyCards() {
  return (
    <ul className="mb-3 grid gap-3 md:grid-cols-3">
      {JOURNEYS.map(({ id, title, tint, badge, Art, alt, steps }) => (
        <li key={id} className="flex flex-col items-center rounded-2xl border border-black/10 p-3 text-[#2b2723] shadow-sm" style={{ background: tint }}>
          <Portrait id={`journey-${id}`} alt={alt} Art={Art} className="h-28 w-28" />
          <h3 className="mt-3 text-center font-sans text-sm font-bold leading-tight">{title}</h3>
          <ol className="mt-2 flex w-full flex-col gap-1.5 border-t border-black/15 pt-2">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-2 font-serif text-[13px] leading-snug">
                <span aria-hidden className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white" style={{ background: badge }}>
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ul>
  );
}

/** Retrieval: an open care guide with a leaf, under a magnifying glass. */
function Guide() {
  return (
    <>
      <rect width="200" height="200" fill={SAGE} />
      <path d="M0 162h200v38H0z" fill={CREAM} {...outline} />
      <path d="M26 78q38-16 74 6 36-22 74-6v82q-38-14-74 6-36-20-74-6z" fill={TERRA} {...outline} />
      <path d="M34 70q34-12 66 10 32-22 66-10v80q-34-10-66 10-32-20-66-10z" fill="#fffaf0" {...outline} />
      <path d="M100 80v80M46 92q18-4 40 6M46 108q18-4 40 6M46 124q18-4 40 6" fill="none" {...outline} strokeWidth={2.2} />
      <Leaf x={126} y={132} r={24} s={1.1} />
      <circle cx="142" cy="62" r="26" fill="#cfe2e6" fillOpacity=".75" {...outline} strokeWidth={5} />
      <path d="M160 82l20 22" fill="none" stroke={LINE} strokeWidth="11" strokeLinecap="round" />
    </>
  );
}

/** Tool calling: a plant with its price tag and a live, in-stock reply. */
function LiveData() {
  return (
    <>
      <rect width="200" height="200" fill={MUSTARD} />
      <path d="M0 162h200v38H0z" fill={CREAM} {...outline} />
      <Pot x={66} y={116} s={1.6} />
      <path d="M108 40h68q8 0 8 8v40q0 8-8 8h-40l-18 16 4-16h-14q-8 0-8-8V48q0-8 8-8z" fill="#fffaf0" {...outline} />
      <circle cx="117" cy="60" r="6" fill={LEAF} {...outline} strokeWidth={2} />
      <path d="M131 60h38M112 78h56" fill="none" {...outline} strokeWidth={4} />
      <path d="M116 130h34l22 18-22 18h-34z" fill={TERRA} {...outline} />
      <circle cx="152" cy="148" r="5" fill={CREAM} {...outline} strokeWidth={2} />
      <path d="M126 143h14M126 154h10" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

/** Trust: a locked padlock, so identity and data stay outside the model. */
function Lock() {
  return (
    <>
      <rect width="200" height="200" fill="#e7b9a0" />
      <path d="M0 164h200v36H0z" fill={CREAM} {...outline} />
      <Leaf x={46} y={164} r={-30} s={1.7} fill={OLIVE} />
      <Leaf x={156} y={164} r={30} s={1.7} />
      <path d="M72 100V74c0-38 56-38 56 0v26" fill="none" stroke={LINE} strokeWidth="17" />
      <path d="M72 100V74c0-38 56-38 56 0v26" fill="none" stroke="#d9dbd3" strokeWidth="11" />
      <rect x="56" y="94" width="88" height="74" rx="12" fill={OLIVE} {...outline} />
      <circle cx="100" cy="124" r="10" fill={MUSTARD} {...outline} />
      <path d="M95 132h10l3 18H92z" fill={MUSTARD} {...outline} />
    </>
  );
}

const ASSISTANT = [
  {
    id: "rag",
    title: "Knowledge-based responses (RAG)",
    tint: "#eef1e4",
    Art: Guide,
    alt: "Illustration of an open plant care guide under a magnifying glass",
    intro: "Plant-care questions are answered using a curated knowledge base. Relevant information is retrieved and provided to the language model as context.",
    label: "Examples",
    items: ["How often should I water a Snake Plant?", "What lighting conditions does a Monstera need?", "How do I identify common plant-care problems?"],
  },
  {
    id: "tools",
    title: "Live marketplace information (Tool Calling)",
    tint: "#f8efd9",
    Art: LiveData,
    alt: "Illustration of a potted plant with a price tag and a live stock reply",
    intro: "For information that changes frequently, the assistant uses predefined read-only tools to retrieve data from the application.",
    label: "Examples",
    items: ["Is Golden Pothos currently available?", "What is the price of a particular plant?", "What payment options are supported?", "What is the status of my order?"],
  },
  {
    id: "trust",
    title: "Trust and Safety",
    tint: "#f7e9e0",
    Art: Lock,
    alt: "Illustration of a locked padlock among leaves",
    intro: "Limits the assistant works within.",
    label: "Safeguards",
    items: [
      "Plant-care responses are grounded in retrieved knowledge.",
      "Live product and order information comes from application data.",
      "User identity and permissions are verified outside the language model.",
      "The assistant cannot execute arbitrary database queries.",
      "Responses are checked against retrieved information to reduce unsupported claims.",
    ],
  },
];

export function AssistantCards() {
  return (
    <>
      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {ASSISTANT.map(({ id, title, tint, Art, alt, intro, label, items }) => (
          <li key={id} className="flex flex-col items-center rounded-2xl border border-black/10 p-3 text-[#2b2723] shadow-sm" style={{ background: tint }}>
            <Portrait id={`assistant-${id}`} alt={alt} Art={Art} className="h-28 w-28" />
            <h3 className="mt-3 flex min-h-[2.5em] items-center text-center font-sans text-sm font-bold leading-tight">{title}</h3>
            <p className="mt-2 text-center font-serif text-[13px] leading-snug md:min-h-[5.6em]">{intro}</p>
            <p className="mt-3 w-full border-t border-black/15 pt-2 font-mono text-[9px] font-bold uppercase tracking-widest">{label}</p>
            <ul className="mt-1.5 flex w-full flex-col gap-1.5">
              {items.map((item) => (
                <li key={item} className="flex gap-2 font-serif text-[13px] leading-snug">
                  <svg viewBox="0 0 12 12" aria-hidden className="mt-0.5 h-3 w-3 shrink-0">
                    <path d="M1 11C1 4 5 1 11 1c0 7-4 10-10 10z" fill={LEAF} />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-3 font-serif text-[13px] leading-relaxed text-foreground/90 sm:text-[14px]">
        Policy-related responses, including returns and cancellations, are still being developed.
      </p>
    </>
  );
}

/** North Star: a bright star over completed parcels. */
function NorthStar() {
  return (
    <>
      <rect width="200" height="200" fill="#5f6f4a" />
      <path d="M0 164h200v36H0z" fill={CREAM} {...outline} />
      <path d="M100 24l13 30 33 3-25 22 8 33-29-18-29 18 8-33-25-22 33-3z" fill={MUSTARD} {...outline} />
      <path d="M44 40v12M38 46h12M160 92v12M154 98h12" fill="none" stroke={CREAM} strokeWidth="3" strokeLinecap="round" />
      <path d="M48 126h46v40H48zM106 126h46v40h-46z" fill="#d9a86c" {...outline} />
      <path d="M65 126h12v16l-6-5-6 5zM123 126h12v16l-6-5-6 5z" fill={CREAM} {...outline} strokeWidth={2} />
      <path d="M77 102h46v24H77z" fill="#e6bb83" {...outline} />
    </>
  );
}

/** Marketplace health: rising bars with a sprout on top. */
function Growth() {
  return (
    <>
      <rect width="200" height="200" fill={MUSTARD} />
      <path d="M0 162h200v38H0z" fill={CREAM} {...outline} />
      <path d="M42 162v-34h26v34zM78 162v-54h26v54zM114 162V84h26v78z" fill={OLIVE} {...outline} />
      <path d="M40 104l36-22 26 8 40-38" fill="none" {...outline} strokeWidth={5} />
      <path d="M126 48l20-4-3 20z" fill={LINE} {...outline} />
      <Pot x={164} y={132} s={1.05} />
    </>
  );
}

/** AI quality: an answer under a gauge, ticked off. */
function Gauge() {
  return (
    <>
      <rect width="200" height="200" fill="#e7b9a0" />
      <path d="M40 104a60 60 0 01120 0h-22a38 38 0 00-76 0z" fill="#fffaf0" {...outline} />
      <path d="M40 104a60 60 0 0118-43l16 16a38 38 0 00-12 27z" fill={TERRA} {...outline} />
      <path d="M142 61a60 60 0 0118 43h-22a38 38 0 00-12-27z" fill={LEAF} {...outline} />
      <path d="M100 104l26-28" fill="none" {...outline} strokeWidth={6} />
      <circle cx="100" cy="104" r="9" fill={LINE} />
      <path d="M50 124h100q8 0 8 8v30q0 8-8 8H92l-20 16 4-16H50q-8 0-8-8v-30q0-8 8-8z" fill="#fffaf0" {...outline} />
      <path d="M56 140h56M56 154h38" fill="none" {...outline} strokeWidth={4} />
      <path d="M124 147l9 9 17-19" fill="none" stroke={OLIVE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const METRICS = [
  {
    id: "north-star",
    title: "North Star Metric",
    tint: "#eef1e4",
    Art: NorthStar,
    alt: "Illustration of a star above completed order parcels",
    headline: "Weekly Completed Orders",
    items: [],
  },
  {
    id: "marketplace",
    title: "Supporting Metrics",
    tint: "#f8efd9",
    Art: Growth,
    alt: "Illustration of rising bars beside a potted plant",
    items: ["Order completion rate", "Time from order placement to vendor acceptance", "Vendor activation rate", "Repeat purchase rate", "Customer marketplace conversion"],
  },
  {
    id: "assistant",
    title: "AI Assistant Evaluation",
    tint: "#f7e9e0",
    Art: Gauge,
    alt: "Illustration of a quality gauge above a checked answer",
    items: ["Retrieval relevance", "Tool selection", "Response grounding", "Permission enforcement"],
  },
];

export function MetricCards() {
  return (
    <ul className="mt-3 grid gap-3 md:grid-cols-3">
      {METRICS.map(({ id, title, tint, Art, alt, headline, items }) => (
        <li key={id} className="flex flex-col items-center rounded-2xl border border-black/10 p-3 text-[#2b2723] shadow-sm" style={{ background: tint }}>
          <Portrait id={`metric-${id}`} alt={alt} Art={Art} className="h-28 w-28" />
          <h3 className="mt-3 text-center font-sans text-sm font-bold leading-tight">{title}</h3>
          {headline && <p className="mt-3 w-full border-t border-black/15 pt-3 text-center font-serif text-xl font-bold leading-tight">{headline}</p>}
          {items.length > 0 && (
            <ul className="mt-2 flex w-full flex-col gap-1.5 border-t border-black/15 pt-2">
              {items.map((item) => (
                <li key={item} className="flex gap-2 font-serif text-[13px] leading-snug">
                  <svg viewBox="0 0 12 12" aria-hidden className="mt-0.5 h-3 w-3 shrink-0">
                    <path d="M1 11C1 4 5 1 11 1c0 7-4 10-10 10z" fill={LEAF} />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

const FEATURES = [
  {
    id: "shop",
    title: "Customer Marketplace",
    tint: "#eef1e4",
    Art: Shop,
    alt: "Illustration of a phone listing a plant, with a shopping bag and location pin",
    items: ["Location-based product discovery", "Plant and gardening product catalogue", "Search, filters and vendor directory", "Guest shopping cart", "Cash-on-delivery checkout", "Order tracking and cancellation"],
  },
  {
    id: "nursery",
    title: "Nursery Management",
    tint: "#f8efd9",
    Art: Stall,
    alt: "Illustration of a nursery storefront with a striped awning and potted plants",
    items: ["Digital vendor storefronts", "Product and inventory management", "Order management dashboard", "Commission and earnings ledger"],
  },
  {
    id: "operations",
    title: "Marketplace Administration",
    tint: "#f7e9e0",
    Art: Checklist,
    alt: "Illustration of an approval checklist with a verified shield",
    items: ["Vendor verification and approval", "Order and catalogue oversight", "Refund and payout management", "Administrative audit trail"],
  },
  {
    id: "extended",
    title: "Extended Experiences",
    tint: "#edf0e6",
    Art: Services,
    alt: "Illustration of a watering can, trowel and seedling",
    items: ["Bookable garden services", "Community features", "AI-powered garden design experience"],
  },
];

export function FeatureCards() {
  return (
    <ul className="mb-3 grid gap-3 sm:grid-cols-2">
      {FEATURES.map(({ id, title, tint, Art, alt, items }) => (
        <li key={id} className="flex flex-col items-center rounded-2xl border border-black/10 p-3 text-[#2b2723] shadow-sm" style={{ background: tint }}>
          <Portrait id={`feature-${id}`} alt={alt} Art={Art} className="h-28 w-28" />
          <h3 className="mt-3 text-center font-sans text-sm font-bold leading-tight">{title}</h3>
          <ul className="mt-2 flex w-full flex-col gap-1.5 border-t border-black/15 pt-2">
            {items.map((item) => (
              <li key={item} className="flex gap-2 font-serif text-[13px] leading-snug">
                <svg viewBox="0 0 12 12" aria-hidden className="mt-0.5 h-3 w-3 shrink-0">
                  <path d="M1 11C1 4 5 1 11 1c0 7-4 10-10 10z" fill={LEAF} />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function Personas() {
  return (
    <ul className="mb-3 grid gap-3 md:grid-cols-3">
      {PERSONAS.map(({ id, role, title, tint, badge, Art, alt, description, goal, pain }) => (
        <li key={id} className="flex flex-col items-center rounded-2xl border border-black/10 p-3 text-center text-[#2b2723] shadow-sm" style={{ background: tint }}>
          <Portrait id={`persona-${id}`} alt={alt} Art={Art} className="aspect-square w-full max-w-[11rem]" />
          <h3 className="mt-3 flex min-h-[2.5em] items-center font-sans text-sm font-bold leading-tight">{title}</h3>
          <p className="mt-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white" style={{ background: badge }}>
            {role}
          </p>
          <p className="mt-2 font-serif text-[13px] leading-snug md:min-h-[6.9em]">{description}</p>
          <dl className="mt-3 flex w-full flex-col gap-2 border-t border-black/15 pt-2 text-left">
            {[["Primary goal", goal], ["Key pain point", pain]].map(([term, text]) => (
              <div key={term}>
                <dt className="font-mono text-[9px] font-bold uppercase tracking-widest" style={{ color: badge }}>{term}</dt>
                <dd className="mt-0.5 font-serif text-[13px] leading-snug">{text}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}
