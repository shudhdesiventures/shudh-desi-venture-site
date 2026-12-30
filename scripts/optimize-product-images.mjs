import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run optimize-images -- <source-folder>');
  process.exit(1);
}
const output = path.resolve('public/images');

function slug(value) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (/\.(png|jpe?g|webp)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

await fs.mkdir(output, { recursive: true });
const files = await walk(source);
for (const file of files) {
  const relative = path.relative(source, file);
  const isLogo = path.basename(file).toLowerCase().includes('logo');
  const folder = isLogo ? '' : path.basename(path.dirname(file));
  const targetDir = isLogo ? output : path.join(output, slug(folder));
  await fs.mkdir(targetDir, { recursive: true });
  const target = path.join(targetDir, `${slug(path.basename(file))}.webp`);
  await sharp(file)
    .rotate()
    .resize({ width: isLogo ? 320 : 1100, height: isLogo ? 320 : 1100, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: isLogo ? 90 : 82, effort: 5 })
    .toFile(target);
  console.log(`${relative} -> ${path.relative(process.cwd(), target)}`);
}
