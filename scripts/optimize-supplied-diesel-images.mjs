import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDirectory = process.argv[2];
if (!sourceDirectory) {
  throw new Error("Usage: node scripts/optimize-supplied-diesel-images.mjs <source-directory>");
}

const images = [
  ["RIGOL 10W-40", "diesel-10w40-20l", "Красная канистра RIGOL 10W-40.png"],
  ["RIGOL DISEL 15W-40", "diesel-15w40-20l", "Синяя канистра RIGOL 20 л с маслом.png"],
  ["RIGOL DISEL 20W-50", "diesel-20w50-20l", "Синяя_канистра_моторного_масла_20W_50.png"],
  ["RIGOL DISEL 25W-50", "diesel-25w50-20l", "Синяя канистра RIGOL 25W-50.png"],
];
const destination = new URL("../public/images/", import.meta.url);
await mkdir(destination, { recursive: true });

for (const [sourceName, outputName, newImageName] of images) {
  for (const [inputName, outputSuffix] of [
    [`${sourceName} без фона.png`, ""],
    [`${sourceName} с фоном.png`, "-bg"],
    [newImageName, "-new"],
  ]) {
    const input = join(resolve(sourceDirectory), inputName);
    const output = new URL(`${outputName}${outputSuffix}.webp`, destination);
    const info = await sharp(input)
      .resize(1000, 1000, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 86, alphaQuality: 90, effort: 6 })
      .toFile(fileURLToPath(output));
    console.log(`${outputName}${outputSuffix}.webp: ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`);
  }
}
