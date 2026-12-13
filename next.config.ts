import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const config: NextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: process.platform !== "win32",
  },
  images: { unoptimized: true },
  productionBrowserSourceMaps: false,
};

export default withNextIntl(config);
