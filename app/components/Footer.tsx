"use client";

import { Reveal, MagneticWrap } from "./AnimatedSection";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

const CONTACT_LINKS = [
  { label: "samarthsaini0311@gmail.com", href: "mailto:samarthsaini0311@gmail.com", Icon: Mail },
  { label: "+91 96505 21102", href: "tel:+919650521102", Icon: Phone },
  { label: "GitHub", href: "https://github.com/Krezmitent", Icon: GithubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samarth-saini-322520268/", Icon: LinkedinIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative pt-32 md:pt-44 pb-12">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12 mt-32">
        {/* Giant CTA heading — Lando-style dramatic */}
        <Reveal>
          <div className="text-center">
            <span className="text-[13px] font-medium tracking-[0.3em] uppercase text-[var(--accent)] mb-6 block">
              Contact
            </span>
            <h2 className="display-giant text-center mx-auto">
              LET&apos;S{" "}
              <span className="text-[var(--accent)]">TALK</span>
            </h2>
            <p className="mt-6 md:mt-8 text-lg text-[var(--text-secondary)] max-w-lg mx-auto leading-relaxed">
              Have a project in mind or just want to say hello?
              I&apos;d love to hear from you.
            </p>
          </div>
        </Reveal>

        {/* Contact Cards — glass grid */}
        <Reveal delay={0.2}>
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTACT_LINKS.map((link) => (
              <MagneticWrap key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 glass glass-hover rounded-xl px-5 py-5"
                >
                  <link.Icon className="w-5 h-5 flex-none text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-300" />
                  <span className="text-sm text-[var(--text-secondary)] group-hover:text-white transition-colors duration-300 truncate">
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 ml-auto flex-none text-[var(--text-muted)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--accent)] transition-all duration-300 -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0" />
                </a>
              </MagneticWrap>
            ))}
          </div>
        </Reveal>

        {/* Big CTA button */}
        <Reveal delay={0.35}>
          <div className="mt-16 text-center">
            <MagneticWrap>
              <a
                href="mailto:samarthsaini0311@gmail.com"
                className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-[var(--accent)] text-black text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors duration-500"
              >
                <Mail className="w-5 h-5" />
                Get In Touch
              </a>
            </MagneticWrap>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-24 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs tracking-wider uppercase text-[var(--text-muted)]">
            © {year} Samarth Saini
          </p>
          <p className="text-xs tracking-wider uppercase text-[var(--text-muted)]">
            Designed &amp; Built by{" "}
            <span className="text-[var(--accent)]">Samarth Saini</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
