"use client";

import { Reveal, Parallax, TiltCard, HackerText } from "./AnimatedSection";
import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";

const UNIVERSITY = {
  period: "2024 — 2028",
  title: "Bachelor of Technology in Computer Science",
  institution: "University School of Information, Communication and Technology (USICT), Delhi",
  tags: ["Data Structures", "Algorithms", "Web Development", "Computer Vision", "AI & ML"],
  color: "emerald",
  Icon: GraduationCap,
};

const SCHOOL = {
  period: "2010 — 2023",
  title: "Tagore International School",
  institution: "East of Kailash, New Delhi · CBSE PCM + Computer Science",
  tags: ["Blender", "Unreal Engine", "Python", "Team Leadership"],
  color: "violet",
  Icon: School,
};

const EDUCATION = [UNIVERSITY, SCHOOL];

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-44">
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        {/* ─── Section Header ─── */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left — giant heading */}
          <Reveal>
            <div>
              <span className="text-[13px] font-medium tracking-[0.3em] uppercase text-[var(--accent)] mb-4 block">
                About
              </span>
              <h2 className="display-large leading-tight">
                <HackerText text="Building the" delay={0.1} />
                <span className="text-[var(--accent)]">
                  <HackerText text="future, today." delay={0.4} />
                </span>
              </h2>
            </div>
          </Reveal>

          {/* Right — summary text */}
          <Reveal delay={0.2}>
            <div className="md:pt-14">
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                I&apos;m a passionate full-stack developer and computer science
                undergraduate who thrives on turning complex problems into
                elegant, user-centric digital solutions.
              </p>
              <p className="mt-5 text-lg text-[var(--text-secondary)] leading-relaxed">
                My toolkit spans modern JavaScript frameworks, backend
                infrastructure, computer vision, and AI/ML — enabling me to
                build applications that are both technically robust and
                delightful to use.
              </p>
              <p className="mt-5 text-[var(--text-muted)] leading-relaxed">
                I love collaborating across disciplines, writing clean code,
                and continuously learning emerging technologies. Whether it&apos;s
                a real-time web app or a vehicle-tracking vision system, I
                bring curiosity and craftsmanship to everything I build.
              </p>
            </div>
          </Reveal>
        </div>

        {/* ─── Education — unified column with timeline ─── */}
        <Reveal delay={0.3}>
          <div className="mt-24 md:mt-32">
            <span className="text-[13px] font-medium tracking-[0.3em] uppercase text-[var(--accent)] mb-10 block">
              Education
            </span>

            <div className="relative pl-10">
              {/* Timeline line */}
              <div className="timeline-line" />

              <div className="space-y-12">
                {EDUCATION.map((edu, i) => {
                  const isEmerald = edu.color === "emerald";
                  const dotColor = isEmerald ? "bg-emerald-400" : "bg-violet-400";
                  const ringColor = isEmerald ? "ring-emerald-400/20" : "ring-violet-400/20";
                  const tagStyle = isEmerald
                    ? "bg-emerald-400/[0.06] border-emerald-400/[0.12] text-emerald-300 hover:bg-emerald-400/[0.14]"
                    : "bg-violet-400/[0.06] border-violet-400/[0.12] text-violet-300 hover:bg-violet-400/[0.14]";

                  return (
                    <Reveal key={edu.title} delay={0.15 * i} direction="left">
                      <div className="relative group">
                        {/* Timeline dot */}
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: 0.2 + i * 0.15, type: "spring", stiffness: 400 }}
                          viewport={{ once: true }}
                          className={`absolute -left-10 top-1 w-5 h-5 rounded-full ${dotColor} ring-4 ${ringColor} flex items-center justify-center`}
                        >
                          <div className={`w-2 h-2 rounded-full bg-black`} />
                        </motion.div>

                        {/* Card */}
                        <TiltCard>
                          <div className="glass glass-hover rounded-2xl p-8 md:p-10">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                              <div>
                                <span className={`text-sm font-semibold ${isEmerald ? "text-emerald-400" : "text-violet-400"}`}>
                                  {edu.period}
                                </span>
                                <h3 className="mt-2 text-xl md:text-2xl font-bold text-white">
                                  {edu.title}
                                </h3>
                                <p className="mt-1.5 text-[var(--text-secondary)] text-sm">
                                  {edu.institution}
                                </p>
                              </div>
                              <div className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl ${isEmerald ? "bg-emerald-400/10 text-emerald-400" : "bg-violet-400/10 text-violet-400"}`}>
                                <edu.Icon className="w-6 h-6" />
                              </div>
                            </div>

                            <div className="mt-6 flex flex-wrap gap-2">
                              {edu.tags.map((tag) => (
                                <motion.span
                                  key={tag}
                                  whileHover={{ y: -2, scale: 1.05 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-default transition-all duration-300 ${tagStyle}`}
                                >
                                  {tag}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        </TiltCard>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
