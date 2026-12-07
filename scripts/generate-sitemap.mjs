#!/usr/bin/env node
/**
 * Sitemap and robots.txt Generator
 * Generates sitemap.xml and robots.txt for Beccan School website
 * Run during build process
 */

import fs from 'fs';
import path from 'path';

const siteUrl = 'https://beccanschool.edu.gh';
const outputDir = path.resolve(process.cwd(), 'dist');

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/about', changefreq: 'monthly', priority: 0.8 },
  { path: '/academics', changefreq: 'monthly', priority: 0.8 },
  { path: '/admissions', changefreq: 'monthly', priority: 0.9 },
  { path: '/facilities', changefreq: 'monthly', priority: 0.7 },
  { path: '/gallery', changefreq: 'weekly', priority: 0.7 },
  { path: '/news', changefreq: 'daily', priority: 0.8 },
  { path: '/contact', changefreq: 'yearly', priority: 0.6 },
];

const newsRoutes = [
  // These would be dynamically generated from CMS in production
  // For now, we include a placeholder for the news listing
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  sitemap += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" `;
  sitemap += `xmlns:xhtml="http://www.w3.org/1999/xhtml" `;
  sitemap += `xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

  for (const route of staticRoutes) {
    sitemap += `  <url>\n`;
    sitemap += `    <loc>${siteUrl}${route.path}</loc>\n`;
    sitemap += `    <lastmod>${today}</lastmod>\n`;
    sitemap += `    <changefreq>${route.changefreq}</changefreq>\n`;
    sitemap += `    <priority>${route.priority}</priority>\n`;
    sitemap += `  </url>\n`;
  }

  sitemap += `</urlset>\n`;

  return sitemap;
}

function generateRobotsTxt() {
  let robots = `User-agent: *\n`;
  robots += `Allow: /\n\n`;
  robots += `Sitemap: ${siteUrl}/sitemap.xml\n\n`;
  robots += `# Disallow admin and private areas\n`;
  robots += `Disallow: /api/\n`;
  robots += `Disallow: /admin/\n`;
  robots += `Disallow: /uploads/\n\n`;
  robots += `# Crawl-delay for respectful crawling\n`;
  robots += `Crawl-delay: 10\n`;

  return robots;
}

function main() {
  console.log('Generating sitemap.xml and robots.txt...\n');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const sitemap = generateSitemap();
  const sitemapPath = path.join(outputDir, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, sitemap, 'utf-8');
  console.log(`✓ Generated: ${sitemapPath}`);

  const robots = generateRobotsTxt();
  const robotsPath = path.join(outputDir, 'robots.txt');
  fs.writeFileSync(robotsPath, robots, 'utf-8');
  console.log(`✓ Generated: ${robotsPath}`);

  console.log('\nSitemap and robots.txt generation complete!');
}

main();