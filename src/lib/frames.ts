/** Must match SETS in scripts/render-hero/render.mjs. */
export const SEQUENCES = {
  desktop: { count: 110, width: 1600 },
  mobile: { count: 72, width: 720 },
} as const;

/** Browsers keep frames for a week, so raise this whenever they are rendered again. */
const FRAMES_VERSION = 2;

export const frameUrl = (name: keyof typeof SEQUENCES, index: number) => `/hero/${name}/${String(index).padStart(3, "0")}.webp?v=${FRAMES_VERSION}`;

/** Coarse to fine: every 16th frame first, then the gaps, so a slow connection still gets the whole move early. */
export function loadOrder(count: number): number[] {
  const order = new Set<number>([0, count - 1]);
  for (let step = 16; step >= 1; step /= 2) for (let i = 0; i < count; i += step) order.add(i);
  return [...order];
}

export function nearestLoaded(frames: readonly unknown[], wanted: number): number {
  for (let distance = 0; distance < frames.length; distance++) {
    if (frames[wanted - distance]) return wanted - distance;
    if (frames[wanted + distance]) return wanted + distance;
  }
  return -1;
}
