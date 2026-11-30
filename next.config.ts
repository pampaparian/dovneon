import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    // The site is behind the access gate, and the optimiser cannot fetch gated images.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 960, 1280, 1600, 1920, 2560, 3200],
  },
};

export default config;
