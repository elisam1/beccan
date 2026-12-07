#!/usr/bin/env node
/**
 * Image Optimization Script
 * Converts JPEG/PNG images to WebP and AVIF formats
 * Generates responsive sizes: 400w, 800w, 1200w, 1600w
 * Preserves original images
 */

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const SOURCE_DIRS = [
  'public/media/gallery/events',
  'public/media/gallery/student-life',
  'public/media/hero',
  'public/media/videos/posters',
];

const RESPONSIVE_WIDTHS = [400, 800, 1200, 1600];
const WEBP_QUALITY = 80;
const AVIF_QUALITY = 70;
const JPEG_QUALITY = 80;

async function optimizeImage(inputPath, relPath) {
  const ext = path.extname(inputPath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) return;

  const dir = path.dirname(inputPath);
  const baseName = path.basename(inputPath, ext);

  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    const originalWidth = metadata.width || 0;

    // Generate WebP at original size
    await image
      .webp({ quality: WEBP_QUALITY })
      .toFile(path.join(dir, `${baseName}.webp`));

    // Generate AVIF at original size
    await image
      .avif({ quality: AVIF_QUALITY })
      .toFile(path.join(dir, `${baseName}.avif`));

    // Generate responsive sizes (WebP)
    for (const width of RESPONSIVE_WIDTHS) {
      if (width < originalWidth) {
        await sharp(inputPath)
          .resize(width, null, { withoutEnlargement: true })
          .webp({ quality: WEBP_QUALITY })
          .toFile(path.join(dir, `${baseName}-${width}w.webp`));

        // Also generate JPEG fallback for older browsers
        await sharp(inputPath)
          .resize(width, null, { withoutEnlargement: true })
          .jpeg({ quality: JPEG_QUALITY })
          .toFile(path.join(dir, `${baseName}-${width}w.jpg`));
      }
    }

    console.log(`✓ Optimized: ${relPath} (${originalWidth}px) -> WebP, AVIF, ${RESPONSIVE_WIDTHS.filter(w => w < originalWidth).join(', ')}w`);
  } catch (error) {
    console.error(`✗ Failed: ${relPath}`, error.message);
  }
}

async function main() {
  console.log('Starting image optimization...\n');

  for (const srcDir of SOURCE_DIRS) {
    const fullDir = path.resolve(process.cwd(), srcDir);
    if (!fs.existsSync(fullDir)) {
      console.log(`Directory not found: ${srcDir}`);
      continue;
    }

    const files = fs.readdirSync(fullDir);
    for (const file of files) {
      const fullPath = path.join(fullDir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isFile()) {
        await optimizeImage(fullPath, path.join(srcDir, file));
      }
    }
  }

  console.log('\nImage optimization complete!');
}

main().catch(console.error);