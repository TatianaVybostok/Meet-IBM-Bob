import type { NextConfig } from 'next';

// Set NEXT_PUBLIC_BASE_PATH=/Meet-IBM-Bob when building for GitHub Pages (project site).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
