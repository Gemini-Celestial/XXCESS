# CESS Unilag Website

Front end for the Civil Engineering Students' Society, University of Lagos.
React 19 + Vite + TypeScript. Deployed from GitHub to Vercel.

## Run it

```bash
pnpm install
pnpm dev          # local dev server
pnpm typecheck    # TypeScript check
pnpm build        # production build into dist/
```

## Where things live

| Path | What's in it |
| --- | --- |
| `src/App.tsx` | Page switching (state-based, no URLs yet) |
| `src/pages/` | One file per page |
| `src/components/` | Header, footer, cards, forms, icons, hero pieces (`HeroBridge.tsx` is the bridge on the home page) |
| `src/data/site.ts` | Contact details, social links, nav menu |
| `src/data/events.ts` | Events and gallery items |
| `src/data/people.ts` | Executive team, in seniority order, with phone numbers |
| `api/posts.ts` | Reads the Substack feed and returns the posts (Vercel function) |
| `api/contact.ts` | Emails Contact Us messages via Resend (Vercel function) |
| `.env.example` | The environment variables the functions use |
| `src/data/photos.ts` | Photo sources (currently Unsplash placeholders) |
| `src/assets/` | Logos and images that ship with the site (WebP) |
| `src/index.css` | All styles and colour variables |

## Setup (do these once)

1. **Contact form email.** Create a free account at resend.com, make an API key, then in Vercel go to Project Settings → Environment Variables and add `RESEND_API_KEY`. Messages go to `nicesaunilag@gmail.com` by default (`CONTACT_TO_EMAIL` changes that). Until the key exists the form tells visitors to email directly instead of pretending it worked. Resend's test sender (`onboarding@resend.dev`) only delivers to the email the Resend account was created with, so either sign up with `nicesaunilag@gmail.com` or verify a domain in Resend and set `CONTACT_FROM_EMAIL` (for example `CESS Unilag <hello@yourdomain.org>`). Redeploy after adding variables.
2. **Feedback form.** Create the Google Form, click Send → Link, and paste the link into `feedbackFormUrl` in `src/data/site.ts`. It then appears on the About page.
3. **Local development.** Copy `.env.example` to `.env.local` to try the functions with `pnpm dev`.

## How the Stories page works

The site reads `https://cessunilag.substack.com/feed` through `api/posts.ts`, cleans the post HTML (no scripts, subscribe widgets or forms) and shows the 12 newest posts, readable on the site with a "Read on Substack" link. Results are cached for about 10 minutes, so a new Substack post appears on the site within roughly 10 minutes with no deploy. To use a different publication set `SUBSTACK_FEED_URL`. The footer and Stories subscribe boxes open Substack's subscribe page with the email filled in.

## Before launch

- **Search engines are blocked.** `index.html` has a `noindex` tag and `public/robots.txt` says `Disallow: /`. Remove both when the site goes public.
- **Photos** are Unsplash stock images (including the president's photo). Replace them in `src/data/photos.ts` and `src/assets/president.webp`.
- **Sponsorship deck:** the "Download Sponsorship Deck" button has no file behind it yet.
- **Phone numbers** of the executives are now public on the site and in this repository.
- **Contact details:** the address on the Contact page came from the original design, not the copy document.
- **NICE-SA name:** the About page says "Nigerian Institution of Civil Engineers Students' Affiliate", following the copy document. Confirm this is the wording you want.
- **Spam protection** is a hidden field and a same-site check only. Add rate limiting if the form gets abused.

## Adding images

Compress photos first (WebP, about 1200px wide for large images and 600px for thumbnails), put them in `src/assets/`, and import them in the component or data file:

```ts
import hero from "../assets/hero.webp";
```
