import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchRelease } from "./lib/solite-release.mjs";

const bytes = new TextEncoder().encode("a fake flash image");
const pinOf = (data, over = {}) => ({
  version: "9.9.9",
  tag: "v9.9.9",
  files: [
    {
      name: "solite-9.9.9-flash.bin",
      sha256: createHash("sha256").update(data).digest("hex"),
      size: data.length,
      ...over,
    },
  ],
});
// A local fake of GitHub's release downloads.
const fake =
  (served, calls = []) =>
  async (url) => {
    calls.push(url);
    return { ok: true, status: 200, arrayBuffer: async () => served.buffer.slice(0) };
  };
const tmp = () => mkdtempSync(join(tmpdir(), "solite-rel-"));

test("a correct file is written under public/solite/<version>/", async () => {
  const out = tmp();
  const done = await fetchRelease(pinOf(bytes), out, { fetchImpl: fake(bytes) });
  assert.deepEqual(done, ["solite-9.9.9-flash.bin"]);
  assert.deepEqual(readFileSync(join(out, "9.9.9", "solite-9.9.9-flash.bin")), Buffer.from(bytes));
});

test("a file of the wrong size is refused and nothing is left", async () => {
  const out = tmp();
  await assert.rejects(
    fetchRelease(pinOf(bytes, { size: 3 }), out, { fetchImpl: fake(bytes) }),
    /bytes, the pin says 3/,
  );
  assert.deepEqual(readdirSync(join(out, "9.9.9")), []);
});

test("a file of the wrong hash is refused and nothing is left", async () => {
  const out = tmp();
  const other = new TextEncoder().encode("a fake flash imagX");
  await assert.rejects(
    fetchRelease(pinOf(bytes), out, { fetchImpl: fake(other) }),
    /SHA-256 differs from the pin/,
  );
  assert.deepEqual(readdirSync(join(out, "9.9.9")), []);
});

test("a file already there and correct is not fetched again", async () => {
  const out = tmp();
  await fetchRelease(pinOf(bytes), out, { fetchImpl: fake(bytes) });
  const calls = [];
  const done = await fetchRelease(pinOf(bytes), out, { fetchImpl: fake(bytes, calls) });
  assert.deepEqual(done, []);
  assert.equal(calls.length, 0);
});

test("a corrupt file already there is replaced by a correct download", async () => {
  const out = tmp();
  const file = join(out, "9.9.9", "solite-9.9.9-flash.bin");
  mkdirSync(join(out, "9.9.9"), { recursive: true });
  writeFileSync(file, "garbage");
  const done = await fetchRelease(pinOf(bytes), out, { fetchImpl: fake(bytes) });
  assert.deepEqual(done, ["solite-9.9.9-flash.bin"]);
  assert.deepEqual(readFileSync(file), Buffer.from(bytes));
});

test("a failed download (HTTP 404) is reported with its address", async () => {
  const out = tmp();
  const notFound = async () => ({ ok: false, status: 404 });
  await assert.rejects(
    fetchRelease(pinOf(bytes), out, { fetchImpl: notFound, base: "http://localhost:1" }),
    /http:\/\/localhost:1\/v9.9.9\/solite-9.9.9-flash.bin: HTTP 404/,
  );
});
