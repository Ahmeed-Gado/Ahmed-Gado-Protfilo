import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { frameUrl, loadOrder, nearestLoaded, SEQUENCES } from "../src/lib/frames.ts";

test("every hero frame exists on disk", () => {
  for (const [name, { count }] of Object.entries(SEQUENCES))
    for (let i = 0; i < count; i++) assert.ok(existsSync(new URL(`../public${frameUrl(name, i)}`, import.meta.url)), `${name} ${i}`);
});

test("load order covers each frame once, starting with both ends", () => {
  const order = loadOrder(110);
  assert.deepEqual(order.slice(0, 3), [0, 109, 16]);
  assert.deepEqual([...order].sort((a, b) => a - b), [...Array(110).keys()]);
});

test("nearest loaded frame falls back in both directions", () => {
  const frames = []; frames[2] = 1; frames[9] = 1; frames.length = 12;
  assert.equal(nearestLoaded(frames, 2), 2);
  assert.equal(nearestLoaded(frames, 4), 2);
  assert.equal(nearestLoaded(frames, 8), 9);
  assert.equal(nearestLoaded([], 3), -1);
});
