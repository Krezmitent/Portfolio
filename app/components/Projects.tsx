"use client";

import { Reveal, MagneticWrap, TiltCard, HackerText } from "./AnimatedSection";
import { motion } from "framer-motion";
import { Calendar, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";

interface Project {
  title: string;
  date: string;
  stack: string[];
  bullets: string[];
  accentColor: string;
  number: string;
  repo: string;
}

const PROJECTS: Project[] = [
  {
    title: "EchoLoop",
    date: "March 2026",
    stack: ["Next.js", "Firebase"],
    bullets: [
      "Developed a full-stack web application designed for interactive journaling and mental wellness.",
      "Integrated emotion analysis features and ambient sound controls to enhance the user experience.",
      "Implemented secure backend infrastructure and real-time database management utilizing Firebase.",
    ],
    accentColor: "emerald",
    number: "01",
    repo: "https://github.com/arachknight66/EchoLoop.git",
  },
  {
    title: "Real-Time Vehicle Tracking & Analysis",
    date: "February 2026",
    stack: ["Python", "Computer Vision", "OCR"],
    bullets: [
      "Built a computer vision application capable of tracking moving cars from a live camera feed.",
      "Engineered optical character recognition (OCR) features to detect and read vehicle license plates.",
      "Developed an algorithm to calculate and display the real-time speed of the tracked vehicles.",
    ],
    accentColor: "cyan",
    number: "02",
    repo: "https://github.com/Krezmitent/ANPR.git",
  },
];

const ACCENT_MAP: Record<string, { dot: string; tag: string; line: string; num: string; btn: string; btnHover: string }> = {
  emerald: {
    dot: "bg-emerald-400",
    tag: "bg-emerald-400/[0.08] border-emerald-400/[0.15] text-emerald-300",
    line: "from-emerald-400/60 to-transparent",
    num: "text-emerald-400/20",
    btn: "border-emerald-400/40 text-emerald-300 bg-emerald-400/[0.06]",
    btnHover: "hover:bg-emerald-400 hover:text-black hover:border-emerald-400 hover:shadow-[0_0_24px_rgba(52,211,153,0.3)]",
  },
  cyan: {
    dot: "bg-cyan-400",
    tag: "bg-cyan-400/[0.08] border-cyan-400/[0.15] text-cyan-300",
    line: "from-cyan-400/60 to-transparent",
    num: "text-cyan-400/20",
    btn: "border-cyan-400/40 text-cyan-300 bg-cyan-400/[0.06]",
    btnHover: "hover:bg-cyan-400 hover:text-black hover:border-cyan-400 hover:shadow-[0_0_24px_rgba(34,211,238,0.3)]",
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 md:py-44">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12 mt-32">
        {/* Header */}
        <Reveal>
          <span className="text-[13px] font-medium tracking-[0.3em] uppercase text-[var(--accent)] mb-4 block">
            Projects
          </span>
          <h2 className="display-large leading-tight">
            <HackerText text="Featured" delay={0.1} />
            <span className="text-[var(--accent)]">
              <HackerText text="work." delay={0.4} />
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-[var(--text-secondary)] leading-relaxed">
            A selection of projects I&apos;ve designed and built from the ground up.
          </p>
        </Reveal>

        {/* Project Cards — editorial layout */}
        <div className="mt-20 space-y-10">
          {PROJECTS.map((project, i) => {
            const accent = ACCENT_MAP[project.accentColor];
            return (
              <Reveal key={project.title} delay={0.12 + i * 0.12}>
                <TiltCard>
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 200, damping: 25 }}
                    className="group relative glass glass-hover rounded-2xl overflow-hidden h-full"
                  >
                  {/* Accent top line */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${accent.line}`} />

                  <div className="p-8 md:p-12">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16">
                      {/* Left column — number + title */}
                      <div className="lg:w-2/5 flex-none">
                        {/* Giant number — editorial */}
                        <span className={`text-[5rem] md:text-[7rem] font-black leading-none ${accent.num} select-none`}>
                          {project.number}
                        </span>

                        <h3 className="mt-2 text-2xl md:text-3xl font-bold text-white group-hover:text-[var(--accent)] transition-colors duration-500">
                          {project.title}
                        </h3>

                        <div className="mt-3 flex items-center gap-2 text-[var(--text-muted)] text-sm">
                          <Calendar className="w-3.5 h-3.5" />
                          {project.date}
                        </div>

                        {/* Stack tags */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <motion.span
                              key={tech}
                              whileHover={{ scale: 1.08 }}
                              transition={{ type: "spring", stiffness: 400 }}
                              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${accent.tag}`}
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>

                        {/* Repo link — prominent CTA button */}
                        <MagneticWrap className="mt-7 inline-block">
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group/repo inline-flex items-center gap-3 px-6 py-3 rounded-full border text-sm font-bold uppercase tracking-wider transition-all duration-500 ${accent.btn} ${accent.btnHover}`}
                          >
                            <GithubIcon className="w-4 h-4" />
                            <span>View Repository</span>
                            <ArrowUpRight className="w-4 h-4 group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5 transition-transform duration-300" />
                          </a>
                        </MagneticWrap>
                      </div>

                      {/* Right column — description */}
                      <div className="lg:flex-1 mt-8 lg:mt-14">
                        <ul className="space-y-4">
                          {project.bullets.map((bullet, j) => (
                            <motion.li
                              key={j}
                              initial={{ opacity: 0, x: -12 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + j * 0.08, duration: 0.5 }}
                              viewport={{ once: true }}
                              className="flex items-start gap-4"
                            >
                              <span className={`mt-2 flex-none h-2 w-2 rounded-full ${accent.dot} group-hover:scale-150 transition-transform duration-300`} />
                              <span className="text-[var(--text-secondary)] leading-relaxed group-hover:text-[var(--text-primary)] transition-colors duration-500">
                                {bullet}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  </motion.article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
