"use client";

import type { ReactNode } from "react";
import { useOSStore } from "@/lib/store/os-store";
import type { WindowId } from "@/lib/types";
import { BootScreen } from "./boot-screen";
import { GlassShell } from "./glass-shell";
import { Desktop } from "./desktop";

interface OSShellProps {
  appContent: Record<WindowId, ReactNode>;
}

export function OSShell({ appContent }: OSShellProps) {
  const isBooted = useOSStore((s) => s.isBooted);
  const setBooted = useOSStore((s) => s.setBooted);

  return (
    <GlassShell>
      <div className="h-full w-full overflow-hidden bg-background text-foreground">
        {!isBooted && <BootScreen onComplete={setBooted} />}
        <Desktop appContent={appContent} />
      </div>
    </GlassShell>
  );
}
