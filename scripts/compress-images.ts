import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const IMAGE_DIRS = ['src/assets/header-images', 'src/assets/portrait-images'];

const MAX_WIDTH = 1920;
const JPEG_QUALITY = 85;
const EXTENSIONS = new Set(['.jpeg', '.jpg', '.png']);

const SKIP_THRESHOLD = 500_000; // 500 KB

interface Result {
  file: string;
  before: number;
  after: number;
  skipped: boolean;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

async function compressImage(filePath: string): Promise<Result> {
  const before = (await stat(filePath)).size;

  if (before < SKIP_THRESHOLD) {
    return { file: filePath, before, after: before, skipped: true };
  }

  const image = sharp(filePath);
  const metadata = await image.metadata();

  let pipeline = sharp(filePath).rotate();

  if (metadata.width && metadata.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  const buffer = await pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer();

  if (buffer.length < before) {
    await Bun.write(filePath, buffer);
    return { file: filePath, before, after: buffer.length, skipped: false };
  }

  return { file: filePath, before, after: before, skipped: true };
}

async function processDirectory(dir: string): Promise<Result[]> {
  const results: Result[] = [];
  const entries = await readdir(dir);

  const imageFiles = entries.filter((f) => {
    const ext = extname(f).toLowerCase();
    return EXTENSIONS.has(ext) && !f.startsWith('.');
  });

  console.log(`\n  > ${dir} — ${imageFiles.length} images`);

  for (const file of imageFiles) {
    const filePath = join(dir, file);
    const result = await compressImage(filePath);
    results.push(result);

    if (result.skipped) {
      console.log(`     ${file} (${formatBytes(result.before)}) >>> skipped`);
    } else {
      const savings = ((1 - result.after / result.before) * 100).toFixed(1);
      console.log(`   ${file}: ${formatBytes(result.before)} → ${formatBytes(result.after)} (−${savings}%)`);
    }
  }

  return results;
}

async function main() {
  console.log('');
  console.log('Compressing source images...');
  console.log(
    `   Max width: ${MAX_WIDTH}px | JPEG quality: ${JPEG_QUALITY} | Skip under: ${formatBytes(SKIP_THRESHOLD)}`
  );

  const allResults: Result[] = [];

  for (const dir of IMAGE_DIRS) {
    const results = await processDirectory(dir);
    allResults.push(...results);
  }

  const processed = allResults.filter((r) => !r.skipped);
  const totalBefore = processed.reduce((sum, r) => sum + r.before, 0);
  const totalAfter = processed.reduce((sum, r) => sum + r.after, 0);

  console.log('\n────────────────────────────────────');
  console.log(`   ${processed.length} images compressed, ${allResults.length - processed.length} skipped`);

  if (processed.length > 0) {
    console.log(
      `   Total: ${formatBytes(totalBefore)} → ${formatBytes(totalAfter)} (−${((1 - totalAfter / totalBefore) * 100).toFixed(1)}%)`
    );
  }

  console.log('   Done!\n');
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
