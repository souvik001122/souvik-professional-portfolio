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

The portfolio content is maintained in `src/data/portfolio.ts`. The contact form sends messages through Resend. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in the deployment environment; the sender address must be verified with Resend. Until those values are configured, the form reports that delivery is unavailable rather than claiming success. Supabase helpers are reserved for the later content management phase; the `/admin` route is a setup placeholder and excluded from search indexing.

## Useful commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```
