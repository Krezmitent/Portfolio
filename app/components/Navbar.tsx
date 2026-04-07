"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticWrap } from "./AnimatedSection";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = ["contact", "projects", "skills", "about"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(`#${id}`);
          return;
        }
      }
      if (window.scrollY < 100) setActiveSection("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 backdrop-blur-2xl ${
        scrolled
          ? "bg-black/60 border-b border-white/[0.06] py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-black/30 py-5"
      }`}
    >
      <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 md:px-12">
        {/* Logo — Lando-style bold stacked name */}
        <MagneticWrap>
          <a href="#" className="group flex flex-col leading-none">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-500">
              Samarth
            </span>
            <span className="text-lg font-extrabold tracking-tight uppercase text-white">
              Saini
            </span>
          </a>
        </MagneticWrap>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`relative text-[13px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 ${
                  activeSection === item.href
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <MagneticWrap>
              <a
                href="mailto:samarthsaini0311@gmail.com"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--accent)] text-[var(--accent)] text-[13px] font-semibold uppercase tracking-wider hover:bg-[var(--accent)] hover:text-black transition-all duration-500"
              >
                Let&apos;s Talk
              </a>
            </MagneticWrap>
          </li>
        </ul>

        {/* Mobile Hamburger — Lando-style minimal */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-[6px]"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }}
            className="block w-6 h-[1.5px] bg-white origin-center"
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
            className="block w-6 h-[1.5px] bg-white"
          />
          <motion.span
            animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }}
            className="block w-6 h-[1.5px] bg-white origin-center"
          />
        </button>
      </div>

      {/* Mobile Menu — full screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden fixed inset-0 top-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-3xl font-bold uppercase tracking-widest text-white hover:text-[var(--accent)] transition-colors"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
