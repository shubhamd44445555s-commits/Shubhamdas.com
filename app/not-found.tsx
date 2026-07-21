import { SearchX } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="section-pad grid min-h-[72vh] place-items-center pt-32 sm:pt-36">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-[1.5rem] border border-white/10 bg-white/[0.05] text-cyan shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
          <SearchX size={32} aria-hidden="true" />
        </div>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
          404 navigation finding
        </p>
        <h1 className="mt-4 page-heading">
          This page did not pass the navigation test.
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-400">
          The route does not exist, but the audit can continue from a working
          page.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Return Home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Request an Audit
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
