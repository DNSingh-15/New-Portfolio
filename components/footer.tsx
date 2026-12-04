import { BsGithub, BsLinkedin } from "react-icons/bs";
import { SiLeetcode } from "react-icons/si";
import { LuArrowUp } from "react-icons/lu";
import { navLinks, profile } from "@/lib/data";

export default function Footer() {
  const socials = [
    { href: profile.socials.linkedin, icon: BsLinkedin, label: "LinkedIn" },
    { href: profile.socials.github, icon: BsGithub, label: "GitHub" },
    { href: profile.socials.leetcode, icon: SiLeetcode, label: "LeetCode" },
  ];

  return (
    <footer className="relative mx-auto max-w-6xl px-5 pb-10">
      <div className="glass rounded-3xl p-8 sm:p-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">{profile.name}</p>
            <p className="mt-1 text-muted">
              {profile.role} at {profile.company}
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-fg">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-subtle">© {new Date().getFullYear()} {profile.name}</p>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-[var(--accent)] hover:text-accent"
              >
                <s.icon />
              </a>
            ))}
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-fg text-bg transition-transform hover:-translate-y-1"
            >
              <LuArrowUp />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
