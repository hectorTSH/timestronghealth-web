# Time Strong Health — Public Website

Next.js (App Router) + TypeScript + Tailwind rebuild of [timestronghealth.com](https://www.timestronghealth.com).

Brand: black / white / `#F7931A`, real wordmark (light + dark), BBB Accredited Business seal, large type for older-adult readability. Light/dark mode follows system preference and a persisted user toggle.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Google fonts via `next/font`: **Caudex** (serif headlines) + **Source Sans 3** (body)
- Lightweight shadcn-style UI primitives (`Button`, `Card`, `Section`)

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, service area, audiences, programs, founder, disclaimer |
| `/about` | About + differentiators + disclaimer |
| `/resources` | Community resource directory |
| `/contact` | Contact details, call and email buttons, careers note, and disclaimer |
| `/tos-privacy` | Terms & Conditions and Privacy Policy (preserved from live archive) |

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Error monitoring

Errors, performance traces, and session replays go to the self-hosted Sentry project when the DSN is set. The SDK does nothing when it is missing, so local development and `npm run build` work without it. Do not commit a DSN or any Sentry key. This repo is public.

Set these in the Vercel project. Vercel already provides `VERCEL_ENV` (used as the Sentry environment) and `VERCEL_GIT_COMMIT_SHA` (used as the release). No `SENTRY_AUTH_TOKEN` is required, and the build does not upload source maps.

| Variable | Used by |
| --- | --- |
| `NEXT_PUBLIC_SENTRY_DSN` | Browser and edge |
| `SENTRY_DSN` | Server. Falls back to `NEXT_PUBLIC_SENTRY_DSN` when unset |

The DSN looks like `https://<public key>@hectors-mac-studio.tail834289.ts.net/4` (project 4). Point both variables at that project. Session replay keeps the SDK defaults: all text is masked and all media is blocked. Request and response bodies are not sent.

## Contact

The contact page offers Call and Email buttons. The phone number and `info@` address come from `src/lib/site.ts` (`tel:` and `mailto:` links). There is no contact form and no `/api/contact` endpoint.

## Content & assets

- Markdown source archive lives in `content/` (reference copy; pages use typed React content aligned to that archive).
- Logos: `public/logo-wordmark.png` (light), `public/logo-dark.png` (dark)
- Founder headshot: `public/images/founder-headshot.png`
- BBB seals: `public/bbb/`
- Resource logos: `public/images/resources/` (see credits there)


## Image credits

Calm, older-adult-appropriate stock photos live in `public/images/` (Pexels License). Full attribution is in [`public/images/CREDITS.md`](public/images/CREDITS.md). Stock images are illustrative only. The Meet the Founder portrait is Hector Mallar’s own headshot.

## Required disclaimer (Home / About / Contact)

> Time Strong Health provides wellness-based fitness and movement coaching focused on optimizing functional mobility and quality of life. Our services are not physical therapy, are not medically necessary treatments, and are not covered by Medicare or insurance.

## Vocabulary

- Prefer **client** (not patient)
- Prefer **fitness / wellness** (not therapy)

## Git remote (push from a machine with credentials)

```bash
git remote add origin https://github.com/hectorTSH/timestronghealth-web.git
git push -u origin main
```

This box has no GitHub credentials — do not expect `git push` to succeed here.
