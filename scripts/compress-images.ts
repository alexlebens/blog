import sharp, { type Metadata } from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const STATIC_IMAGE_DIRS = ['src/assets/header-images', 'src/assets/portrait-images'];
const BLOG_DIR = 'src/content/blog';

const MAX_WIDTH = 1920;
const JPEG_QUALITY = 85;
const EXTENSIONS = new Set(['.jpeg', '.jpg', '.png', '.webp']);

const SKIP_THRESHOLD = 500_000; // 500 KB
const COMPRESSED_MARKER = 'blog-compressed';
const MARKER_BUFFER = Buffer.from(COMPRESSED_MARKER);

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

function isAlreadyCompressed(metadata: Metadata): boolean {
  return metadata.exif ? metadata.exif.includes(MARKER_BUFFER) : false;
}

async function getDirectories(baseDir: string): Promise<string[]> {
  const dirs: string[] = [];
  try {
    const entries = await readdir(baseDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith('.')) {
        const fullPath = join(baseDir, entry.name);
        dirs.push(fullPath);
        dirs.push(...(await getDirectories(fullPath)));
      }
    }
  } catch {
    // Directory might not exist or cannot be read
  }
  return dirs;
}

async function getImageDirectories(): Promise<string[]> {
  const blogDirs = await getDirectories(BLOG_DIR);
  return [...STATIC_IMAGE_DIRS, BLOG_DIR, ...blogDirs];
}

async function compressImage(filePath: string): Promise<Result> {
  const before = (await stat(filePath)).size;

  if (before < SKIP_THRESHOLD) {
    return { file: filePath, before, after: before, skipped: true };
  }

  const image = sharp(filePath);
  const metadata = await image.metadata();

  if (isAlreadyCompressed(metadata)) {
    return { file: filePath, before, after: before, skipped: true };
  }

  let pipeline = sharp(filePath)
    .rotate()
    .withMetadata({
      exif: {
        IFD0: {
          ImageDescription: COMPRESSED_MARKER,
        },
      },
    });

  if (metadata.width && metadata.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  const ext = extname(filePath).toLowerCase();
  let buffer: Buffer;

  if (ext === '.png' || metadata.format === 'png') {
    buffer = await pipeline.png({ compressionLevel: 9, effort: 7 }).toBuffer();
  } else if (ext === '.webp' || metadata.format === 'webp') {
    buffer = await pipeline.webp({ quality: JPEG_QUALITY }).toBuffer();
  } else {
    buffer = await pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer();
  }

  if (buffer.length < before) {
    await Bun.write(filePath, buffer);
    return { file: filePath, before, after: buffer.length, skipped: false };
  }

  return { file: filePath, before, after: before, skipped: true };
}

async function processDirectory(dir: string): Promise<Result[]> {
  const results: Result[] = [];
  let entries: string[] = [];

  try {
    entries = await readdir(dir);
  } catch {
    return results;
  }

  const imageFiles = entries.filter((f) => {
    const ext = extname(f).toLowerCase();
    return EXTENSIONS.has(ext) && !f.startsWith('.');
  });

  if (imageFiles.length === 0) {
    return results;
  }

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

  const imageDirs = await getImageDirectories();
  const allResults: Result[] = [];

  for (const dir of imageDirs) {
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
