"use client";

import { useState } from "react";
import { useOSStore } from "@/lib/store/os-store";
import { cn } from "@/lib/utils/cn";
import { applyCrt, readCrtPreference } from "@/lib/crt/effect";
import { PIXEL_SCENES } from "@/components/os/pixel-scenes";

const WALLPAPERS = [
  { name: "Slideshow", color: "#5a5590", textColor: "#ffffff", scene: "slideshow" },
  ...PIXEL_SCENES.map((s) => ({ name: s.name, color: s.color, textColor: "#ffffff", scene: s.id })),
  { name: "Green Hills", color: "#5a9be0", textColor: "#ffffff", scene: "hills" },
  { name: "Classic Teal", color: "#008080", textColor: "#ffffff" },
  { name: "Win98 Navy", color: "#000080", textColor: "#ffffff" },
  { name: "Cyber Purple", color: "#2e1065", textColor: "#c084fc" },
  { name: "Terminal Matrix", color: "#0a2e18", textColor: "#22c55e" },
  { name: "Obsidian Dark", color: "#09090b", textColor: "#38bdf8" },
  { name: "Classic Gray", color: "#5a5a5a", textColor: "#ffffff" },
];

export function SettingsContent() {
  const [activeTab, setActiveTab] = useState<"display" | "system" | "desktop">("display");
  const desktopLayout = useOSStore((s) => s.desktopLayout);
  const setDesktopLayout = useOSStore((s) => s.setDesktopLayout);
  const arrangeIcons = useOSStore((s) => s.arrangeIcons);
  const reboot = useOSStore((s) => s.reboot);

  const wallpaper = useOSStore((s) => s.wallpaper);
  const setWallpaper = useOSStore((s) => s.setWallpaper);
  const [solidName, setSolidName] = useState("");
  const currentBg = WALLPAPERS.find((w) => ("scene" in w ? w.scene === wallpaper : wallpaper === "solid" && w.name === solidName))?.name;
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [crtOn, setCrtOn] = useState<boolean>(() => readCrtPreference());

  const applyWallpaper = (name: string) => {
    setSolidName(name);
    const wp = WALLPAPERS.find((w) => w.name === name)!;
    const root = document.documentElement.style;
    root.setProperty("--background", wp.color);
    setWallpaper(("scene" in wp && wp.scene) || "solid");
  };

  return (
    <div className="flex h-full flex-col font-mono text-xs text-foreground select-none p-2 bg-background-secondary">
      {/* Tabs */}
      <div className="flex items-end gap-1 border-b border-border mb-3">
        <button
          type="button"
          onClick={() => setActiveTab("display")}
          className={cn(
            "px-3 py-1 font-semibold",
            activeTab === "display"
              ? "bevel-raised -mb-px bg-background-secondary border-b-0 font-bold z-10"
              : "bg-gray-300 hover:bg-gray-200",
          )}
        >
          Display
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("desktop")}
          className={cn(
            "px-3 py-1 font-semibold",
            activeTab === "desktop"
              ? "bevel-raised -mb-px bg-background-secondary border-b-0 font-bold z-10"
              : "bg-gray-300 hover:bg-gray-200",
          )}
        >
          Icons & Layout
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("system")}
          className={cn(
            "px-3 py-1 font-semibold",
            activeTab === "system"
              ? "bevel-raised -mb-px bg-background-secondary border-b-0 font-bold z-10"
              : "bg-gray-300 hover:bg-gray-200",
          )}
        >
          System Info
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto bevel-sunken bg-white p-3">
        {activeTab === "display" && (
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-bold text-sm mb-1 text-titlebar-active">Desktop Wallpaper Theme</h3>
              <p className="text-[11px] text-gray-600 mb-3">
                Select a desktop foundation color matching your preferred 90s aesthetic:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {WALLPAPERS.map((wp) => (
                  <button
                    key={wp.name}
                    type="button"
                    onClick={() => applyWallpaper(wp.name)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 p-2 bevel-raised active:bevel-pressed",
                      currentBg === wp.name && "ring-2 ring-titlebar-active bg-blue-50",
                    )}
                  >
                    <div
                      className="h-10 w-full border border-black"
                      style={{ backgroundColor: wp.color }}
                    />
                    <span className="text-[11px] font-semibold">{wp.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-300 pt-3 flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={crtOn}
                  onChange={(e) => {
                    setCrtOn(e.target.checked);
                    applyCrt(e.target.checked);
                  }}
                  className="h-3.5 w-3.5"
                />
                <span className="text-[11px]">CRT monitor effect (scanlines &amp; soft focus)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                  className="h-3.5 w-3.5"
                />
                <span className="text-[11px]">Enable simulated mechanical clicks & system tones</span>
              </label>
            </div>
          </div>
        )}

        {activeTab === "desktop" && (
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="font-bold text-sm mb-1 text-titlebar-active">Desktop Arrangement</h3>
              <p className="text-[11px] text-gray-600 mb-3">
                Configure how portfolio icons and project shortcuts are organized on screen:
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setDesktopLayout("grid")}
                  className={cn(
                    "flex-1 p-3 flex flex-col items-center gap-2 bevel-raised active:bevel-pressed",
                    desktopLayout === "grid" && "ring-2 ring-titlebar-active bg-blue-50 font-bold",
                  )}
                >
                  <span className="text-xl">⊞</span>
                  <span>Grid Arrangement</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDesktopLayout("list")}
                  className={cn(
                    "flex-1 p-3 flex flex-col items-center gap-2 bevel-raised active:bevel-pressed",
                    desktopLayout === "list" && "ring-2 ring-titlebar-active bg-blue-50 font-bold",
                  )}
                >
                  <span className="text-xl">☰</span>
                  <span>Single List</span>
                </button>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-3 flex flex-col gap-2">
              <h4 className="font-semibold text-xs">Reset Icon Positions</h4>
              <p className="text-[11px] text-gray-600">
                Snap all dragged icons back to their original default positions:
              </p>
              <button
                type="button"
                onClick={() => arrangeIcons()}
                className="w-48 bevel-raised active:bevel-pressed px-3 py-1.5 font-bold uppercase text-[11px]"
              >
                Auto-Arrange Icons
              </button>
            </div>
          </div>
        )}

        {activeTab === "system" && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 border-b border-gray-300 pb-3">
              <div className="h-12 w-12 flex items-center justify-center text-3xl bevel-raised bg-background-secondary">
                💻
              </div>
              <div>
                <h3 className="font-bold text-sm">SHALLY OS 1.0</h3>
                <p className="text-[11px] text-gray-600">Product × Data × AI Personal Operating System</p>
                <p className="text-[10px] text-gray-500">Build 1998.4.15 (Y2K Cyber Edition)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="font-bold">System Architect:</div>
              <div>Shally</div>

              <div className="font-bold">Focus Areas:</div>
              <div>Product Management, Data, AI</div>

              <div className="font-bold">Processor:</div>
              <div>Dual Intel Pentium Pro @ 200 MHz</div>

              <div className="font-bold">Total Memory:</div>
              <div>64.0 MB EDO RAM</div>

              <div className="font-bold">Graphics:</div>
              <div>S3 ViRGE 3D 4MB VRAM (24-bit TrueColor)</div>
            </div>

            <div className="border-t border-gray-300 pt-3 mt-auto flex justify-end gap-2">
              <button
                type="button"
                onClick={reboot}
                className="bevel-raised active:bevel-pressed px-3 py-1 text-red-700 font-bold uppercase text-[11px]"
              >
                Reboot System
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Dialog buttons */}
      <div className="flex justify-end gap-2 mt-3">
        <button
          type="button"
          onClick={() => {}}
          className="w-20 bevel-raised active:bevel-pressed px-2 py-1 text-center font-semibold"
        >
          OK
        </button>
      </div>
    </div>
  );
}
