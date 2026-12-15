import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
const products = JSON.parse(
  await readFile(
    new URL("../src/data/source-products.json", import.meta.url),
    "utf8",
  ),
);
const directory = new URL("../public/images/", import.meta.url);
await mkdir(directory, { recursive: true });
for (const product of products) {
  const response = await fetch(product.image);
  if (!response.ok)
    throw new Error(`Asset fetch failed: ${response.status} ${product.id}`);
  const image = await sharp(Buffer.from(await response.arrayBuffer()))
    .resize(900, 900, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 87 })
    .toBuffer();
  await writeFile(new URL(`${product.id}.webp`, directory), image);
  console.log(`${product.id}: ${Math.round(image.length / 1024)} KB`);
}
