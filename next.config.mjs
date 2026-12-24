/** Static export: `npm run build` creates an `out` folder you can upload to any host (Hostinger included). */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};
export default nextConfig;
