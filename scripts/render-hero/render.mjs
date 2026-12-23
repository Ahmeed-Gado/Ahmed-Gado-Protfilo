/**
 * Renders the hero camera move to WebP frames in public/hero.
 *   npm i --no-save puppeteer-core three && node scripts/render-hero/render.mjs
 * Options: --set desktop|mobile, --only 0,40,95 (preview frames), --out <dir>, --samples <n>
 */
import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { parseArgs } from "node:util";
import sharp from "sharp";
import { cutout } from "./cutout.mjs";

const SETS = {
  desktop: { width: 1600, height: 900, frames: 110, quality: 74 },
  mobile: { width: 720, height: 1280, frames: 72, quality: 72 },
};
const { values: args } = parseArgs({ options: { set: { type: "string", default: "desktop" }, only: { type: "string" }, out: { type: "string", default: "public/hero" }, samples: { type: "string", default: "48" } } });
const set = SETS[args.set];
if (!set) throw new Error(`Unknown --set ${args.set}`);

const root = process.cwd();
const require = createRequire(process.env.PUPPETEER_FROM ?? import.meta.url);
const puppeteer = require("puppeteer-core");
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const html = `<!doctype html><body style="margin:0"><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><script type="module" src="/scene.js"></script>`;
const person = await cutout();
const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  if (pathname === "/") return res.setHeader("content-type", "text/html").end(html);
  if (pathname === "/person.png") return res.setHeader("content-type", "image/png").end(person);
  const file = pathname === "/scene.js" ? path.join(root, "scripts/render-hero/scene.js") : path.join(root, "node_modules", path.normalize(pathname));
  try { res.setHeader("content-type", "text/javascript").end(await readFile(file)); }
  catch { res.writeHead(404).end(); }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, protocolTimeout: 120000, args: ["--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu"] });
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.error(e.message));
  page.on("console", (m) => m.type() === "error" && console.error(m.text()));
  await page.goto(`http://127.0.0.1:${server.address().port}/?w=${set.width}&h=${set.height}&samples=${args.samples}`);
  await page.waitForFunction("window.ready", { timeout: 20000 });
  const out = path.join(args.out, args.set);
  await mkdir(out, { recursive: true });
  const frames = args.only ? args.only.split(",").map(Number) : [...Array(set.frames).keys()];
  const started = Date.now();
  let bytes = 0;
  for (const i of frames) {
    const url = await page.evaluate((t) => window.renderFrame(t), i / (set.frames - 1));
    const info = await sharp(Buffer.from(url.split(",")[1], "base64")).webp({ quality: set.quality, effort: 5 }).toFile(path.join(out, `${String(i).padStart(3, "0")}.webp`));
    bytes += info.size;
  }
  console.log(`${args.set}: ${frames.length} frames, ${(bytes / 1024).toFixed(0)} KB, ${((Date.now() - started) / 1000).toFixed(1)} s`);
} finally {
  await browser.close();
  server.close();
}
