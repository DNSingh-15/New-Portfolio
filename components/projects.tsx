import Image from "next/image";
import { LuArrowUpRight } from "react-icons/lu";
import { featured, projects } from "@/lib/data";
import { Reveal, SectionHeading, TiltCard } from "./ui";

export default function Projects() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 py-24 md:py-28">
      <SectionHeading
        eyebrow="Work"
        title={
          <>
            Things I&apos;ve <span className="text-gradient">built</span>.
          </>
        }
      />

      {/* Featured: own product */}
      <Reveal>
        <TiltCard intensity={4}>
          <div className="grid items-center gap-8 p-4 sm:p-6 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:p-8">
            <a
              href={featured.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line"
              aria-label={`Open ${featured.name}`}
            >
              <Image
                src={featured.image}
                alt={`${featured.name} homepage`}
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </a>

            <div className="px-2 pb-2 lg:px-0">
              <div className="mb-4 flex items-center gap-3">
                <span className="chip !border-transparent bg-[color-mix(in_oklab,var(--accent-2)_16%,transparent)] !text-accent-2">
                  My product
                </span>
                <span className="font-mono text-xs text-subtle">{featured.role}</span>
              </div>
              <h3 className="font-display text-3xl font-semibold tracking-tight">{featured.name}</h3>
              <p className="mt-2 text-lg text-fg/90">{featured.tagline}</p>
              <p className="mt-3 leading-relaxed text-muted">{featured.blurb}</p>

              <dl className="mt-6 grid grid-cols-3 gap-3">
                {featured.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-line px-4 py-3">
                    <dt className="text-xs text-subtle">{m.label}</dt>
                    <dd className="font-display text-2xl font-semibold">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {featured.tracks.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-7"
              >
                Visit techorbitind.in <LuArrowUpRight />
              </a>
            </div>
          </div>
        </TiltCard>
      </Reveal>

      {/* Client work */}
      <p className="eyebrow mb-6 mt-16 !text-subtle">Client platforms</p>
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="block h-full">
              <TiltCard intensity={6}>
                <div className="flex h-full flex-col">
                  <div className="relative m-3 mb-0 aspect-[16/10] overflow-hidden rounded-2xl">
                    <Image
                      src={p.image}
                      alt={`${p.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold tracking-tight">{p.title}</h3>
                      <LuArrowUpRight className="shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
