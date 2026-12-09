import assert from "node:assert/strict";
import test from "node:test";
import { pageWindow } from "./pagination";

test("lists every page up to seven", () => {
  assert.deepEqual(pageWindow(3, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test("fills a one-page gap without an ellipsis", () => {
  assert.deepEqual(pageWindow(3, 9), [1, 2, 3, 4, "gap", 9]);
});

test("adds gaps around the current page", () => {
  assert.deepEqual(pageWindow(5, 9), [1, "gap", 4, 5, 6, "gap", 9]);
});

test("keeps the last page reachable", () => {
  assert.deepEqual(pageWindow(8, 9), [1, "gap", 7, 8, 9]);
});
