# Vamsi Minnakanti portfolio

The portfolio uses Next.js App Router. Edit the page in `app/page.js`, styles in `app/globals.css`, and the contact form in `app/contact-form.js`. The Next.js build exports static assets to `out/`. The Cloudflare Worker serves the static site and routes `POST /api/contact` to `src/api/contact.js`. The API sends email through Resend.

## Run locally

Use Node.js 22 or newer.

```bash
npm ci
npm run build
npm run preview
```

Open the URL printed by Wrangler to use the portfolio and its API together. For frontend-only development with hot reload, use `npm run dev`. For email delivery locally, create a gitignored `.dev.vars` with the three settings below.

## Publish to the existing Worker

1. Push this folder to your GitHub repository. In your Cloudflare account, confirm the existing Worker is named `vamsi-minnakanti` and lists `vamsiminnakanti.com` under Domains.
2. In Resend, verify a sending domain and create a sending API key. In the existing Worker's **Settings → Variables and Secrets**, set `RESEND_API_KEY` as a secret, `CONTACT_FROM_EMAIL` to an address on your verified sending domain, and `CONTACT_TO_EMAIL` to the inbox that should receive inquiries. These values stay in Cloudflare.
3. Run `npx wrangler login` and `npm run deploy` from this directory, selecting the account that owns the existing Worker if prompted. This deploys to production. The config targets the existing Worker by name and leaves domain configuration to the dashboard.
4. Open the live site and send yourself a test message. Verify delivery and that Reply addresses the visitor. For automatic deployments, connect the GitHub repository in the Worker's build settings and set the deploy command to `npm run deploy`.

## Reuse the portfolio

Run `npm run check` to build and validate the Worker bundle without publishing. GitHub Actions runs the same command on pull requests and pushes to main. Production delivery uses Cloudflare Workers Builds after the GitHub repository is connected to the existing Worker.

Configure optional public links with `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_RESUME_URL`, and `NEXT_PUBLIC_LINKEDIN_URL` in the build environment. These values are publicly visible in the exported site. Add verified writing entries in `app/portfolio-links.js`. For a separate portfolio, also update the metadata in `app/layout.js` and the Worker name in `wrangler.jsonc`.
