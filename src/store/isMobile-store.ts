"use client";

let width = 0;
let ticking = false;
const listeners = new Set<() => void>();

// Initialize
if (typeof window !== "undefined") {
  width = window.innerWidth;
}

const update = () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => {
      width = window.innerWidth;
      listeners.forEach((l) => l());
      ticking = false;
    });
  }
};

let hasAttached = false;
if (typeof window !== "undefined" && !hasAttached) {
  window.addEventListener("resize", update);
  hasAttached = true;
}

export const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getSnapshot = () => width;
export const getServerSnapshot = () => 0;
