import type { Metadata } from "next";

import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Plain-language service terms for Shubham Das UX audits and product testing.",
  alternates: {
    canonical: "/terms"
  }
};

const terms = [
  {
    title: "Scope is confirmed before payment",
    copy: "Audit scope, deliverables, testing environment, delivery date, final price, and access requirements are confirmed by email before payment is requested."
  },
  {
    title: "Testing happens on agreed flows",
    copy: "Testing is conducted on the environments, accounts, user roles, and journeys agreed in the scope. Broader testing may require a custom quote."
  },
  {
    title: "No guarantee of every issue",
    copy: "Manual product testing can uncover important usability, UI, and functional problems, but it cannot guarantee that every possible defect will be discovered."
  },
  {
    title: "Not a security penetration test",
    copy: "The service is not a substitute for security testing, compliance review, penetration testing, load testing, or legal review."
  },
  {
    title: "Authorized access only",
    copy: "The client is responsible for providing authorized product access through temporary accounts, test environments, or scoped invitations."
  },
  {
    title: "Confidential reports",
    copy: "Reports and audit materials are treated as confidential unless permission is provided to share them publicly."
  },
  {
    title: "Payment and delivery terms",
    copy: "Payment is handled through PayPal after scope confirmation. Delivery terms, cancellation terms, and retest availability are confirmed before work begins."
  }
];

export default function TermsPage() {
  return (
    <section className="section-pad pt-32 sm:pt-36">
      <div className="shell max-w-4xl">
        <Badge tone="neutral">Terms of Service</Badge>
        <h1 className="mt-5 page-heading">
          Service terms in clear language.
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          These terms summarize how audit work is scoped, paid, delivered, and
          protected. They are not professional legal advice.
        </p>
        <div className="mt-10 grid gap-4">
          {terms.map((term) => (
            <article key={term.title} className="surface p-5 hover:-translate-y-0.5">
              <h2 className="relative z-10 font-display text-xl font-bold text-white">{term.title}</h2>
              <p className="relative z-10 mt-3 text-sm leading-7 text-slate-400">{term.copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm leading-7 text-slate-400">
          Questions about scope or terms can be sent to{" "}
          <a className="text-cyan transition hover:text-white focus-ring" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
