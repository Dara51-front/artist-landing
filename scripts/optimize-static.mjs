import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const files = {
  "public/hero-art-desctop.jpg": 2200,
  "public/hero-art-mobile.jpg": 1200,
  "public/contact-img2.jpg": 1400,
  "public/contact-img-mobil.jpg": 1200,
};

for (const [file, width] of Object.entries(files)) {
  const input = await readFile(file);
  const output = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer();
  await writeFile(file, output);
  console.log(
    `${file}: ${(input.length / 1e6).toFixed(1)} МБ → ${(output.length / 1e6).toFixed(2)} МБ`,
  );
}
