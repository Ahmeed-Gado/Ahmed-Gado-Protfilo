/** Cuts the profile portrait out of its plain grey studio background, for the opening frames of the hero. */
import sharp from "sharp";

const SOURCE = "public/personal pic.png";
/** The photo ends at the shoulders' edge, so both sleeves are continued this far to give them an outline. */
const SLEEVE = 50;
const CROP = { top: 370, bottom: 1400 };

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const luma = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;

/** Least-squares fit of c0 + c1x + c2y + c3x² + c4y² to the visible background. */
function fitBackground(samples) {
  const size = 5;
  const m = Array.from({ length: size }, () => new Array(size + 1).fill(0));
  for (const [x, y, value] of samples) {
    const row = [1, x, y, x * x, y * y];
    for (let i = 0; i < size; i++) { for (let j = 0; j < size; j++) m[i][j] += row[i] * row[j]; m[i][size] += row[i] * value; }
  }
  for (let i = 0; i < size; i++) {
    const pivot = m[i][i];
    for (let j = i; j <= size; j++) m[i][j] /= pivot;
    for (let k = 0; k < size; k++) if (k !== i) { const f = m[k][i]; for (let j = i; j <= size; j++) m[k][j] -= f * m[i][j]; }
  }
  const c = m.map((row) => row[size]);
  return (x, y) => c[0] + c[1] * x + c[2] * y + c[3] * x * x + c[4] * y * y;
}

/** Face, ears and jumper are lighter than the key would allow, so they are always kept. */
const isProtected = (x, y) => ((x - 356) / 112) ** 2 + ((y - 690) / 172) ** 2 < 1 || ((x - 356) / 134) ** 2 + ((y - 684) / 44) ** 2 < 1 || (y > 800 && x > 252 && x < 466);

export async function cutout() {
  const { data, info } = await sharp(SOURCE).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width } = info;
  const at = (x, y) => { const i = (y * width + x) * 3; return [data[i], data[i + 1], data[i + 2]]; };

  const samples = [];
  for (let y = 300; y < 860; y += 10) for (const x of [6, 30, 60, 90, 120, 145, 565, 590, 620, 650, 680, 698]) {
    const value = luma(...at(x, y));
    if (value > 125) samples.push([x / width, y / 1000, value]);
  }
  const background = fitBackground(samples);

  const outWidth = width + SLEEVE * 2, outHeight = CROP.bottom - CROP.top;
  const out = Buffer.alloc(outWidth * outHeight * 4);
  for (let oy = 0; oy < outHeight; oy++) for (let ox = 0; ox < outWidth; ox++) {
    const y = oy + CROP.top, x = ox - SLEEVE;
    const outside = x < 0 ? -x : Math.max(0, x - width + 1);
    const o = (oy * outWidth + ox) * 4;
    if (outside) {
      // Rounded shoulder, then a sleeve that falls almost straight.
      const start = x < 0 ? 950 : 940;
      const reach = (SLEEVE - 12) * Math.sqrt(1 - (1 - Math.min(1, Math.max(0, (y - start) / 150))) ** 2) + Math.max(0, y - start - 150) * 0.03;
      const row = Math.max(y, start + 24);
      const cloth = at(x < 0 ? outside : width - 1 - outside, row);
      for (let c = 0; c < 3; c++) out[o + c] = Math.max(5, cloth[c] * 0.92);
      out[o + 3] = 255 * (1 - smooth(-1.2, 1.2, outside - reach));
      continue;
    }
    const pixel = at(x, y);
    const back = background(x / width, y / 1000);
    const alpha = isProtected(x, y) ? 1 : smooth(0.07, 0.42, 1 - luma(...pixel) / back);
    for (let c = 0; c < 3; c++) out[o + c] = alpha > 0.02 ? Math.min(255, Math.max(0, (pixel[c] - (1 - alpha) * back) / alpha)) : 0;
    out[o + 3] = 255 * alpha;
  }
  return sharp(out, { raw: { width: outWidth, height: outHeight, channels: 4 } }).png().toBuffer();
}
