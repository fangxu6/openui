import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  experimental: {
    turbopackMinify: false,
  },
  // 开发期允许通过局域网 IP 访问 HMR/静态资源，否则页面会卡在启动骨架。
  allowedDevOrigins: ["172.18.42.156"],
};

export default nextConfig;
