"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { MagneticWrap, SplitText } from "./AnimatedSection";

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/Krezmitent", Icon: GithubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samarth-saini-322520268/", Icon: LinkedinIcon },
];

/* Infinite marquee text — Lando's hero style */
function MarqueeStrip() {
  const items = Array(6).fill("DEVELOPER • DESIGNER • CREATOR • INNOVATOR");
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-white/[0.04] py-4 z-10">
      <div className="animate-marquee whitespace-nowrap flex">
        {items.map((t, i) => (
          <span
            key={i}
            className="text-[13px] font-medium tracking-[0.3em] uppercase text-[var(--text-muted)] mx-8 flex-shrink-0"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  /* Parallax transforms */
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const taglineY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Giant background text — architectural feel */}
      <motion.div
        style={{ y: nameY, opacity: opacityFade }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="text-[20vw] font-black text-white/[0.02] tracking-tighter uppercase leading-none">
          SS
        </span>
      </motion.div>

      {/* Ambient orbs are now handled by the global ReactiveBackground */}

      {/* Content */}
      <motion.div
        style={{ opacity: opacityFade }}
        className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12 w-full"
      >
        {/* Status line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
            <span className="relative rounded-full h-2 w-2 bg-[var(--accent)]" />
          </span>
          <span className="text-[13px] font-medium tracking-[0.2em] uppercase text-[var(--accent)]">
            Available for opportunities
          </span>
        </motion.div>

        {/* Giant name — Lando-style oversized */}
        <motion.div style={{ y: nameY }}>
          <SplitText
            text="SAMARTH SAINI"
            className="display-giant"
            delay={0.4}
          />
        </motion.div>

        {/* Tagline */}
        <motion.div style={{ y: taglineY }}>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 md:mt-8 text-lg md:text-xl text-[var(--text-secondary)] max-w-xl leading-relaxed"
          >
            Full-Stack Developer &amp; Computer Science Student — crafting
            modern web experiences and intelligent systems.
          </motion.p>
        </motion.div>

        {/* CTAs + Socials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <MagneticWrap>
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[var(--accent)] text-black text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors duration-500"
            >
              View Projects
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
            </a>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href="mailto:samarthsaini0311@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 text-sm font-bold uppercase tracking-wider text-white hover:border-white/30 hover:bg-white/[0.04] transition-all duration-500"
            >
              Contact Me
            </a>
          </MagneticWrap>

          <div className="flex items-center gap-3 ml-2">
            {SOCIAL_LINKS.map((link) => (
              <MagneticWrap key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.06] text-[var(--text-muted)] hover:text-white hover:border-white/20 transition-all duration-400"
                >
                  <link.Icon className="w-5 h-5" />
                </a>
              </MagneticWrap>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Marquee strip */}
      <MarqueeStrip />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-16 right-12 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-[var(--text-muted)] [writing-mode:vertical-lr]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[var(--text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
