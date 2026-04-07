"use client";

import { Reveal, TiltCard, HackerText } from "./AnimatedSection";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface SkillGroup {
  title: string;
  color: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    color: "emerald",
    items: ["Python", "Java", "JavaScript / TypeScript", "C", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    color: "cyan",
    items: ["Next.js", "React", "Node.js", "Firebase"],
  },
  {
    title: "Tools",
    color: "violet",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Concepts",
    color: "amber",
    items: ["Full-Stack Web Dev", "Computer Vision", "DSA", "AI & ML"],
  },
];

const COLOR_MAP: Record<string, { badge: string; tag: string }> = {
  emerald: {
    badge: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
    tag: "bg-emerald-400/[0.06] border-emerald-400/[0.12] text-emerald-300 hover:bg-emerald-400/[0.18] hover:border-emerald-400/30 hover:shadow-[0_4px_20px_rgba(52,211,153,0.12)]",
  },
  cyan: {
    badge: "bg-cyan-400/10 text-cyan-400 border-cyan-400/20",
    tag: "bg-cyan-400/[0.06] border-cyan-400/[0.12] text-cyan-300 hover:bg-cyan-400/[0.18] hover:border-cyan-400/30 hover:shadow-[0_4px_20px_rgba(34,211,238,0.12)]",
  },
  violet: {
    badge: "bg-violet-400/10 text-violet-400 border-violet-400/20",
    tag: "bg-violet-400/[0.06] border-violet-400/[0.12] text-violet-300 hover:bg-violet-400/[0.18] hover:border-violet-400/30 hover:shadow-[0_4px_20px_rgba(167,139,250,0.12)]",
  },
  amber: {
    badge: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    tag: "bg-amber-400/[0.06] border-amber-400/[0.12] text-amber-300 hover:bg-amber-400/[0.18] hover:border-amber-400/30 hover:shadow-[0_4px_20px_rgba(251,191,36,0.12)]",
  },
};

/* Horizontal scroll section — Lando-inspired */
function HorizontalSkillStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-10%"]);

  const allSkills = SKILL_GROUPS.flatMap((g) =>
    g.items.map((item) => ({ item, color: g.color }))
  );

  return (
    <div ref={containerRef} className="overflow-hidden py-12 -mx-6 md:-mx-12">
      <motion.div style={{ x }} className="flex gap-4 whitespace-nowrap">
        {[...allSkills, ...allSkills].map((s, i) => (
          <span
            key={`${s.item}-${i}`}
            className={`flex-none rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${COLOR_MAP[s.color].tag}`}
          >
            {s.item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 md:py-44">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12 mt-32">
        {/* Header — asymmetric  */}
        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-end">
          <Reveal>
            <div>
              <span className="text-[13px] font-medium tracking-[0.3em] uppercase text-[var(--accent)] mb-4 block">
                Skills
              </span>
              <h2 className="display-large leading-tight">
                <HackerText text="My tech" delay={0.1} />
                <span className="text-[var(--accent)]">
                  <HackerText text="stack." delay={0.4} />
                </span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed md:text-right">
              Technologies and concepts I work with to bring ideas to life —
              from low-level systems to cloud-native applications.
            </p>
          </Reveal>
        </div>

        {/* Horizontal scrolling skill strip */}
        <HorizontalSkillStrip />

        {/* Skills Grid — glass cards */}
        <div className="mt-8 grid sm:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, i) => {
            const colors = COLOR_MAP[group.color];
            return (
              <Reveal key={group.title} delay={0.1 + i * 0.1}>
                <TiltCard className="h-full">
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 250, damping: 25 }}
                    className="glass glass-hover rounded-2xl p-8 h-full"
                  >
                  <span
                    className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[11px] font-bold tracking-[0.15em] uppercase ${colors.badge}`}
                  >
                    {group.title}
                  </span>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -3, scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 400, damping: 18 }}
                        className={`rounded-full border px-4 py-2 text-sm font-medium cursor-default transition-all duration-300 ${colors.tag}`}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                  </motion.div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
