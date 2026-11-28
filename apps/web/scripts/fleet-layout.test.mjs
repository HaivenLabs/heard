import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

function repoRoot() {
  let dir = dirname(fileURLToPath(import.meta.url));
  while (true) {
    if (existsSync(join(dir, "pnpm-workspace.yaml"))) return dir;
    const parent = dirname(dir);
    if (parent === dir) throw new Error("repo root not found");
    dir = parent;
  }
}

const root = repoRoot();

test("web app lives under apps/web", () => {
  assert.equal(existsSync(join(root, "apps/web/package.json")), true);
  assert.equal(existsSync(join(root, "web/package.json")), false);
  assert.equal(existsSync(join(root, "web/Dockerfile")), false);
  const compose = readFileSync(join(root, "docker-compose.yml"), "utf8");
  assert.match(compose, /dockerfile:\s*apps\/web\/Dockerfile/);
  assert.match(compose, /\.\/apps\/web:\/app\/apps\/web/);
  assert.match(compose, /\/app\/apps\/web\/node_modules/);
  assert.doesNotMatch(compose, /dockerfile:\s*web\/Dockerfile/);
  assert.doesNotMatch(compose, /\/app\/web\/node_modules/);
  const ci = readFileSync(join(root, ".github/workflows/ci.yml"), "utf8");
  assert.match(ci, /--file apps\/web\/Dockerfile/);
  assert.doesNotMatch(ci, /--file web\/Dockerfile/);
  const workspace = readFileSync(join(root, "pnpm-workspace.yaml"), "utf8");
  assert.match(workspace, /apps\/\*/);
  assert.match(workspace, /packages\/\*/);
  assert.doesNotMatch(workspace, /^ {2}- web$/m);
  assert.match(workspace, /minimumReleaseAge:\s*1440/);
  assert.match(workspace, /trustLockfile:\s*false/);
  assert.match(workspace, /blockExoticSubdeps:\s*true/);
});

test("production web image copies the workspace app and design tokens", () => {
  const dockerfile = readFileSync(join(root, "apps/web/Dockerfile"), "utf8");
  assert.match(dockerfile, /COPY apps\/web\/package\.json/);
  assert.match(dockerfile, /COPY packages\/design-tokens\/package\.json/);
  assert.match(dockerfile, /COPY apps\/web /);
  assert.match(dockerfile, /WORKDIR \/app\/apps\/web/);
  assert.doesNotMatch(dockerfile, /COPY web\b/);
  assert.doesNotMatch(dockerfile, /WORKDIR \/app\/web/);
});

test("layout imports workspace design tokens for heard", () => {
  const layout = readFileSync(join(root, "apps/web/app/layout.tsx"), "utf8");
  assert.match(layout, /@haiven\/design-tokens\/css/);
  assert.match(layout, /data-haiven-product="heard"/);
  assert.doesNotMatch(layout, /packages\/design-tokens\/src\/tokens\.css/);
  const tokens = JSON.parse(
    readFileSync(join(root, "packages/design-tokens/package.json"), "utf8"),
  );
  assert.equal(tokens.name, "@haiven/design-tokens");
  assert.equal(tokens.exports["./css"], "./src/tokens.css");
  const web = JSON.parse(readFileSync(join(root, "apps/web/package.json"), "utf8"));
  assert.equal(web.name, "@heard/web");
  assert.equal(web.dependencies["@haiven/design-tokens"], "workspace:*");
});
