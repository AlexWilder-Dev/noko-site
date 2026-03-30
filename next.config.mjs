/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/noko-site",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
