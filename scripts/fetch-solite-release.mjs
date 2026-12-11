// Downloads the pinned Solite release into public/solite/<version>/ (spec 007). Run by `npm run fetch:solite`,
// called first by `npm run build`.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { fetchRelease } from "./lib/solite-release.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const pin = JSON.parse(readFileSync(`${root}solite-release.json`, "utf8"));
try {
  const done = await fetchRelease(pin, `${root}public/solite`);
  console.log(
    done.length
      ? `solite ${pin.version}: fetched ${done.join(", ")}`
      : `solite ${pin.version}: already in public/solite/, checked`,
  );
} catch (e) {
  console.error(`solite release: ${e.message}`);
  process.exit(1);
}
