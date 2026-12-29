import type { ReactNode } from "react";

/** One side of a leaf in a flip book (used by the PRD books). */
export interface BookFace {
  id: string;
  /** Contents entry, set on the first page of a section. */
  section?: string;
  kind: "cover" | "page" | "back";
  node: ReactNode;
}
