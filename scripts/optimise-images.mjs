/** Builds the responsive WebP artwork in public/work, public/about and public/certificates from the originals. */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const captures = process.argv[2];
if (!captures) throw new Error("Usage: node scripts/optimise-images.mjs <folder with 1600x900 site captures>");

const WORK = [
  ["jomlocal", `${captures}/jomlocal.png`],
  ["rafeq", `${captures}/rafeq.png`],
  ["mada-erp", `${captures}/mada-erp.png`],
  ["ace-star-tech", `${captures}/acetechsi.png`],
  ["asia-surface", `${captures}/asia-surface.png`],
  ["acestartech-academy", `${captures}/academy.png`],
  ["saham", `${captures}/saham.png`],
  ["smart-parking", `${captures}/parking.png`],
  ["unisiraj-app", `${captures}/unisiraj.png`],
  ["baldguard-ai", "public/baldai project.png", { left: 158, top: 0, width: 1456, height: 819 }],
  ["smart-email-assistant", "public/Smart Email Assistant.png"],
  ["environmental-monitoring", "public/Environmental Monitoring System.png"],
  ["car-speed-detection", "public/Arduino-IR-Sensor-Car-speed.jpg", null, "contain"],
];
const CERTIFICATES = [
  ["board-infinity", "public/Build Intelligent Agents Using DeepSeek & N8N.png"],
  ["cisco", "public/Introduction to IoT & Digital Transformation.PNG"],
  ["uc-irvine", "public/IntroductiontotheInternetofThingsandEmbeddedSystem.png"],
  ["postech", "public/Programming with IoT Boards POSTECH.PNG"],
];
await Promise.all(["work", "about", "certificates"].map((dir) => mkdir(`public/${dir}`, { recursive: true })));

await Promise.all([
  ...WORK.flatMap(([slug, source, crop, fit = "cover"]) =>
    [1600].map((width) => {
      const image = sharp(source);
      return (crop ? image.extract(crop) : image)
        .resize(width, (width * 9) / 16, { fit, position: "top", background: "#ffffff" })
        .flatten({ background: "#ffffff" })
        .webp({ quality: 80 })
        .toFile(`public/work/${slug}.webp`);
    })),
  ...[704].map((width) =>
    sharp("public/personal pic.png").extract({ left: 0, top: 290, width: 704, height: 1000 }).resize(width).webp({ quality: 84 }).toFile(`public/about/portrait.webp`)),
  ...CERTIFICATES.map(([slug, source]) => sharp(source).trim().resize(1000).flatten({ background: "#ffffff" }).webp({ quality: 80 }).toFile(`public/certificates/${slug}.webp`)),
]);
