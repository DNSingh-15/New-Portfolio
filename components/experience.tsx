"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { LuMapPin } from "react-icons/lu";
import { experience } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve <span className="text-gradient">shipped</span>.
          </>
        }
        sub="Five teams, one focus: getting complex systems to production and keeping them fast."
      />

      <div ref={ref} className="relative">
        {/* Timeline rail */}
        <div aria-hidden className="absolute left-[11px] top-2 bottom-2 w-px bg-line md:left-[calc(30%+11px)]" />
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent via-accent-soft to-accent-2 md:left-[calc(30%+11px)]"
        />

        <ol className="space-y-8">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className="relative grid gap-4 md:grid-cols-[30%_1fr]">
              {/* Meta column (desktop) */}
              <Reveal className="hidden pr-10 pt-6 text-right md:block">
                <p className="font-mono text-sm text-accent-ink">{job.period}</p>
                <p className="mt-1 flex items-center justify-end gap-1 text-sm text-subtle">
                  <LuMapPin className="text-xs" /> {job.location}
                </p>
              </Reveal>

              {/* Node */}
              <span
                aria-hidden
                className="absolute left-0 top-7 grid h-6 w-6 place-items-center rounded-full border border-line bg-bg md:left-[30%]"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${job.current ? "live-dot bg-accent-2" : "bg-accent"}`}
                />
              </span>

              <Reveal delay={i * 0.04} className="pl-10 md:pl-12">
                <article
                  className={`glass rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
                    job.current ? "ring-1 ring-[color-mix(in_oklab,var(--accent)_45%,transparent)]" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight">{job.role}</h3>
                      <p className="mt-0.5 font-medium text-accent-ink">{job.company}</p>
                    </div>
                    {job.current && (
                      <span className="chip !border-transparent bg-[color-mix(in_oklab,var(--accent-2)_16%,transparent)] !text-accent-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-2" /> Current
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-mono text-xs text-subtle md:hidden">
                    {job.period} · {job.location}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-muted">
                        <span aria-hidden className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-accent/70" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
