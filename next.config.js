const isProd = process.env.NODE_ENV === 'production';
// GitHub Pages project-site pattern: served at
// https://<user>.github.io/nanumspace-website/ — everything needs this
// prefix in production, but local `next dev` stays at the plain root.
const basePath = isProd ? '/nanumspace-website' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

module.exports = nextConfig;
