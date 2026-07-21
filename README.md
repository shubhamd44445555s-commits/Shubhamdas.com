# ShubhamDas.com Premium Site

Production-ready Next.js App Router site for Shubham Das, an independent UX auditor and product tester for AI and SaaS startups.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

## Verify

```bash
npm run lint
npm run typecheck
npm run build
npm audit --audit-level=moderate
```

## Contact Form

Create `.env.local` from `.env.example` and set:

```bash
RESEND_API_KEY=
CONTACT_EMAIL=contact@shubhamdas.com
CONTACT_FROM=ShubhamDas.com <notifications@shubhamdas.com>
NEXT_PUBLIC_SITE_URL=https://shubhamdas.com
```

Without `RESEND_API_KEY`, the contact API validates input but returns a safe configuration error instead of pretending to send email.

## Content Updates

Most editable business content lives in `data/site.ts`, including pricing, services, FAQs, case-study demonstrations, sample findings, profile image path, and social links.

Instagram, LinkedIn, and X links are hidden until real URLs are added. The current build uses the provided `public/shubham-das.jpg` portrait and an honest SD monogram.
