"use client";

import { APP_ORDER } from "@/lib/apps";
import { isProjectWindowId, type WindowId } from "@/lib/types";
import { Window } from "./window";
import type { ReactNode } from "react";

interface WindowManagerProps {
  appContent: Record<WindowId, ReactNode>;
}

/**
 * Renders one Window per app. Project case studies do NOT open as floating
 * windows — their icons/rows/menu items route straight to the full-viewport
 * /projects/<id> page. The project slots here only satisfy the Record type.
 */
export function WindowManager({ appContent }: WindowManagerProps) {
  return (
    <>
      {APP_ORDER.filter((id) => !isProjectWindowId(id)).map((id) => (
        <Window key={id} id={id}>
          {appContent[id]}
        </Window>
      ))}
    </>
  );
}
