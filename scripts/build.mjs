import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const tsc = require.resolve("typescript/bin/tsc");
const options = { stdio: "inherit" };

execFileSync(process.execPath, [tsc, "--project", "tsconfig.esm.json"], options);
execFileSync(process.execPath, [tsc, "--project", "tsconfig.cjs.json"], options);
writeFileSync("dist/cjs/package.json", `${JSON.stringify({ type: "commonjs" }, null, 2)}\n`);
