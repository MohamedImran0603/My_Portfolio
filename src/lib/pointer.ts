/**
 * Shared, allocation-free pointer state read by 3D scenes every frame.
 * x / y are normalised to [-1, 1] relative to the viewport.
 */
export const pointer = { x: 0, y: 0, active: false };

let installed = false;
export function installPointerTracking() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointer.active = true;
    },
    { passive: true },
  );
}
