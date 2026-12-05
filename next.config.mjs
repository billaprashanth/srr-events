/** @type {import('next').NextConfig} */
const old = ["mandapam", "reception", "birthday", "gates", "mangalashnanam", "smallkids"];
const map = { gates: "entry", mangalashnanam: "haldi", smallkids: "cradle" };
const nextConfig = {
  images: {
    // photos are served through the optimiser in plain <img srcSet> (see opt() in lib/data.ts)
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [256, 384],
    qualities: [60, 72, 75, 80],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    // keep links from the previous website working
    return old.map((o) => ({ source: `/${o}`, destination: `/gallery?c=${map[o] || o}`, permanent: true }));
  },
  async headers() {
    return [{ source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
};
export default nextConfig;
