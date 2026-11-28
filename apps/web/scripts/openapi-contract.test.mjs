import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { contractRelativePath, validateOpenApiDocument } from "./validate-openapi-contract.mjs";

function repoRoot() {
  let dir = dirname(fileURLToPath(import.meta.url));
  while (true) {
    if (existsSync(join(dir, "pnpm-workspace.yaml"))) return dir;
    const parent = dirname(dir);
    if (parent === dir) throw new Error("repo root not found");
    dir = parent;
  }
}

test("validation reads the versioned heard OpenAPI JSON contract", () => {
  assert.equal(contractRelativePath, "packages/contracts/openapi/v1/heard.openapi.v1.json");
  const path = join(repoRoot(), contractRelativePath);
  assert.equal(existsSync(path), true, path);
  const result = validateOpenApiDocument(JSON.parse(readFileSync(path, "utf8")));
  assert.deepEqual(result.errors, []);
  assert.ok(result.pathCount >= 1);
});

test("validation rejects a dangling component $ref", () => {
  const result = validateOpenApiDocument({
    openapi: "3.1.0",
    info: { title: "fixture", version: "0.0.0" },
    paths: {
      "/dangling": {
        get: {
          responses: {
            200: {
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/MissingSchema" },
                },
              },
            },
          },
        },
      },
    },
    components: { schemas: {} },
  });
  assert.ok(result.errors.some((error) => /unresolved component reference/.test(error)));
});
