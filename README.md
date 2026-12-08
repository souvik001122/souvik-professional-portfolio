# Souvik Das — Professional Portfolio

A responsive portfolio for Souvik Das, a Computer Science & Engineering student at NIT Delhi. Built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

- Replace `public/resume/souvik-das-resume.pdf` whenever you update the resume.
- Set `NEXT_PUBLIC_SITE_URL` to the deployed site URL for metadata and sitemap links.
- Keep project details and statuses aligned with the current resume and repositories.

The portfolio content is maintained in `src/data/portfolio.ts`. The contact form sends messages through Resend's server-side API route. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in the Vercel project settings. Keep the API key private and set the variables for Production (and Preview if you want to test there).

Without a domain, Resend's `onboarding@resend.dev` sender is for testing and only delivers to the email address registered to the Resend account. To receive portfolio inquiries at another address and send from a professional address, verify a domain in Resend and set `CONTACT_FROM_EMAIL` to an address on that verified domain. The form reports delivery as unavailable until the required variables are configured. The sender address is used with `reply_to` set to the visitor's email so replies go directly to them. Supabase helpers are reserved for a later content management phase; the `/admin` route is a setup placeholder and excluded from search indexing.

## Useful commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```
