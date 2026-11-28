import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const home = readFileSync(resolve("app/page.tsx"), "utf8");
const walkthrough = readFileSync(resolve("app/walkthrough/walkthrough-form.tsx"), "utf8");
const adminShell = readFileSync(resolve("components/admin-shell.tsx"), "utf8");
const publicHeader = readFileSync(resolve("components/public-header.tsx"), "utf8");
const login = readFileSync(resolve("app/login/page.tsx"), "utf8");
const start = readFileSync(resolve("app/start/page.tsx"), "utf8");

for (const source of [home, walkthrough]) {
  assert.match(source, /components\/public-header/);
  assert.match(source, /components\/brand-backdrop/);
  assert.doesNotMatch(source, /<header\b/);
}

for (const source of [login, start]) {
  assert.match(source, /components\/brand-backdrop/);
  assert.match(source, /<BrandBackdrop \/>/);
  assert.match(source, /components\/public-header/);
  assert.match(source, /<PublicHeader \/>/);
}

assert.match(
  login,
  /font-body text-xs font-bold uppercase tracking-\[0\.22em\] text-olive[\s\S]*Customer sign in/,
);
assert.match(login, /mt-3 font-body text-sm leading-6 text-ink\/55[\s\S]*Choose Google/);
assert.match(
  start,
  /font-body text-xs font-bold uppercase tracking-\[0\.22em\] text-olive[\s\S]*Create your account/,
);

assert.match(home, /<h1[^>]*>\s*The guest experience, in your hands\s*<\/h1>/);
assert.match(
  walkthrough,
  /<h1[^>]*>\s*Built for restaurant operators, by restaurant operators\.\s*<\/h1>/,
);
assert.doesNotMatch(walkthrough, /bg-\[#[^\]]+\]/);
assert.doesNotMatch(walkthrough, /function Outcome/);
assert.doesNotMatch(walkthrough, /guest demo again/i);
assert.match(walkthrough, />\s*Try guest experience\s*<\/Link>/);

assert.match(adminShell, /brand-backdrop/);
assert.match(publicHeader, />\s*Try guest experience\s*<\/Link>/);
assert.match(publicHeader, />\s*Start using heard\s*<\/Link>/);
assert.match(publicHeader, />\s*Walkthrough\s*<\/Link>/);

console.log("Shared brand language verified across public and admin surfaces.");
