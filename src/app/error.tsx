"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-dark">
          {siteConfig.name}
        </p>
        <h1 className="text-4xl sm:text-5xl">Something went wrong</h1>
        <p className="mt-6 text-xl text-muted">
          Please try again. If it keeps happening, call or text{" "}
          <a
            href={siteConfig.phoneHref}
            className="font-semibold text-foreground underline-offset-4 hover:underline"
          >
            {siteConfig.phone}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="button" onClick={() => retry()}>
            Try again
          </Button>
          <Button href="/" variant="ghost">
            Back home
          </Button>
        </div>
      </div>
    </section>
  );
}
