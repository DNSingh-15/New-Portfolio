"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { LuArrowRight, LuDownload, LuMapPin } from "react-icons/lu";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import {
  SiDocker,
  SiFastapi,
  SiLangchain,
  SiLeetcode,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiRedis,
  SiTypescript,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { companies, profile } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

const outerRing = [SiPython, FaAws, SiTypescript, SiDocker, SiLangchain, SiPostgresql];
const innerRing = [SiFastapi, SiNextdotjs, SiNodedotjs, SiRedis];

function Orbit({
  icons,
  size,
  duration,
  reverse,
}: {
  icons: typeof outerRing;
  size: string;
  duration: number;
  reverse?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--line)] ${
        reverse ? "orbit-rev" : "orbit"
      }`}
      style={{ width: size, height: size, ["--dur" as string]: `${duration}s` }}
    >
      {icons.map((Icon, i) => {
        const angle = (360 / icons.length) * i;
        return (
          // Full-size arm rotated to its slot; icon sits at the top edge of the ring.
          <div key={i} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
            <div
              className="absolute left-1/2 top-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
              style={{ rotate: `${-angle}deg` }}
            >
              <span className="orbit-icon glass grid h-10 w-10 place-items-center rounded-xl text-lg text-fg">
                <Icon />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RotatingWord() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % profile.rotating.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.rotating[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap pb-[0.08em]"
        >
          {profile.rotating[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const rotY = useTransform(sx, [-1, 1], [-10, 10]);
  const rotX = useTransform(sy, [-1, 1], [8, -8]);
  const photoX = useTransform(sx, [-1, 1], [-10, 10]);

  function onMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  }

  return (
    <section
      id="top"
      onPointerMove={onMove}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-12"
    >
      <div aria-hidden className="grid-floor" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
        {/* Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="chip glass mb-7 !py-1.5 !pr-4"
          >
            <span className="live-dot h-2 w-2 rounded-full bg-accent-2" />
            {profile.role} · <strong className="text-fg">{profile.company}</strong>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="font-display text-[clamp(2.4rem,5.6vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.035em]"
          >
            {profile.name}.
            <br />
            <span className="text-muted">I build</span> <RotatingWord />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href={profile.cv} download="Doodh-Nath-Singh-Resume.pdf" className="btn btn-primary">
              <LuDownload /> Download résumé
            </a>
            <a href="#contact" className="btn btn-ghost glass">
              Get in touch <LuArrowRight />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex items-center gap-5 text-sm text-subtle"
          >
            <span className="flex items-center gap-1.5">
              <LuMapPin /> {profile.location}
            </span>
            <span className="h-4 w-px bg-line" />
            {[
              { href: profile.socials.linkedin, icon: <BsLinkedin />, label: "LinkedIn" },
              { href: profile.socials.github, icon: <BsGithub />, label: "GitHub" },
              { href: profile.socials.leetcode, icon: <SiLeetcode />, label: "LeetCode" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-lg transition-colors hover:text-accent"
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Animated cut-out portrait with orbiting stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease }}
          className="relative mx-auto aspect-square w-full max-w-[480px]"
          style={{ perspective: 1200 }}
        >
          <motion.div
            className="relative h-full w-full"
            style={reduce ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
          >
            {/* Glow disc */}
            <div
              aria-hidden
              className="glow absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, color-mix(in oklab, var(--accent) 55%, transparent), color-mix(in oklab, var(--accent) 10%, transparent) 60%, transparent 72%)",
              }}
            />
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--glass-edge)] bg-gradient-to-b from-[color-mix(in_oklab,var(--accent)_28%,transparent)] to-[color-mix(in_oklab,var(--accent-2)_14%,transparent)]"
            />

            <Orbit icons={outerRing} size="96%" duration={48} />
            <Orbit icons={innerRing} size="76%" duration={36} reverse />

            {/* Cut-out photo, masked to sit inside the disc at the bottom and break out at the top */}
            <motion.div
              style={reduce ? undefined : { x: photoX, translateZ: 50 }}
              className="float absolute inset-x-[14%] bottom-[18%] top-[6%]"
            >
              <div
                className="relative h-full w-full"
                style={{
                  maskImage: "radial-gradient(circle at 50% 42%, black 58%, transparent 72%)",
                  WebkitMaskImage: "radial-gradient(circle at 50% 42%, black 58%, transparent 72%)",
                }}
              >
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  preload
                  sizes="(max-width: 1024px) 70vw, 340px"
                  className="object-contain object-bottom drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)]"
                />
              </div>
            </motion.div>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease }}
              style={{ transform: "translateZ(90px)", background: "var(--bg-elev)" }}
              className="glass absolute -bottom-[2%] left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl px-5 py-3"
            >
              <span className="font-display text-2xl font-semibold text-gradient">{profile.years}</span>
              <span className="text-sm leading-tight text-muted">
                years building
                <br />
                production systems
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Companies */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="relative mx-auto mt-16 w-full max-w-6xl px-5"
      >
        <div className="flex flex-col items-center gap-5 border-t border-line pt-8 sm:flex-row sm:justify-between">
          <p className="eyebrow !text-subtle">Experience at</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {companies.map((c) => (
              <li
                key={c}
                className="font-display text-lg font-semibold tracking-tight text-subtle transition-colors hover:text-fg"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
