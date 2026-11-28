import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const contractRelativePath = "packages/contracts/openapi/v1/heard.openapi.v1.json";

function collectRefs(node, refs = []) {
  if (Array.isArray(node)) {
    for (const item of node) collectRefs(item, refs);
    return refs;
  }
  if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      if (key === "$ref" && typeof value === "string") refs.push(value);
      else collectRefs(value, refs);
    }
  }
  return refs;
}

function resolvePointer(document, ref) {
  let node = document;
  for (const part of ref.slice(2).split("/")) {
    if (!node || typeof node !== "object" || !Object.hasOwn(node, part)) return false;
    node = node[part];
  }
  return true;
}

export function validateOpenApiDocument(document) {
  const errors = [];
  if (document?.openapi !== "3.1.0") errors.push("expected OpenAPI 3.1.0");
  if (!document?.info || typeof document.info !== "object") errors.push("missing info section");
  if (!document?.paths || typeof document.paths !== "object") errors.push("missing paths section");
  const pathCount =
    document?.paths && typeof document.paths === "object" ? Object.keys(document.paths).length : 0;
  if (pathCount === 0) errors.push("contract has no API paths");
  for (const ref of collectRefs(document)) {
    if (!ref.startsWith("#/components/")) continue;
    if (!resolvePointer(document, ref)) errors.push(`unresolved component reference ${ref}`);
  }
  return { errors, pathCount };
}

async function main() {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  let repoRoot = scriptDir;
  while (!path.basename(repoRoot).match(/^$/)) {
    try {
      await readFile(path.join(repoRoot, "pnpm-workspace.yaml"));
      break;
    } catch {
      const parent = path.dirname(repoRoot);
      if (parent === repoRoot) throw new Error("repo root not found");
      repoRoot = parent;
    }
  }
  const contract = JSON.parse(await readFile(path.join(repoRoot, contractRelativePath), "utf8"));
  const result = validateOpenApiDocument(contract);
  if (result.errors.length > 0) {
    for (const error of result.errors)
      console.error(`OpenAPI contract validation failed: ${error}`);
    process.exit(1);
  }
  console.log(`OpenAPI contract validated (${result.pathCount} paths).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
