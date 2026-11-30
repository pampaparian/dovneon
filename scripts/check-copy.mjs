// Fails the build if site copy uses freelance or entry-level framing.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const banned = [
  /\bfree-?lanc\w*/i,
  /\bjunior\b/i,
  /\bentry[- ]level\b/i,
  /\bintern(ship)?s?\b/i,
  /\btrainee\b/i,
  /\baspiring\b/i,
  /\bbudding\b/i,
  /\bfor hire\b/i,
  /\bhire me\b/i,
  /\bavailable for (work|projects|hire)\b/i,
  /\bopen to work\b/i,
  /\blooking for work\b/i,
  /\bgigs?\b/i,
  /\bside projects?\b/i,
  /\b(my|day) rates?\b/i,
  /\bhobby\b/i,
  // David's positioning never uses "editorial".
  /\beditorial\w*/i,
];

const roots = ["content", "app", "components"];
const files = roots.flatMap(function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : /\.(ts|tsx|md|mdx)$/.test(name) ? [path] : [];
  });
});

const hits = files.flatMap((file) =>
  readFileSync(file, "utf8")
    .split("\n")
    .flatMap((line, i) =>
      line.includes("check-copy") ? [] : banned.filter((re) => re.test(line)).map((re) => `${file}:${i + 1}: ${re} in "${line.trim()}"`),
    ),
);

if (hits.length) {
  console.error("Copy check failed. Remove freelance or entry-level framing:\n" + hits.join("\n"));
  process.exit(1);
}
console.log(`Copy check passed (${files.length} files).`);
