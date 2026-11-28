import { addIntegration, captureRouterTransitionStart, init } from "@sentry/nextjs";

import {
  browserTracePropagationTargets,
  readSentryDsn,
  sentryDataCollection,
  sentryReplayPrivacy,
  sentryRuntimeFields,
  SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE,
  SENTRY_REPLAYS_SESSION_SAMPLE_RATE,
  SENTRY_TRACES_SAMPLE_RATE,
} from "@/lib/sentry-options";

const dsn = readSentryDsn(process.env.NEXT_PUBLIC_SENTRY_DSN);

if (dsn && typeof window !== "undefined") {
  init({
    dsn,
    tracesSampleRate: SENTRY_TRACES_SAMPLE_RATE,
    tracePropagationTargets: browserTracePropagationTargets(),
    replaysSessionSampleRate: SENTRY_REPLAYS_SESSION_SAMPLE_RATE,
    replaysOnErrorSampleRate: SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE,
    dataCollection: sentryDataCollection,
    ...sentryRuntimeFields(),
  });

  // Code-split replay out of the initial bundle. Load it from the installed
  // package rather than browser.sentry-cdn.com, which is sentry.io.
  void import("@sentry/replay")
    .then(({ replayIntegration }) => {
      addIntegration(replayIntegration(sentryReplayPrivacy));
    })
    .catch(() => {
      // Replay is optional. A failed chunk load must not break the page.
    });
}

export const onRouterTransitionStart = captureRouterTransitionStart;
