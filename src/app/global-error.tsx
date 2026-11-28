"use client";

import * as Sentry from "@sentry/nextjs";
import Link from "next/link";
import { useEffect } from "react";

import { siteConfig } from "@/lib/site";

export default function GlobalError({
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
    <html lang="en">
      <head>
        <title>{`Something went wrong | ${siteConfig.name}`}</title>
        <style>{`
              :root { color-scheme: light; }
              body {
                margin: 0;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 2rem 1.25rem;
                background: #ffffff;
                color: #0a0a0a;
                font-family: "Source Sans 3", system-ui, sans-serif;
                font-size: 1.125rem;
                line-height: 1.7;
              }
              main { max-width: 40rem; }
              p.eyebrow {
                margin: 0 0 0.75rem;
                font-size: 0.875rem;
                font-weight: 700;
                letter-spacing: 0.14em;
                text-transform: uppercase;
                color: #c2410c;
              }
              h1 {
                margin: 0;
                font-family: Georgia, "Times New Roman", serif;
                font-size: clamp(2rem, 5vw, 3rem);
                line-height: 1.2;
              }
              p.lead { margin: 1.5rem 0 0; color: #3f3f3f; }
              a { color: inherit; font-weight: 700; }
              .actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
              button, a.home {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                min-height: 3rem;
                padding: 0.75rem 1.5rem;
                border-radius: 999px;
                font: inherit;
                font-weight: 700;
                text-decoration: none;
                cursor: pointer;
              }
              button {
                border: 0;
                background: #f7931a;
                color: #0a0a0a;
              }
              a.home {
                border: 1px solid #d4d4d4;
                background: transparent;
                color: #0a0a0a;
              }
              @media (prefers-color-scheme: dark) {
                :root { color-scheme: dark; }
                body { background: #000000; color: #ffffff; }
                p.lead { color: #d4d4d4; }
                a.home { border-color: #3f3f3f; color: #ffffff; }
              }
        `}</style>
      </head>
      <body>
        <main>
          <p className="eyebrow">{siteConfig.name}</p>
          <h1>Something went wrong</h1>
          <p className="lead">
            Please try again. If it keeps happening, call or text{" "}
            <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
          </p>
          <div className="actions">
            <button type="button" onClick={() => retry()}>
              Try again
            </button>
            <Link className="home" href="/">
              Back home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
