import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  showArrow?: boolean;
};

const variants = {
  primary:
    "border-accent/70 bg-[linear-gradient(135deg,#7DD3FC_0%,#FF8A5B_52%,#FFD166_100%)] text-[#170B08] shadow-[0_18px_48px_rgba(255,138,91,0.24)] hover:shadow-[0_22px_62px_rgba(125,211,252,0.2)]",
  secondary:
    "border-white/[0.12] bg-white/[0.045] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-accent/35 hover:bg-white/[0.07]",
  ghost: "border-transparent text-slate-200 hover:bg-white/[0.06] hover:text-white"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  showArrow = true
}: ButtonLinkProps) {
  const buttonClassName = cn(
    "group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full border px-5 py-3 text-sm font-bold transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
    variants[variant],
    className
  );
  const isExternal = href.startsWith("mailto:") || href.startsWith("http");
  const content = (
    <>
      {variant === "primary" ? (
        <span
          className="absolute inset-y-0 -left-12 w-10 rotate-12 bg-white/40 blur-md transition duration-700 group-hover:left-[120%]"
          aria-hidden="true"
        />
      ) : null}
      <span className="relative z-10">{children}</span>
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          size={16}
          className="relative z-10 transition duration-300 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        className={buttonClassName}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClassName}>
      {content}
    </Link>
  );
}

