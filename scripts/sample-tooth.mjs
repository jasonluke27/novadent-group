// Samples ~1,000 evenly spaced gold-dust points from the Novadent mark (Poisson-disc, brightness from the artwork).
// Re-run only if public/brand/novadent-mark.png changes:  node scripts/sample-tooth.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const TARGET = 1000;
const { data, info } = await sharp("public/brand/novadent-mark.png").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const at = (x, y) => {
  const i = (Math.round(y) * W + Math.round(x)) * 4;
  return { a: data[i + 3], lum: (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255 };
};
const inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H && at(x, y).a > 128;

let area = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 128) area++;

// Bridson's Poisson-disc sampling; tune the radius until the count lands near TARGET.
function poisson(r) {
  const cell = r / Math.SQRT2, gw = Math.ceil(W / cell), gh = Math.ceil(H / cell);
  const grid = new Int32Array(gw * gh).fill(-1), pts = [], active = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const add = (p) => { pts.push(p); active.push(p); grid[Math.floor(p[1] / cell) * gw + Math.floor(p[0] / cell)] = pts.length - 1; };
  const far = (x, y) => {
    const gx = Math.floor(x / cell), gy = Math.floor(y / cell);
    for (let j = Math.max(0, gy - 2); j <= Math.min(gh - 1, gy + 2); j++)
      for (let i = Math.max(0, gx - 2); i <= Math.min(gw - 1, gx + 2); i++) {
        const q = grid[j * gw + i];
        if (q >= 0 && Math.hypot(pts[q][0] - x, pts[q][1] - y) < r) return false;
      }
    return true;
  };
  // The mark is several disconnected shapes, so re-seed whenever a shape is full.
  const seed1 = () => { for (let t = 0; t < 20000; t++) { const p = [rnd() * W, rnd() * H]; if (inside(...p) && far(...p)) { add(p); return true; } } return false; };
  seed1();
  while (active.length) {
    const k = Math.floor(rnd() * active.length), [px, py] = active[k];
    let found = false;
    for (let n = 0; n < 30; n++) {
      const ang = rnd() * 2 * Math.PI, d = r * (1 + rnd());
      const x = px + Math.cos(ang) * d, y = py + Math.sin(ang) * d;
      if (!inside(x, y)) continue;
      const gx = Math.floor(x / cell), gy = Math.floor(y / cell);
      let ok = true;
      for (let j = Math.max(0, gy - 2); j <= Math.min(gh - 1, gy + 2) && ok; j++)
        for (let i = Math.max(0, gx - 2); i <= Math.min(gw - 1, gx + 2); i++) {
          const q = grid[j * gw + i];
          if (q >= 0 && Math.hypot(pts[q][0] - x, pts[q][1] - y) < r) { ok = false; break; }
        }
      if (ok) { add([x, y]); found = true; break; }
    }
    if (!found) { active.splice(k, 1); if (!active.length) seed1(); }
  }
  return pts;
}

let r = Math.sqrt(area / TARGET) * 0.95, pts = poisson(r);
for (let i = 0; i < 12 && Math.abs(pts.length - TARGET) > 20; i++) { r *= Math.sqrt(pts.length / TARGET); pts = poisson(r); }

// Normalise brightness to 0..1 over the sampled points.
const lums = pts.map(([x, y]) => at(x, y).lum), lo = Math.min(...lums), hi = Math.max(...lums);
const out = pts.map(([x, y], i) => [+(x / W).toFixed(3), +(y / H).toFixed(3), +((lums[i] - lo) / (hi - lo || 1)).toFixed(1)]);
writeFileSync("components/gold-dust-tooth.json", JSON.stringify(out));
console.log(`${out.length} points, r=${r.toFixed(2)}`);
