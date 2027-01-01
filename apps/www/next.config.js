/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["@clerk/nextjs", "next-themes"],
  },
};

export default nextConfig;
