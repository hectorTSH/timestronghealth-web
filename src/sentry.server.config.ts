import * as Sentry from "@sentry/nextjs";

import {
  readSentryDsn,
  sentryDataCollection,
  sentryRuntimeFields,
  serverTracePropagationTargets,
  SENTRY_TRACES_SAMPLE_RATE,
} from "@/lib/sentry-options";

const dsn = readSentryDsn(process.env.SENTRY_DSN, process.env.NEXT_PUBLIC_SENTRY_DSN);

if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: SENTRY_TRACES_SAMPLE_RATE,
    tracePropagationTargets: serverTracePropagationTargets(),
    dataCollection: sentryDataCollection,
    ...sentryRuntimeFields(),
  });
}
