import { cn } from "@/lib/utils/cn";

/**
 * SHALLY OS 1.0 — System icon family.
 *
 * One constructed system: 24×24 grid, 2px ink outlines, flat fills,
 * mitered corners, crispEdges rendering, consistent hard offset shadow
 * (via the shared `drop-shadow-hard` class). Hybrid style: pixel-era
 * simplicity + vector graphic design + 90s editorial illustration.
 * Original artwork — no OS clones.
 *
 * Icons never inherit currentColor; palette constants live below.
 */

export type IconId =
  | "folder"
  | "docs"
  | "computer"
  | "trash"
  | "document"
  | "shally-txt"
  | "person"
  | "mail"
  | "chip"
  | "flask"
  | "search"
  | "settings"
  | "paint"
  | "help"
  | "network"
  | "open"
  | "save"
  | "close"
  | "error"
  | "warning"
  | "loading"
  | "link"
  | "download"
  | "return";

/** Shared palette — matches the global OS token values. */
const INK = "#111111";
const CREAM = "#fbf7ea";
const PAPER = "#f2edda";
const RED = "#e74732";
const COBALT = "#3157a6";
const YELLOW = "#e2b83f";
const PURPLE = "#68518f";
const GREEN = "#42634f";
const ORANGE = "#d97a2b";
const GRAY = "#b8b5ac";
const GRAY_DARK = "#8f877a";
void PURPLE;
void ORANGE;
void GRAY;

interface IconProps {
  className?: string;
}

/* ------------------------------------------------------------------ */
/* SYSTEM                                                              */
/* ------------------------------------------------------------------ */

function ComputerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <rect x="3" y="3.5" width="18" height="12.5" fill={PAPER} stroke={INK} strokeWidth="2" />
      <rect x="5.2" y="5.7" width="13.6" height="8.1" fill={CREAM} stroke={INK} strokeWidth="1.2" />
      <rect x="7" y="7.5" width="4.2" height="5.2" fill={GREEN} stroke={INK} strokeWidth="0.9" />
      <path d="M8.2 9h2.2M8.2 10.6h2.8" stroke="#a9c2ad" strokeWidth="0.9" />
      <circle cx="16" cy="10.4" r="1.6" fill={RED} stroke={INK} strokeWidth="0.8" />
      <path d="M12 16v3.5" stroke={INK} strokeWidth="2" />
      <rect x="8" y="19.5" width="8" height="2" fill={GRAY} stroke={INK} strokeWidth="1.4" />
    </svg>
  );
}

function FolderIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M2.5 5.5h8v2h11v12h-19Z" fill={YELLOW} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M3.5 15.5h17v4h-17Z" fill="#de9e2a" />
      <path d="M2.5 15.5h19" stroke={INK} strokeWidth="1.4" />
    </svg>
  );
}

function DocsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <rect x="6" y="2.5" width="9.5" height="6" fill={CREAM} stroke={INK} strokeWidth="1.6" />
      <path d="M8 5h5.5M8 7h4" stroke={GRAY_DARK} strokeWidth="1.1" />
      <rect x="10.5" y="4" width="9" height="6" fill="#fff" stroke={INK} strokeWidth="1.6" />
      <path d="M12.5 6h5M12.5 8h3.5" stroke={GRAY_DARK} strokeWidth="1.1" />
      <path d="M2.5 7.5h8v-1h11v12.5h-19Z" fill={YELLOW} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M3.5 16h17v3h-17Z" fill="#de9e2a" />
    </svg>
  );
}

function DocumentIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M5.5 3h8.5l4.5 4.5V21h-13Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M14 3v4.5h4.5" fill="#e5e0d0" stroke={INK} strokeWidth="1.6" />
      <path d="M8 11h8M8 13.5h8M8 16h4.5" stroke={GRAY_DARK} strokeWidth="1.2" />
      <rect x="13.5" y="15" width="4.5" height="4" fill={GREEN} stroke={INK} strokeWidth="1" />
    </svg>
  );
}

/** SHALLY.TXT — personal text file with subtle "SHALLY.TXT" typography. */
function ShallyTxtIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M4.5 2.5h10l5 5V21.5h-15Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M14.5 2.5v5h5" fill="#e5e0d0" stroke={INK} strokeWidth="1.6" />
      {/* typewriter rules */}
      <path d="M7 11h10M7 13.5h10M7 16h7" stroke={GRAY_DARK} strokeWidth="1.1" />
      {/* red nameplate: SHALLY */}
      <rect x="7" y="17.2" width="6.4" height="2.6" fill={RED} stroke={INK} strokeWidth="0.9" />
      <path d="M8 18.5h4.4" stroke={CREAM} strokeWidth="1" />
      {/* .txt tab */}
      <rect x="14" y="17.2" width="3" height="2.6" fill={INK} />
    </svg>
  );
}

function TrashIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <rect x="10" y="2.5" width="4" height="1.8" fill={GRAY} stroke={INK} strokeWidth="1.4" />
      <rect x="5.5" y="4.3" width="13" height="2.6" fill="#c9c9c9" stroke={INK} strokeWidth="1.8" />
      <path d="M6.2 7h11.6l-1.1 13.5H7.3Z" fill="#c9c9c9" stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M10 9.5v9M14 9.5v9" stroke={GRAY_DARK} strokeWidth="1.4" />
      <path d="M6.2 9.5h11.6" stroke={INK} strokeWidth="1.2" />
    </svg>
  );
}

function PersonIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <circle cx="12" cy="7.5" r="3.4" fill="#e8d9c4" stroke={INK} strokeWidth="2" />
      <path d="M4.5 20.5c.5-4.4 3.5-6.5 7.5-6.5s7 2.1 7.5 6.5Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
    </svg>
  );
}

function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <rect x="2.5" y="5" width="19" height="14" fill={CREAM} stroke={INK} strokeWidth="2" />
      <path d="M3 5.5 12 13l9-7.5" stroke={INK} strokeWidth="1.6" strokeLinejoin="miter" />
      <path d="M3.5 18.5 9.5 12M20.5 18.5 14.5 12" stroke={INK} strokeWidth="1.2" />
    </svg>
  );
}

function ChipIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <rect x="6" y="6" width="12" height="12" fill={GRAY_DARK} stroke={INK} strokeWidth="2" />
      <rect x="9.5" y="9.5" width="5" height="5" fill="#d8d3c0" stroke={INK} strokeWidth="1.2" />
      <path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" stroke={INK} strokeWidth="1.6" />
    </svg>
  );
}

function FlaskIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M10 3h4v5.5l4.6 9a1.4 1.4 0 0 1-1.25 2H6.65a1.4 1.4 0 0 1-1.25-2L10 8.5Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M8.1 13.5h7.8l1.7 3.4a1.2 1.2 0 0 1-1.1 1.75H7.5a1.2 1.2 0 0 1-1.1-1.75Z" fill={GREEN} stroke={INK} strokeWidth="1.2" strokeLinejoin="miter" />
      <path d="M9.5 3h5" stroke={INK} strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <circle cx="10.5" cy="10.5" r="6" fill={CREAM} stroke={INK} strokeWidth="2" />
      <circle cx="10.5" cy="10.5" r="3" fill={COBALT} stroke={INK} strokeWidth="1" />
      <path d="M15 15l5.5 5.5" stroke={INK} strokeWidth="2.6" strokeLinecap="square" />
      <path d="M16.2 16.2l3 3" stroke={GRAY} strokeWidth="1" />
    </svg>
  );
}

function SettingsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      {/* gear: square core + 8 teeth, one red tooth for accent */}
      <rect x="7.5" y="7.5" width="9" height="9" fill={GRAY} stroke={INK} strokeWidth="2" />
      <rect x="10" y="10" width="4" height="4" fill={INK} />
      <path d="M10.5 3h3v4h-3ZM10.5 17h3v4h-3ZM3 10.5h4v3H3ZM17 10.5h4v3H17Z" fill={GRAY} stroke={INK} strokeWidth="1.4" />
      <path d="M17 10.5h4v3H17Z" fill={RED} stroke={INK} strokeWidth="1.4" />
      <path d="M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke={INK} strokeWidth="1.4" />
    </svg>
  );
}

function HelpIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <circle cx="12" cy="12" r="9" fill={COBALT} stroke={INK} strokeWidth="2" />
      <path d="M9.2 9.2c0-1.8 1.2-3 2.8-3s2.8 1.1 2.8 2.7c0 2.2-2.8 2.4-2.8 4.6" stroke={CREAM} strokeWidth="2.2" fill="none" strokeLinecap="square" />
      <rect x="10.9" y="16" width="2.2" height="2.2" fill={CREAM} />
    </svg>
  );
}

function NetworkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      {/* three nodes connected — one highlighted */}
      <rect x="2.5" y="15" width="6" height="6" fill={CREAM} stroke={INK} strokeWidth="2" />
      <rect x="15.5" y="15" width="6" height="6" fill={CREAM} stroke={INK} strokeWidth="2" />
      <rect x="9" y="3" width="6" height="6" fill={GREEN} stroke={INK} strokeWidth="2" />
      <path d="M12 9v3M12 12H5.5v3M12 12h6.5v3" stroke={INK} strokeWidth="1.8" />
      <circle cx="12" cy="12" r="1.4" fill={RED} stroke={INK} strokeWidth="0.8" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SYSTEM ACTIONS                                                      */
/* ------------------------------------------------------------------ */

function OpenIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M2.5 6h7v2h9v3.5" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M2.5 8h16l3 10.5h-16Z" fill={YELLOW} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M4 10.5h13l1.8 6H5.6Z" fill="#f8d06b" />
      <path d="M12 13v4.5M12 13l-2.5 2.5M12 13l2.5 2.5" stroke={INK} strokeWidth="1.6" />
    </svg>
  );
}

function SaveIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M3.5 3.5h14l3 3v14h-17Z" fill={COBALT} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <rect x="7" y="3.5" width="8" height="6" fill={CREAM} stroke={INK} strokeWidth="1.4" />
      <rect x="11.5" y="4.5" width="2.5" height="4" fill={INK} />
      <rect x="6.5" y="13" width="11" height="7.5" fill={CREAM} stroke={INK} strokeWidth="1.4" />
      <path d="M9 16h6M9 18h4" stroke={GRAY_DARK} strokeWidth="1.1" />
    </svg>
  );
}

function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <circle cx="12" cy="12" r="9" fill={RED} stroke={INK} strokeWidth="2" />
      <path d="M8.5 8.5 15.5 15.5M15.5 8.5 8.5 15.5" stroke={CREAM} strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

function ErrorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      {/* octagon stop-sign shape */}
      <path d="M8 2.5h8l5.5 5.5v8L16 21.5H8L2.5 16V8Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M8.5 8.5 15.5 15.5M15.5 8.5 8.5 15.5" stroke={CREAM} strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

function WarningIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M12 2.5 22 21H2Z" fill={YELLOW} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M12 8.5v6" stroke={INK} strokeWidth="2.6" strokeLinecap="square" />
      <rect x="10.9" y="16.4" width="2.2" height="2.2" fill={INK} />
    </svg>
  );
}

function LoadingIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      {/* hourglass — the 90s "busy" mark */}
      <path d="M5.5 2.5h13v4.5L13 12l5.5 5v4.5h-13V17L11 12 5.5 7Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="miter" />
      <path d="M7.5 5h9l-3.2 5.5h-2.6Z" fill={COBALT} />
      <path d="M13.3 13.5 16.5 19h-9l3.2-5.5Z" fill={COBALT} />
      <path d="M5.5 2.5h13M5.5 21.5h13" stroke={INK} strokeWidth="1.6" />
    </svg>
  );
}

function LinkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M9.5 14.5 14.5 9.5" stroke={INK} strokeWidth="2.4" strokeLinecap="square" />
      <path d="M11 6.5 13.5 4a4 4 0 0 1 5.7 5.7L16.7 12" fill="none" stroke={COBALT} strokeWidth="2.6" />
      <path d="M13 17.5 10.5 20a4 4 0 0 1-5.7-5.7L7.3 12" fill="none" stroke={COBALT} strokeWidth="2.6" />
      <path d="M11 6.5 13.5 4a4 4 0 0 1 5.7 5.7L16.7 12M13 17.5 10.5 20a4 4 0 0 1-5.7-5.7L7.3 12" stroke={INK} strokeWidth="1" />
    </svg>
  );
}

function DownloadIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <rect x="3" y="3" width="18" height="18" fill={GREEN} stroke={INK} strokeWidth="2" />
      <path d="M12 5.5v9M12 14.5 7.5 10M12 14.5 16.5 10" stroke={CREAM} strokeWidth="2.4" strokeLinecap="square" />
      <path d="M6.5 18h11" stroke={CREAM} strokeWidth="2.2" />
    </svg>
  );
}

function ReturnIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      <path d="M9 4.5 3.5 10 9 15.5" stroke={INK} strokeWidth="2.6" strokeLinecap="square" />
      <path d="M4 10h11a5.5 5.5 0 0 1 0 11h-4" fill="none" stroke={COBALT} strokeWidth="2.6" />
      <path d="M4 10h11a5.5 5.5 0 0 1 0 11h-4" fill="none" stroke={INK} strokeWidth="1" />
    </svg>
  );
}

function PaintIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden shapeRendering="crispEdges">
      {/* Palette base */}
      <path
        d="M5 4h12l3 3v8l-3 5H6l-3-3V7Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      {/* Thumb hole */}
      <circle cx="16" cy="15" r="2" fill={PAPER} stroke={INK} strokeWidth="1.2" />
      {/* Color dabs: Red, Yellow, Blue, Green */}
      <circle cx="7" cy="8" r="1.8" fill={RED} />
      <circle cx="12" cy="7" r="1.8" fill={YELLOW} />
      <circle cx="16.5" cy="8.5" r="1.8" fill={COBALT} />
      <circle cx="8" cy="13" r="1.8" fill={GREEN} />
      {/* Paint brush resting diagonally */}
      <path d="M19 3l2 2-7 7-2-2Z" fill="#a06030" stroke={INK} strokeWidth="1" />
      <path d="M11 11l-2 3 3-1Z" fill={COBALT} stroke={INK} strokeWidth="0.8" />
    </svg>
  );
}

const ICONS: Record<IconId, (props: IconProps) => React.ReactElement> = {
  folder: FolderIcon,
  docs: DocsIcon,
  computer: ComputerIcon,
  trash: TrashIcon,
  document: DocumentIcon,
  "shally-txt": ShallyTxtIcon,
  person: PersonIcon,
  mail: MailIcon,
  chip: ChipIcon,
  flask: FlaskIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  paint: PaintIcon,
  help: HelpIcon,
  network: NetworkIcon,
  open: OpenIcon,
  save: SaveIcon,
  close: CloseIcon,
  error: ErrorIcon,
  warning: WarningIcon,
  loading: LoadingIcon,
  link: LinkIcon,
  download: DownloadIcon,
  return: ReturnIcon,
};

interface IconComponentProps extends IconProps {
  id: IconId;
}

export function Icon({ id, className }: IconComponentProps) {
  const Component = ICONS[id];
  return <Component className={cn("shrink-0", className)} />;
}
