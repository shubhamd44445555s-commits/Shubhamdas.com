import Link from "next/link";
import { Instagram, Linkedin, Mail, Twitter } from "lucide-react";

import { Logo } from "@/components/Logo";
import { navItems, services, siteConfig } from "@/data/site";

const socialIcons = {
  instagram: Instagram,
  linkedin: Linkedin,
  x: Twitter
};

export function Footer() {
  const socialEntries = Object.entries(siteConfig.socials).filter(([, url]) => Boolean(url));

  return (
    <footer className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(16,15,18,0.72),#050506)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] lg:px-8 lg:py-16">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-7 text-slate-400">
            Structured UX audits, product testing, bug reports, and practical
            recommendations for early-stage AI and SaaS teams.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan/30 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
          >
            <Mail size={16} aria-hidden="true" />
            {siteConfig.email}
          </a>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold text-white">Navigation</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate-400">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="transition hover:text-white focus-ring" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="transition hover:text-white focus-ring" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold text-white">Services</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate-400">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="transition hover:text-white focus-ring" href={`/services#${service.slug}`}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold text-white">Trust</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate-400">
            <li>
              <Link className="transition hover:text-white focus-ring" href="/privacy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-white focus-ring" href="/terms">
                Terms of Service
              </Link>
            </li>
          </ul>
          {socialEntries.length ? (
            <div className="mt-5 flex items-center gap-3">
              {socialEntries.map(([key, url]) => {
                const Icon = socialIcons[key as keyof typeof socialIcons];
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${key}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan/30 hover:text-white focus-ring"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>(c) {new Date().getFullYear()} Shubham Das. All rights reserved.</span>
          <span>Manual product reviews. Honest scope. No fake portfolio claims.</span>
        </div>
      </div>
    </footer>
  );
}
