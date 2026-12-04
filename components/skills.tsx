import { skillGroups } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 md:py-28">
      <SectionHeading
        eyebrow="Skills"
        title={
          <>
            Technical <span className="text-gradient">toolkit</span>.
          </>
        }
      />

      <Reveal>
        <div className="glass overflow-hidden rounded-3xl">
          <dl className="divide-y divide-[var(--line)]">
            {skillGroups.map((g) => (
              <div
                key={g.title}
                className="grid gap-3 px-6 py-5 transition-colors hover:bg-[var(--glass-strong)] sm:grid-cols-[200px_1fr] sm:items-center sm:px-8"
              >
                <dt className="font-display font-semibold">{g.title}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
