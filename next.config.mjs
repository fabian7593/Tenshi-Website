import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  // each language has its own root layout, so the 404 page brings its own <html>
  experimental: { globalNotFound: true },
};

export default withMDX(config);
