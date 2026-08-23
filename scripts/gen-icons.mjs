// Generates PWA/app icons from an inline SVG using sharp.
// Runs automatically before dev/build (see package.json scripts).
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "icons");

const BRAND = "#155dfc";

/** @param {number} size @param {boolean} maskable */
function iconSvg(size, maskable = false) {
  const r = maskable ? 0 : Math.round(size * 0.22);
  // Safe zone: shrink the wordmark on maskable icons so it survives cropping.
  const fontSize = Math.round(size * (maskable ? 0.4 : 0.46));
  const cy = Math.round(size * 0.5 + fontSize * 0.34);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="${BRAND}"/>
  <text x="50%" y="${cy}" text-anchor="middle"
        font-family="Segoe UI, Arial, sans-serif" font-weight="800"
        font-size="${fontSize}" fill="#ffffff" letter-spacing="-2">px</text>
</svg>`;
}

async function png(size, name, maskable = false) {
  const svg = Buffer.from(iconSvg(size, maskable));
  await sharp(svg).png().toFile(join(outDir, name));
}

async function main() {
  await mkdir(outDir, { recursive: true });
  await Promise.all([
    png(192, "icon-192.png"),
    png(512, "icon-512.png"),
    png(512, "icon-maskable-512.png", true),
    png(180, "apple-touch-icon.png"),
    png(32, "favicon-32.png"),
    png(16, "favicon-16.png"),
  ]);
  console.log("✓ icons generated in public/icons");
}

main().catch((e) => {
  console.error("icon generation failed:", e.message);
  process.exit(0); // don't block dev/build if icon gen fails
});
