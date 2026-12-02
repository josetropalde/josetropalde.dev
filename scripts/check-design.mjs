import fs from "node:fs";
import path from "node:path";
import { findViolations } from "./design-rules.mjs";

const ROOTS = ["app", "components", "lib"];
const SKIP = new Set([path.join("app", "tokens.css")]);

const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(tsx?|css|mjs)$/.test(e.name) && !/\.test\.tsx?$/.test(e.name)) files.push(p);
  }
};
ROOTS.filter((r) => fs.existsSync(r)).forEach(walk);

let errors = 0;
for (const file of files) {
  if (SKIP.has(file)) continue;
  for (const v of findViolations(fs.readFileSync(file, "utf8"))) {
    console.error(`${file}:${v.line}  ${v.msg}: ${v.match}`);
    errors++;
  }
}
if (errors) {
  console.error(`\n${errors} design rule violation(s).`);
  process.exit(1);
}
console.log(`Design rules OK (${files.length} files).`);
