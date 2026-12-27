import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { createApiClient } = require("../packages/contracts");
test("API client preserves version prefix and prevents response caching", async () => {
  let captured;
  const client = createApiClient(
    "http://localhost:8000/api/v1/",
    async (url, options) => {
      captured = { url, options };
      return new Response(JSON.stringify({ status: "ok", version: "0.1.0" }));
    },
  );
  assert.deepEqual(await client.health(), { status: "ok", version: "0.1.0" });
  assert.equal(captured.url, "http://localhost:8000/api/v1/health");
  assert.equal(captured.options.cache, "no-store");
  assert.equal(captured.options.headers.Accept, "application/json");
});
test("API client rejects unavailable backend instead of treating error as catalog data", async () => {
  const client = createApiClient(
    "http://localhost:8000/api/v1",
    async () => new Response("Unavailable", { status: 503 }),
  );
  await assert.rejects(client.spaces(), { status: 503 });
});
test("API client rejects unsupported transport schemes", () => {
  assert.throws(() => createApiClient("file:///tmp/data"), /HTTP/);
});
