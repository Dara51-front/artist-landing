// Сжимает оригиналы работ и раскладывает их по именам из списка works.
//
// Запуск из корня проекта:   node scripts/optimize-images.mjs
// Другой файл со списком:    node scripts/optimize-images.mjs works.json
// Пересобрать всё заново:    node scripts/optimize-images.mjs --force
//
// Что нужно:  npm install -D sharp
// Оригиналы:  папка originals/ в корне проекта, имя файла = id работы
//             (perehod.jpg, kartina-056.png и т. д., регистр и расширение не важны)
// Результат:  public/images/works/<id>.webp        (до 1600 px, для лайтбокса)
//             public/images/works/thumb/<id>.webp  (до 600 px, для сетки)
//             src/work-sizes.json                  (размеры превью, чтобы страница не прыгала)

import { readFile, writeFile, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const force = args.includes("--force");
const worksFile = args.find((a) => !a.startsWith("--")) ?? "db.json";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "originals");
const OUT_DIR = path.join(ROOT, "public", "images", "works");
const THUMB_DIR = path.join(OUT_DIR, "thumb");
const SIZES_FILE = path.join(ROOT, "src", "work-sizes.json");

const FULL = { size: 1600, quality: 82 };
const THUMB = { size: 600, quality: 78 };
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp"]);

const exists = async (file) => {
  try {
    return await stat(file);
  } catch {
    return null;
  }
};

const convert = (input, output, { size, quality }) =>
  sharp(input, { limitInputPixels: false })
    .rotate() // учесть поворот из EXIF (фото с телефона)
    .resize({ width: size, height: size, fit: "inside", withoutEnlargement: true })
    .webp({ quality })
    .toFile(output);

const raw = JSON.parse(await readFile(path.join(ROOT, worksFile), "utf8"));
const works = Array.isArray(raw) ? raw : raw.works;
if (!Array.isArray(works)) {
  console.error(`В ${worksFile} не найден массив works.`);
  process.exit(1);
}

let originals;
try {
  originals = await readdir(SRC_DIR);
} catch {
  console.error("Нет папки originals/. Создайте её и положите туда фото работ.");
  process.exit(1);
}

// имя без расширения (в нижнем регистре) -> имя файла
const byName = new Map();
for (const file of originals) {
  const { name, ext } = path.parse(file);
  if (EXTENSIONS.has(ext.toLowerCase())) byName.set(name.toLowerCase(), file);
}

await mkdir(THUMB_DIR, { recursive: true });

const sizes = (await exists(SIZES_FILE)) ? JSON.parse(await readFile(SIZES_FILE, "utf8")) : {};
const missing = [];
const failed = [];
const used = new Set();
let done = 0;
let skipped = 0;

for (const work of works) {
  const id = String(work.id);
  const file = byName.get(id.toLowerCase());
  if (!file) {
    missing.push(id);
    continue;
  }
  used.add(file);

  const input = path.join(SRC_DIR, file);
  const full = path.join(OUT_DIR, `${id}.webp`);
  const thumb = path.join(THUMB_DIR, `${id}.webp`);

  const [inStat, thumbStat] = await Promise.all([stat(input), exists(thumb)]);
  const upToDate = thumbStat && thumbStat.mtimeMs > inStat.mtimeMs && (await exists(full)) && sizes[id];
  if (upToDate && !force) {
    skipped++;
    continue;
  }

  try {
    await convert(input, full, FULL);
    const info = await convert(input, thumb, THUMB);
    sizes[id] = { w: info.width, h: info.height };
    done++;
    console.log(`✓ ${id}`);
  } catch (error) {
    failed.push(`${id}: ${error.message}`);
  }
}

await writeFile(SIZES_FILE, JSON.stringify(sizes, null, 2));

const unmatched = [...byName.values()].filter((f) => !used.has(f));

console.log(`\nГотово: ${done}, без изменений: ${skipped}, нет оригинала: ${missing.length}`);
if (missing.length) console.log("\nНет файла в originals/ для:\n  " + missing.join("\n  "));
if (unmatched.length)
  console.log("\nФайлы в originals/, которых нет в списке works (опечатка в имени?):\n  " + unmatched.join("\n  "));
if (failed.length) console.log("\nОшибки:\n  " + failed.join("\n  "));
