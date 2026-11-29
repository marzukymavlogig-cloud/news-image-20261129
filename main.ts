// news-image-20261129 — "THE WORLD." front page for Sunday 29 November 2026.
//
// The poster sums up the day's world news as reported by early Sunday
// morning (UTC): Spain votes in a snap general election (lead), Victoria's
// Coalition landslide is confirmed with Jess Wilson starting her first day
// as premier-elect, Taiwan's DPP gains while Taipei stays blue and Beijing
// answers that "reunification" cannot be stopped, a magnitude 6.7 quake
// strikes Kamchatka at 01:15 local time, plus the day ahead and a ticker.
// Rendered at 1024x1024 from poster.html (headless Chromium) and shipped
// here as entry.png; this program validates it and copies it to the
// output directory. Node 22, standard library only. No network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const entryUrl = new URL("./entry.png", import.meta.url);
const bytes = readFileSync(entryUrl);

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length < 33 || !PNG_MAGIC.every((v, i) => bytes[i] === v)) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  console.error("entry.png has no IHDR chunk");
  process.exit(1);
}
// The file must end with a valid IEND chunk (length 0, type "IEND",
// CRC 0xae426082); anything else means the image data is incomplete.
const IEND_TAIL = Buffer.concat([
  Buffer.from([0x00, 0x00, 0x00, 0x00]),
  Buffer.from("IEND", "ascii"),
  Buffer.from([0xae, 0x42, 0x60, 0x82]),
]);
if (bytes.length < 45 || !bytes.subarray(bytes.length - 12).equals(IEND_TAIL)) {
  console.error("entry.png is not a whole PNG: file may be truncated");
  process.exit(1);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);

if (bytes.length > 1048576) {
  console.error(`entry.png is ${bytes.length} bytes (max 1048576)`);
  process.exit(1);
}
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(entryUrl, dest);
console.log(`wrote ${dest} (${width}x${height}, ${bytes.length} bytes)`);
