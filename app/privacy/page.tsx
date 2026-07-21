import type { Metadata } from "next";

import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy details for ShubhamDas.com inquiry forms and audit communication.",
  alternates: {
    canonical: "/privacy"
  }
};

const sections = [
  {
    title: "Information collected",
    copy: "Inquiry forms collect the details you submit, such as name, email, company or product name, product URL, product stage, desired service, testing scope, deadline, and additional context."
  },
  {
    title: "Purpose of collection",
    copy: "The information is used to respond to your inquiry, confirm scope, arrange secure access, prepare delivery timing, and communicate about the requested audit."
  },
  {
    title: "Email communication",
    copy: "Form submissions are sent to the contact email configured for this website. Replies and scope discussions happen by email."
  },
  {
    title: "Limited analytics",
    copy: "The site may use limited privacy-conscious analytics in the future to understand basic site performance and page usage. No analytics setup is required for the contact form to work."
  },
  {
    title: "File handling",
    copy: "Audit files, screenshots, and reports should be shared through private links or folders when needed. Sensitive credentials should not be submitted in public forms."
  },
  {
    title: "Data retention",
    copy: "Inquiry and audit communication may be retained as needed to complete the work, answer follow-up questions, and keep a basic business record."
  }
];

export default function PrivacyPage() {
  return (
    <section className="section-pad pt-32 sm:pt-36">
      <div className="shell max-w-4xl">
        <Badge tone="neutral">Privacy Policy</Badge>
        <h1 className="mt-5 page-heading">
          Plain-language privacy details.
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          This page explains how inquiry information is handled. It is practical
          website policy text, not professional legal advice.
        </p>
        <div className="mt-10 grid gap-4">
          {sections.map((section) => (
            <article key={section.title} className="surface p-5 hover:-translate-y-0.5">
              <h2 className="relative z-10 font-display text-xl font-bold text-white">{section.title}</h2>
              <p className="relative z-10 mt-3 text-sm leading-7 text-slate-400">{section.copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm leading-7 text-slate-400">
          Questions about privacy can be sent to{" "}
          <a className="text-cyan transition hover:text-white focus-ring" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
