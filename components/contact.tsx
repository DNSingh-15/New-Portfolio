"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { send } from "@emailjs/browser";
import { LuCircleAlert, LuCircleCheck, LuLoaderCircle, LuMail, LuPhone, LuSend } from "react-icons/lu";
import { BsLinkedin, BsWhatsapp } from "react-icons/bs";
import { profile } from "@/lib/data";
import { Reveal, SectionHeading } from "./ui";

const LIMITS = { name: 80, email: 254, message: 2000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

// Strip control characters (keeps \n and \t) so nothing odd lands in the email template.
const clean = (v: string, max: number) =>
  v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);

const channels = [
  { icon: LuMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: LuPhone, label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phone}` },
  { icon: BsWhatsapp, label: "WhatsApp", value: "Message me", href: profile.socials.whatsapp, external: true },
  { icon: BsLinkedin, label: "LinkedIn", value: "in/dnsingh123", href: profile.socials.linkedin, external: true },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real users never see or fill this field.
    if (String(data.get("company") ?? "") !== "") {
      setStatus({ kind: "ok", msg: "Thanks! Your message is on its way." });
      form.reset();
      return;
    }

    const name = clean(String(data.get("name") ?? ""), LIMITS.name);
    const email = clean(String(data.get("email") ?? ""), LIMITS.email);
    const message = clean(String(data.get("message") ?? ""), LIMITS.message);

    if (name.length < 2) return setStatus({ kind: "error", msg: "Please enter your name." });
    if (!EMAIL_RE.test(email)) return setStatus({ kind: "error", msg: "Please enter a valid email address." });
    if (message.length < 10) return setStatus({ kind: "error", msg: "Message should be at least 10 characters." });
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      return setStatus({ kind: "error", msg: `Form isn't configured yet — please email ${profile.email} directly.` });
    }

    setStatus({ kind: "sending" });
    try {
      await send(
        SERVICE_ID,
        TEMPLATE_ID,
        { name, email, message, from_name: name, reply_to: email },
        {
          publicKey: PUBLIC_KEY,
          blockHeadless: true,
          limitRate: { id: "portfolio-contact", throttle: 30_000 },
        },
      );
      setStatus({ kind: "ok", msg: "Thanks! I'll get back to you within a day or two." });
      form.reset();
    } catch {
      setStatus({
        kind: "error",
        msg: `Couldn't send right now. Please wait a moment or email ${profile.email}.`,
      });
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <span className="text-gradient">talk</span>.
          </>
        }
        sub="Open to senior and staff engineering roles in AI, cloud and distributed systems. I usually reply within a day."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass group flex items-center gap-4 rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] text-lg text-accent transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <c.icon />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-subtle">{c.label}</span>
                  <span className="block truncate font-medium">{c.value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass relative rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-muted">Name</span>
                <input
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={LIMITS.name}
                  className="field"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-muted">Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={LIMITS.email}
                  className="field"
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium text-muted">Message</span>
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={LIMITS.message}
                rows={6}
                className="field resize-none"
                placeholder="Tell me about the project, role or idea…"
              />
            </label>

            {/* Honeypot — hidden from people and assistive tech */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="min-h-6 text-sm" role="status" aria-live="polite">
                <AnimatePresence mode="wait">
                  {(status.kind === "ok" || status.kind === "error") && (
                    <motion.p
                      key={status.msg}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`flex items-center gap-2 ${status.kind === "ok" ? "text-accent" : "text-accent-2"}`}
                    >
                      {status.kind === "ok" ? <LuCircleCheck /> : <LuCircleAlert />}
                      {status.msg}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="btn btn-primary disabled:cursor-wait disabled:opacity-70"
              >
                {status.kind === "sending" ? (
                  <>
                    <LuLoaderCircle className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <LuSend />
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
