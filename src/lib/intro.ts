/** Tiny pub/sub so the hero can start its reveal when the intro overlay finishes. */
let done = false;
const subscribers = new Set<() => void>();

export const isIntroDone = () => done;

export function markIntroDone() {
  if (done) return;
  done = true;
  subscribers.forEach((fn) => fn());
  subscribers.clear();
}

export function onIntroDone(fn: () => void) {
  if (done) {
    fn();
    return () => {};
  }
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}
