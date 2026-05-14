"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PERSONAL } from "@/lib/constants";

const contacts = [
  { icon: "✉", label: PERSONAL.email,    href: `mailto:${PERSONAL.email}` },
  { icon: "📱", label: PERSONAL.phone,   href: `tel:${PERSONAL.phone}` },
  { icon: "📍", label: PERSONAL.location, href: "#" },
  { icon: "🎓", label: "Graduated Jan 2025", href: "#about" },
  { icon: "🌐", label: "Portfolio",       href: "#projects" },
];

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="relative min-h-dvh flex items-center overflow-hidden">

      {/* ── full-viewport video bg ── */}
      <video src="/videos/e_a_be_mp_.mp4" autoPlay muted loop playsInline aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover" />
      {/* overlays */}
      <div aria-hidden="true" className="absolute inset-0"
        style={{ background: "rgba(6,14,29,0.82)" }} />
      <div aria-hidden="true" className="absolute inset-0"
        style={{ background: "linear-gradient(to right,rgba(6,14,29,0.97) 0%,rgba(6,14,29,0.88) 40%,rgba(6,14,29,0.55) 100%)" }} />
      <div aria-hidden="true" className="absolute inset-0"
        style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(38,128,208,0.015) 3px,rgba(38,128,208,0.015) 4px)" }} />

      <div className="relative z-10 w-full section-container py-28">
        <motion.div className="grid md:grid-cols-2 gap-0 items-stretch"
          variants={staggerContainer} initial="hidden" animate="visible">

          {/* ═══ LEFT — profile + contact ═══ */}
          <motion.div variants={fadeUp}
            className="flex flex-col p-8 md:p-10 rounded-2xl md:rounded-r-none"
            style={{ background: "rgba(15,29,48,0.7)", border: "1px solid rgba(28,47,77,0.8)", backdropFilter: "blur(18px)" }}>

            {/* Avatar row */}
            <div className="flex items-center gap-5 mb-6">
              {/* Avatar circle */}
              <div className="relative flex-shrink-0">
                <div className="w-20 h-20 rounded-full overflow-hidden"
                  style={{ border: "2px solid rgba(38,128,208,0.5)", boxShadow: "0 0 20px rgba(38,128,208,0.2)" }}>
                  {/* Try real photo first, fallback to initials */}
                  <div className="w-full h-full flex items-center justify-center text-xl font-bold"
                    style={{ background: "linear-gradient(135deg,#0f2a48,#1a4a7a)", color: "#4da3ff" }}>
                    IA
                  </div>
                </div>
                {/* Online dot */}
                <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400"
                  style={{ border: "2px solid #060e1d", boxShadow: "0 0 8px rgba(52,211,153,0.6)" }} />
              </div>

              {/* Name block */}
              <div>
                <h1 className="font-extrabold leading-tight tracking-tight"
                  style={{ fontSize: "clamp(1.5rem,3.5vw,2.1rem)", color: "#e8f2ff" }}>
                  ISLAM AHMED<br />ABDELMONEM
                </h1>
                <p className="font-semibold tracking-widest mt-1"
                  style={{ fontSize: "0.7rem", color: "#4da3ff", letterSpacing: "0.18em" }}>
                  ELECTRICAL ENGINEER
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="divider-h mb-5" />

            {/* Summary */}
            <p className="text-sm leading-6 mb-6" style={{ color: "rgba(123,168,204,0.9)" }}>
              Passionate about automation, control systems, and embedded solutions that drive efficiency and innovation.
            </p>

            {/* Contact items */}
            <div className="flex flex-col divide-y" style={{ borderColor: "rgba(28,47,77,0.6)" }}>
              {contacts.map((c) => (
                <a key={c.label} href={c.href}
                  className="contact-item hover:text-accent transition-colors py-2 first:pt-0 last:pb-0"
                  style={{ textDecoration: "none" }}>
                  <span className="contact-icon text-xs">{c.icon}</span>
                  <span className="text-xs truncate">{c.label}</span>
                </a>
              ))}
            </div>

            {/* CTA row */}
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="#projects" className="btn btn-primary text-xs px-4 py-2">View Projects</a>
              <a href="#contact"  className="btn btn-outline text-xs px-4 py-2">Contact Me</a>
              <a href="/resume/resume.pdf" target="_blank" rel="noopener noreferrer"
                className="btn btn-ghost text-xs px-4 py-2">Resume ↓</a>
            </div>
          </motion.div>

          {/* ═══ RIGHT — stats + video frame ═══ */}
          <motion.div variants={fadeUp}
            className="relative hidden md:flex flex-col justify-between p-8 rounded-r-2xl overflow-hidden"
            style={{ background: "rgba(10,21,37,0.6)", border: "1px solid rgba(28,47,77,0.8)", borderLeft: "none", backdropFilter: "blur(18px)" }}>

            {/* Decorative corner lines */}
            <svg className="absolute top-0 right-0" width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden>
              <path d="M80 0H20V60" stroke="rgba(38,128,208,0.2)" strokeWidth="1" />
            </svg>
            <svg className="absolute bottom-0 left-0" width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden>
              <path d="M0 80H60V20" stroke="rgba(38,128,208,0.15)" strokeWidth="1" />
            </svg>

            {/* Headline */}
            <div>
              <p className="section-label mb-2">BMS Engineer · MEVAC</p>
              <h2 className="font-bold text-xl leading-snug mb-4" style={{ color: "#e8f2ff" }}>
                Building Smarter,<br />Automated Futures
              </h2>
              <p className="text-sm leading-6" style={{ color: "#7ba8cc" }}>
                From industrial PLCs to clean-room BMS environments — designing solutions that are efficient, reliable, and future-ready.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { v: "2+", l: "Years in Industry" },
                { v: "3+", l: "Certifications" },
                { v: "2",  l: "Major Projects" },
              ].map((s) => (
                <div key={s.l} className="text-center p-3 rounded-xl"
                  style={{ background: "rgba(38,128,208,0.07)", border: "1px solid rgba(38,128,208,0.15)" }}>
                  <p className="font-bold text-2xl" style={{ color: "#4da3ff" }}>{s.v}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#3f607a", fontFamily: "var(--font-mono)", letterSpacing: "0.05em" }}>{s.l}</p>
                </div>
              ))}
            </div>

            {/* Accent line */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5"
              style={{ background: "linear-gradient(to right,transparent,rgba(38,128,208,0.4),transparent)" }} />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5">
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}
          className="w-px h-6" style={{ background: "linear-gradient(to bottom,rgba(77,163,255,0.5),transparent)" }} />
        <p style={{ fontSize: "0.55rem", fontFamily: "var(--font-mono)", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(77,163,255,0.3)" }}>Scroll</p>
      </motion.div>
    </section>
  );
}
