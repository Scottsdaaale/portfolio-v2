// Makes every size of the home page images ahead of time, so the server never has to.
// Run `npm run images` after adding or replacing an image in public/work.
import { mkdir, readdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sizes = JSON.parse(await readFile("lib/image-sizes.json", "utf8"));
const sources = [
  "public/scotty-peterson-headshot.jpg",
  ...(await readdir("public/work")).filter((file) => file.endsWith(".webp")).map((file) => `public/work/${file}`),
];

await rm("public/img", { recursive: true, force: true });
await mkdir("public/img", { recursive: true });

let total = 0;
for (const source of sources) {
  const { width } = await sharp(source).metadata();
  // Every size up to the first one that holds the full image.
  const last = sizes.find((size) => size >= width) ?? sizes.at(-1);
  await Promise.all(
    sizes
      .filter((size) => size <= last)
      .map(async (size) => {
        const { size: bytes } = await sharp(source)
          .resize({ width: size, withoutEnlargement: true })
          .avif({ quality: 62, chromaSubsampling: "4:4:4" })
          .toFile(`public/img/${path.parse(source).name}-${size}.avif`);
        total += bytes;
      }),
  );
}
console.log(`${sources.length} images, ${Math.round(total / 1024)} KB in all sizes`);
