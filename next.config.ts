import type {NextConfig} from "next";

// GitHub Pages serves the app under /fm-finance-app; locally it runs at the root.
const basePath = process.env.PAGES_BASE_PATH ?? '';

const nextConfig: NextConfig = {
    output: 'export',
    basePath,
    images: {unoptimized: true},
    env: {NEXT_PUBLIC_BASE_PATH: basePath},
};

export default nextConfig;
