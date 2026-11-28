import { siteConfig } from "@/lib/site";

/** Low-traffic site: keep every trace until volume says otherwise. */
export const SENTRY_TRACES_SAMPLE_RATE = 1;

/** Record a sample of ordinary sessions, and every session that hits an error. */
export const SENTRY_REPLAYS_SESSION_SAMPLE_RATE = 0.1;
export const SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE = 1;

/**
 * SDK defaults mask all text and block all media. Set them explicitly so a
 * later edit cannot turn privacy off by omission.
 */
export const sentryReplayPrivacy = {
  maskAllText: true,
  blockAllMedia: true,
} as const;

/**
 * Contact and Athens forms post names, emails, and messages, and the mail
 * providers receive that same text. Leave bodies out of Sentry events.
 */
export const sentryDataCollection = {
  httpBodies: [],
};

function present(value: string | undefined, name: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed || trimmed === name) return undefined;
  return trimmed;
}

/** First non-empty DSN. Callers choose which env vars are eligible. */
export function readSentryDsn(...values: Array<string | undefined>): string | undefined {
  for (const value of values) {
    const trimmed = value?.trim();
    if (trimmed) return trimmed;
  }
  return undefined;
}

/**
 * `VERCEL_ENV` and `VERCEL_GIT_COMMIT_SHA` exist on the server and at build
 * time. Next inlines the `NEXT_PUBLIC_` copies for the browser.
 */
export function sentryRuntimeFields(): { environment?: string; release?: string } {
  const environment = present(process.env.VERCEL_ENV, "VERCEL_ENV") ||
    present(process.env.NEXT_PUBLIC_VERCEL_ENV, "NEXT_PUBLIC_VERCEL_ENV");
  const release = present(process.env.VERCEL_GIT_COMMIT_SHA, "VERCEL_GIT_COMMIT_SHA") ||
    present(process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA, "NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA");

  return {
    ...(environment ? { environment } : {}),
    ...(release ? { release } : {}),
  };
}

function originMatcher(origin: string): RegExp {
  const escaped = origin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`^${escaped}(?:/|$)`, "i");
}

/**
 * Server and edge SDKs attach trace headers to every outgoing URL unless this
 * list says otherwise. Keep headers on this site and its own deployment hosts.
 */
export function serverTracePropagationTargets(): RegExp[] {
  const targets: RegExp[] = [
    /^\//,
    /^https?:\/\/localhost(?::\d+)?(?:\/|$)/i,
    /^https?:\/\/127\.0\.0\.1(?::\d+)?(?:\/|$)/i,
    originMatcher(new URL(siteConfig.url).origin),
  ];

  const hosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_BRANCH_URL,
  ];

  for (const host of hosts) {
    const trimmed = host?.trim();
    if (!trimmed) continue;
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      targets.push(originMatcher(new URL(withProtocol).origin));
    } catch {
      // Ignore a malformed deployment host instead of failing startup.
    }
  }

  return targets;
}

/**
 * In the browser, a leading-slash target is compared to the pathname only for
 * same-origin requests. The current origin covers absolute same-origin URLs.
 */
export function browserTracePropagationTargets(): RegExp[] {
  return [/^\//, originMatcher(window.location.origin)];
}
