import "client-only";

/**
 * SHALLY OS 1.0 — Glass surface coordinate helper.
 *
 * `.glass-screen-content` carries a transform, so it is the containing block
 * for `position: fixed` descendants (boot screen, maximized windows, context
 * menus). Pointer events report coordinates in *viewport* space, but fixed
 * elements inside the surface are positioned in *content* space — convert
 * with this helper before storing/using menu positions.
 */
export function toScreenCoords(x: number, y: number): { x: number; y: number } {
  const content = document.querySelector<HTMLElement>(".glass-screen-content");
  if (!content) return { x, y };
  const rect = content.getBoundingClientRect();
  return { x: x - rect.left, y: y - rect.top };
}
