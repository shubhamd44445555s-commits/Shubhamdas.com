import { AlertTriangle, CheckCircle2, Gauge, Sparkles } from "lucide-react";
import Image from "next/image";

import { auditStages, siteConfig } from "@/data/site";

export function AuditPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[820px]">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(15,14,18,0.84)_46%,rgba(125,211,252,0.08))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_28px_90px_rgba(0,0,0,0.36)] backdrop-blur-2xl sm:p-5 lg:p-5">
        <div className="hero-ambient absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/12 blur-3xl" aria-hidden="true" />
        <div className="hero-ambient absolute bottom-4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-mint/12 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 min-h-[340px] sm:min-h-[390px] lg:min-h-[500px] 2xl:min-h-[530px]">
          <div className="portrait-orbit" aria-hidden="true" />
          <div className="portrait-orbit" aria-hidden="true" />
          <div className="absolute left-1/2 top-8 h-4 w-4 -translate-x-1/2 rounded-full bg-amber shadow-[0_0_22px_rgba(255,176,46,0.75)]" />
          <div className="absolute bottom-10 left-1/2 h-[76%] w-[70%] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative z-10 mx-auto flex h-[340px] max-w-[300px] items-end justify-center sm:h-[390px] sm:max-w-[340px] lg:h-[490px] lg:w-[380px] lg:max-w-none 2xl:h-[520px] 2xl:w-[410px]">
            <div className="portrait-glow absolute bottom-4 h-[70%] w-[86%] rounded-t-full rounded-b-[2.2rem] opacity-80 blur-[1px]" />
            <div className="portrait-subject-wrap relative h-[94%] w-full">
              <Image
                src={siteConfig.profileImage}
                alt="Portrait of Shubham Das"
                fill
                className="portrait-photo object-cover object-[50%_50%] drop-shadow-[0_28px_42px_rgba(0,0,0,0.48)]"
                sizes="(min-width: 1536px) 410px, (min-width: 1024px) 380px, 85vw"
                priority
              />
            </div>
          </div>

          <div className="absolute bottom-5 left-1/2 z-20 flex w-[min(88%,340px)] -translate-x-1/2 items-center gap-3 rounded-full border border-accent/20 bg-black/55 p-3 shadow-card backdrop-blur-xl">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-accent/20 bg-white">
              <Image
                src={siteConfig.profileImage}
                alt="Portrait of Shubham Das"
                fill
                className="object-cover object-[50%_18%]"
                sizes="48px"
                priority
              />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">Reviewed by Shubham</p>
              <p className="mt-0.5 text-xs leading-5 text-slate-400">
                Manual UX audit and product testing
              </p>
            </div>
          </div>
        </div>

        <section className="relative z-20 mt-24 border-t border-white/10 pt-12 sm:mt-28 sm:pt-14 lg:mt-32 lg:pt-14" aria-label="Audit preview details">
          <div className="grid gap-4 lg:grid-cols-[minmax(230px,0.76fr)_minmax(0,1.24fr)] lg:items-stretch">
          <article className="mini-float rounded-[1.25rem] border border-white/10 bg-[#101014]/84 p-3 shadow-card backdrop-blur-xl sm:p-5 lg:p-4 2xl:p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Live audit preview
                </p>
                <h2 className="mt-2 font-display text-lg font-bold leading-tight text-white sm:text-xl">
                  Activation journey review
                </h2>
              </div>
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent/10">
                <Gauge className="text-accent" size={20} aria-hidden="true" />
              </div>
            </div>

            <div className="mt-3 sm:mt-5">
              <p className="text-sm text-slate-400">Overall UX score</p>
              <div className="mt-2 flex items-end gap-2">
                <span className="font-display text-4xl font-black text-white sm:text-5xl">7.8</span>
                <span className="pb-2 text-sm text-slate-500">/ 10</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-accent-gradient shadow-[0_0_18px_rgba(255,138,91,0.42)]" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px] sm:text-[11px]">
                <span className="rounded-full border border-rose/30 bg-rose/10 py-1.5 text-rose-50">
                  2 high
                </span>
                <span className="rounded-full border border-amber/30 bg-amber/10 py-1.5 text-amber-50">
                  6 med
                </span>
                <span className="rounded-full border border-accent/30 bg-accent/10 py-1.5 text-accent">
                  9 low
                </span>
              </div>
            </div>
          </article>

          <article className="mini-float-delay rounded-[1.25rem] border border-white/10 bg-[#101014]/84 p-3 shadow-card backdrop-blur-xl sm:p-5 lg:p-4 2xl:p-5">
            <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-300 sm:text-sm">Highlighted finding</p>
                  <span className="rounded-full border border-rose/30 bg-rose/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-50">
                    High
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold leading-snug text-white sm:text-lg lg:text-base">
                  Primary action is hard to distinguish
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6 lg:text-xs lg:leading-5">
                  Secondary controls compete with the action that completes the first
                  workflow.
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-rose shadow-[0_0_14px_rgba(255,77,95,0.75)]" />
                  Mobile viewport: 390px
                </div>
              </div>

              <div className="flex items-start gap-3 lg:border-l lg:border-white/10 lg:pl-4">
                <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-mint/30 bg-mint/10">
                  <CheckCircle2 className="text-mint" size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">Recommendation</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6 lg:text-xs lg:leading-5">
                    Increase contrast, reduce competing actions, and preserve the
                    button after validation passes.
                  </p>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:col-span-2">
                {auditStages.map((stage, index) => (
                  <div
                    key={stage}
                    className="grid min-h-[54px] grid-cols-[auto_1fr_auto] items-center gap-2 rounded-[0.9rem] border border-white/10 bg-white/[0.04] px-2.5 py-2 backdrop-blur-xl transition hover:border-accent/30 hover:bg-accent/10"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/10 font-mono text-[11px] text-accent sm:text-xs lg:h-7 lg:w-7 lg:text-[11px]">
                      {index + 1}
                    </span>
                    <span className="min-w-0 text-[11px] leading-4 text-slate-300 [overflow-wrap:anywhere] sm:text-xs lg:text-[11px] 2xl:text-[10px]">
                      {stage}
                    </span>
                    {index < 3 ? (
                      <Sparkles className="shrink-0 text-accent" size={13} aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="shrink-0 text-amber" size={13} aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </article>
          </div>
        </section>
      </div>
    </div>
  );
}


