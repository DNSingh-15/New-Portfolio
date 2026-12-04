import { LuBrainCircuit, LuCloud, LuGraduationCap, LuNetwork, LuRocket } from "react-icons/lu";
import { education, stats, strengths } from "@/lib/data";
import { Reveal, SectionHeading, TiltCard } from "./ui";

const icons = {
  design: LuNetwork,
  agents: LuBrainCircuit,
  cloud: LuCloud,
  ownership: LuRocket,
} as const;

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 md:py-28">
      <SectionHeading
        eyebrow="About"
        title={
          <>
            I build systems that <span className="text-gradient">scale and stay up</span>.
          </>
        }
        sub="I've spent five years across startups and enterprise, owning products end to end. These days my work centres on agentic AI and cloud architecture: making LLM systems reliable enough for real traffic."
      />

      {/* Impact numbers */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="glass h-full rounded-3xl p-6">
              <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* What I bring */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {strengths.map((f, i) => {
          const Icon = icons[f.key];
          return (
            <Reveal key={f.key} delay={i * 0.06}>
              <TiltCard className="p-6" intensity={8}>
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] text-lg text-accent">
                  <Icon />
                </span>
                <h3 className="font-display text-lg font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-4">
        <div className="glass flex items-center gap-4 rounded-3xl px-6 py-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[color-mix(in_oklab,var(--accent-2)_14%,transparent)] text-lg text-accent-2">
            <LuGraduationCap />
          </span>
          <p className="text-muted">
            <span className="font-semibold text-fg">{education.degree}</span>, {education.school}
            <span className="ml-2 font-mono text-xs text-subtle">{education.period}</span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
