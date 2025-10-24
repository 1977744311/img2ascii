import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 客户端处理图片，无需优化
  images: {
    unoptimized: true,
  },
  // 可选：静态导出
  // output: 'export',
};

export default nextConfig;
