import type { NextConfig } from 'next';

const config: NextConfig = {
  output: process.env.STATIC_EXPORT === '1' ? 'export' : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default config;
