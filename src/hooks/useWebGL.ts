"use client";
import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

function detect(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cached = !!gl;
  } catch {
    cached = false;
  }
  return cached;
}

/** `null` while unknown (server / first paint), then true/false. */
export function useWebGL(): boolean | null {
  return useSyncExternalStore(
    () => () => {},
    () => detect(),
    () => null,
  );
}
