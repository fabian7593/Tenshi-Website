import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// GitHub Pages serves the site under /Tenshi-Website, so the deploy workflow sets PAGES_BASE_PATH and PAGES_SITE_URL
// (the full address, with the base path). A local `npm run dev` or `npm run build` leaves them unset and stays at `/`.
const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/\/+$/, '');
const siteUrl = (process.env.PAGES_SITE_URL || `http://localhost:3000${basePath}`).replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  basePath,
  // GitHub Pages serves files only: nothing there can resize a picture, so each one is shown as it is
  images: { unoptimized: true },
  reactStrictMode: true,
  // a busy computer can need more than the default minute for one page
  staticPageGenerationTimeout: 300,
  // next/link and the router add the base path on their own; src/lib/shared.ts reads these for everything else
  env: { TENSHI_BASE_PATH: basePath, TENSHI_SITE_URL: siteUrl },
  // each language has its own root layout, so the 404 page brings its own <html>
  experimental: { globalNotFound: true },
};

export default withMDX(config);
