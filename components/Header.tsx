"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 transition duration-300 sm:px-4">
      <div
        className={cn(
          "mx-auto flex h-[66px] max-w-7xl items-center justify-between rounded-full border px-3 pl-3 pr-2 backdrop-blur-2xl transition duration-300 sm:px-4 sm:pr-3 lg:px-4",
          scrolled || open
            ? "border-white/[0.12] bg-[#111015]/85 shadow-[0_18px_70px_rgba(0,0,0,0.42)]"
            : "border-white/[0.08] bg-black/20 shadow-[0_16px_54px_rgba(0,0,0,0.24)]"
        )}
      >
        <div className="shrink-0">
          <Logo />
        </div>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.055] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-bold text-slate-300 transition duration-300 hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
                pathname === item.href
                  ? "bg-accent text-[#170B08] shadow-[0_8px_24px_rgba(255,138,91,0.24)] hover:bg-accent hover:text-[#170B08]"
                  : ""
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href="/contact" variant="ghost" showArrow={false}>
            Contact
          </ButtonLink>
          <ButtonLink href="/contact" showArrow={false}>
            Request an Audit
          </ButtonLink>
        </div>
        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="inline-grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white transition hover:border-accent/45 hover:bg-white/[0.09] focus-ring lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      {open ? (
        <div className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.45rem] border border-white/10 bg-ink/95 px-4 pb-5 pt-3 shadow-[0_24px_80px_rgba(0,0,0,0.48)] backdrop-blur-2xl lg:hidden">
          <nav aria-label="Mobile primary" className="mx-auto grid max-w-7xl gap-2">
            {[...navItems, { label: "Contact", href: "/contact" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base font-semibold text-slate-100 transition hover:border-accent/25 hover:bg-white/[0.07] focus-ring",
                  pathname === item.href ? "border-accent/40 bg-accent/10 text-white" : ""
                )}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/contact" className="mt-2 w-full" showArrow={false}>
              Request an Audit
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

