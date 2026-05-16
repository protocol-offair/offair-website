import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = dirname(fileURLToPath(import.meta.url));
const possibleMonorepoRoot = resolve(appDir, "../..");
const hasWorkspaceRoot =
  existsSync(resolve(possibleMonorepoRoot, "packages")) &&
  existsSync(resolve(possibleMonorepoRoot, "package.json"));

const nextConfig = {
  output: "standalone",
  outputFileTracingRoot: hasWorkspaceRoot ? possibleMonorepoRoot : appDir,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    webVitalsAttribution: ["CLS", "LCP", "INP"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
