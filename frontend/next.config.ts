import path from 'node:path';

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image.
  output: 'standalone',
  // Trace files from this folder only (a parent folder may hold another lockfile).
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
