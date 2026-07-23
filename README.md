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

The contact form uses Netlify Forms with AJAX submission and a honeypot field. Netlify detects the static form definition in `public/__forms.html` during deployment and stores verified submissions in the site dashboard.

To receive email alerts, add a form submission notification for `contact@shubhamdas.com` under Netlify project notifications. Submissions remain available in the Netlify dashboard even without an email notification hook.

## Content Updates

Most editable business content lives in `data/site.ts`, including pricing, services, FAQs, case-study demonstrations, sample findings, profile image path, and social links.

Instagram, LinkedIn, and X links are hidden until real URLs are added. The current build uses the provided `public/shubham-das.jpg` portrait and an honest SD monogram.
