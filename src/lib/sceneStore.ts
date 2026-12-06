/** Mutable state shared between DOM controls and WebGL scenes (read every frame, no re-renders). */
export const orbitStore = {
  active: null as Set<string> | null,
  dragging: false,
  vx: 0,
  vy: 0,
};

export const graphStore = {
  active: null as string | null,
};

export const heroStore = {
  assembledAt: -1,
};

/* Setters used by DOM components (keeps mutation of shared stores in one place). */
export function setOrbitActive(ids: string[] | null) {
  orbitStore.active = ids ? new Set(ids) : null;
}
export function setOrbitDrag(dragging: boolean, vx = 0, vy = 0) {
  orbitStore.dragging = dragging;
  orbitStore.vx = vx;
  orbitStore.vy = vy;
}
export function setGraphActive(id: string | null) {
  graphStore.active = id;
}
