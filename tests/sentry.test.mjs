import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function sourceFiles(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      sourceFiles(fullPath, found);
      continue;
    }
    if (/\.(ts|tsx|js|mjs|md)$/.test(entry.name)) found.push(fullPath);
  }
  return found;
}

test("Sentry stays off without a committed DSN and does not call sentry.io", () => {
  const readme = read("README.md");
  const nextConfig = read("next.config.ts");
  const options = read("src/lib/sentry-options.ts");
  const client = read("src/instrumentation-client.ts");
  const server = read("src/sentry.server.config.ts");
  const edge = read("src/sentry.edge.config.ts");
  const instrumentation = read("src/instrumentation.ts");
  const globalError = read("src/app/global-error.tsx");
  const pageError = read("src/app/error.tsx");

  assert.match(readme, /NEXT_PUBLIC_SENTRY_DSN/);
  assert.match(readme, /SENTRY_DSN/);
  assert.match(readme, /VERCEL_ENV/);
  assert.match(readme, /VERCEL_GIT_COMMIT_SHA/);

  assert.match(nextConfig, /telemetry:\s*false/);
  assert.match(nextConfig, /disable:\s*true/);
  assert.match(nextConfig, /create:\s*false/);
  assert.match(nextConfig, /tunnelRoute:\s*false/);
  assert.doesNotMatch(nextConfig, /https?:\/\/[^/\s]*sentry\.io/);
  assert.doesNotMatch(nextConfig, /sentryUrl/);
  assert.doesNotMatch(nextConfig, /tunnel:\s*true/);
  assert.doesNotMatch(nextConfig, /SENTRY_AUTH_TOKEN/);
  assert.doesNotMatch(nextConfig, /authToken/);

  assert.match(options, /SENTRY_TRACES_SAMPLE_RATE\s*=\s*1\b/);
  assert.match(options, /SENTRY_REPLAYS_SESSION_SAMPLE_RATE\s*=\s*0\.1\b/);
  assert.match(options, /SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE\s*=\s*1\b/);
  assert.match(options, /maskAllText:\s*true/);
  assert.match(options, /blockAllMedia:\s*true/);
  assert.doesNotMatch(options, /maskAllText:\s*false/);
  assert.doesNotMatch(options, /blockAllMedia:\s*false/);
  assert.match(options, /VERCEL_ENV/);
  assert.match(options, /VERCEL_GIT_COMMIT_SHA/);
  assert.match(options, /httpBodies:\s*\[\]/);

  assert.match(client, /process\.env\.NEXT_PUBLIC_SENTRY_DSN/);
  assert.doesNotMatch(client, /process\.env\.SENTRY_DSN\b/);
  assert.match(client, /import\("@sentry\/replay"\)/);
  assert.match(client, /onRouterTransitionStart/);
  assert.doesNotMatch(client, /lazyLoadIntegration/);
  assert.doesNotMatch(client, /tunnel/);

  assert.match(server, /SENTRY_DSN,\s*process\.env\.NEXT_PUBLIC_SENTRY_DSN/);
  assert.match(edge, /process\.env\.NEXT_PUBLIC_SENTRY_DSN/);
  assert.doesNotMatch(edge, /process\.env\.SENTRY_DSN\b/);

  assert.match(instrumentation, /sentry\.server\.config/);
  assert.match(instrumentation, /sentry\.edge\.config/);
  assert.match(instrumentation, /onRequestError/);
  assert.match(instrumentation, /captureRequestError/);

  assert.match(globalError, /captureException/);
  assert.match(pageError, /captureException/);

  for (const file of sourceFiles(path.join(root, "src"))) {
    const source = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(
      source,
      /https:\/\/[A-Za-z0-9]{8,}@/,
      `${path.relative(root, file)} must not contain a DSN`,
    );
    assert.doesNotMatch(source, /ingest\.sentry\.io/, path.relative(root, file));
  }
});
