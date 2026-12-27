"use client";

import { Draggable, gsap, useGSAP } from "@/lib/gsap/gsap.config";
import { useOSStore, type DesktopLayout } from "@/lib/store/os-store";
import type { WindowId } from "@/lib/types";

const GRID_X = 84;
const GRID_Y = 88;
const PADDING_X = 24;
const PADDING_Y = 24;

/**
 * Makes a desktop icon draggable (desktop viewport, grid layout only).
 * Supports tactile GSAP scale (1 -> 1.03), grid snapping, localStorage persistence,
 * and visual drop targeting when released over a folder.
 */
export function useDraggableIcon(
  ref: React.RefObject<HTMLElement | null>,
  id: WindowId,
  enabled: boolean,
  layout: DesktopLayout,
  hasFixedPosition: boolean,
) {
  const setIconPosition = useOSStore((s) => s.setIconPosition);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !enabled || layout !== "grid") return;

      const desktopEl = document.getElementById("desktop-surface");
      if (!desktopEl) return;

      let hoveredFolder: HTMLElement | null = null;

      const clearFolderHover = () => {
        if (hoveredFolder) {
          hoveredFolder.removeAttribute("data-folder-hover");
          hoveredFolder = null;
        }
      };

      const [instance] = Draggable.create(el, {
        type: "x,y",
        bounds: desktopEl,
        dragClickables: false,
        activeCursor: "grabbing",
        onPress() {
          el.style.zIndex = "40";
          gsap.to(el, { scale: 1.03, duration: 0.12, ease: "power1.out" });
        },
        onDrag() {
          // Check for collision with any folder element
          const iconRect = el.getBoundingClientRect();
          const centerX = iconRect.left + iconRect.width / 2;
          const centerY = iconRect.top + iconRect.height / 2;

          const folderElements = document.querySelectorAll<HTMLElement>("[data-is-folder='true']");
          let matched: HTMLElement | null = null;

          for (const folder of folderElements) {
            // Don't detect collision with self
            if (folder.closest(`[data-icon-id='${id}']`)) continue;
            const fRect = folder.getBoundingClientRect();
            if (
              centerX >= fRect.left &&
              centerX <= fRect.right &&
              centerY >= fRect.top &&
              centerY <= fRect.bottom
            ) {
              matched = folder;
              break;
            }
          }

          if (matched !== hoveredFolder) {
            clearFolderHover();
            if (matched) {
              matched.setAttribute("data-folder-hover", "true");
              hoveredFolder = matched;
            }
          }
        },
        onRelease() {
          el.style.zIndex = "";
          gsap.to(el, { scale: 1.0, duration: 0.15, ease: "power1.inOut" });
        },
        onDragEnd() {
          const parent = el.offsetParent as HTMLElement | null;
          if (!parent) {
            clearFolderHover();
            return;
          }

          // If dropped on a folder, animate visually entering the folder!
          if (hoveredFolder) {
            const targetFolder = hoveredFolder;
            clearFolderHover();

            const fRect = targetFolder.getBoundingClientRect();
            const parentRect = parent.getBoundingClientRect();
            const targetX = fRect.left - parentRect.left + fRect.width / 2 - el.offsetWidth / 2;
            const targetY = fRect.top - parentRect.top + fRect.height / 2 - el.offsetHeight / 2;

            // Visual swoop into folder animation
            gsap.timeline()
              .to(el, {
                x: targetX,
                y: targetY,
                scale: 0.2,
                opacity: 0.3,
                duration: 0.28,
                ease: "power2.in",
              })
              .to(el, {
                scale: 1,
                opacity: 1,
                duration: 0.2,
                ease: "power2.out",
                delay: 0.1,
              });

            return;
          }

          // Snap to nearest grid coordinate
          const parentRect = parent.getBoundingClientRect();
          const rect = el.getBoundingClientRect();
          const rawX = rect.left - parentRect.left;
          const rawY = rect.top - parentRect.top;

          const snappedX = Math.max(
            PADDING_X,
            Math.round((rawX - PADDING_X) / GRID_X) * GRID_X + PADDING_X,
          );
          const snappedY = Math.max(
            PADDING_Y,
            Math.round((rawY - PADDING_Y) / GRID_Y) * GRID_Y + PADDING_Y,
          );

          setIconPosition(id, {
            x: snappedX,
            y: snappedY,
          });
        },
      });

      return () => {
        clearFolderHover();
        instance.kill();
        gsap.set(el, { clearProps: "x,y,scale,opacity" });
      };
    },
    { dependencies: [id, enabled, layout, hasFixedPosition] },
  );
}
