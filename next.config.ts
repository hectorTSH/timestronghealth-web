import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

import { nonCanonicalHosts, siteConfig } from "./src/lib/site";

// Vercel sets these on the server and at build time. Copy them onto
// NEXT_PUBLIC_ names so the browser bundle can read the same values.
const publicSentryEnv: Record<string, string> = {};
if (process.env.VERCEL_ENV) {
  publicSentryEnv.NEXT_PUBLIC_VERCEL_ENV = process.env.VERCEL_ENV;
}
if (process.env.VERCEL_GIT_COMMIT_SHA) {
  publicSentryEnv.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA = process.env.VERCEL_GIT_COMMIT_SHA;
}

const nextConfig: NextConfig = {
  ...(Object.keys(publicSentryEnv).length > 0 ? { env: publicSentryEnv } : {}),
  async redirects() {
    return nonCanonicalHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${siteConfig.url}/:path*`,
      permanent: true,
    }));
  },
};

export default withSentryConfig(nextConfig, {
  // The bundler plugin's own telemetry is off. Events go only to the DSN host.
  telemetry: false,
  silent: true,

  // The public intake only accepts envelope and store writes. Do not upload
  // source maps, create releases, or call the Sentry API during the build.
  sourcemaps: {
    disable: true,
  },
  release: {
    create: false,
  },

  // `false` stops the SDK from writing a /sentry-tunnel route on Vercel.
  tunnelRoute: false,

  bundleSizeOptimizations: {
    excludeDebugStatements: true,
    excludeReplayIframe: true,
    excludeReplayShadowDom: true,
  },
  webpack: {
    automaticVercelMonitors: false,
    treeshake: {
      removeDebugLogging: true,
    },
  },
});
