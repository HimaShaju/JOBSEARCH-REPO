type NextConfig = {
  reactStrictMode?: boolean;
  output?: string;
  experimental?: {
    serverActions?: boolean;
  };
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  experimental: {
    serverActions: true
  }
};

export default nextConfig;
