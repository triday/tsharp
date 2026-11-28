import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const cjs = require("tsharp");
assert.equal(typeof cjs.ClassNames, "function");
assert.equal(String.format("{0}+{1}={2}", 2, 3, 5), "2+3=5");

const esm = await import("tsharp");
assert.equal(typeof esm.ClassNames, "function");
assert.equal(String.format("{0:yyyy-MM-dd}", new Date(2026, 0, 2)), "2026-01-02");

console.log("ESM and CommonJS package entry points loaded successfully.");
