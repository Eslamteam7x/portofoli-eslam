"use client";

import { PERSONAL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer id="footer">
      {/* ── Tagline banner (matches infographic CTA strip) ── */}
      <div className="py-8 text-center"
        style={{ background: "linear-gradient(90deg,#0d2244,#112d52,#0d2244)", borderTop: "1px solid rgba(38,128,208,0.25)", borderBottom: "1px solid rgba(38,128,208,0.25)" }}>
        <p className="text-base font-bold tracking-wide" style={{ color: "#e8f2ff" }}>
          💡 Let&apos;s build innovative solutions together!
        </p>
      </div>

      {/* ── Contact strip ── */}
      <div className="py-5" style={{ background: "#060e1d", borderTop: "1px solid rgba(28,47,77,0.5)" }}>
        <div className="section-container">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Contact links */}
            <div className="flex flex-wrap gap-6">
              {[
                { icon: "✉", text: PERSONAL.email,    href: `mailto:${PERSONAL.email}` },
                { icon: "📱", text: PERSONAL.phone,   href: `tel:${PERSONAL.phone}` },
                { icon: "📍", text: PERSONAL.location, href: "#" },
                { icon: "💼", text: "LinkedIn",        href: "https://linkedin.com/in/islam-ahmed-abdelmonem" },
              ].map((c) => (
                <a key={c.text} href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 transition-colors"
                  style={{ textDecoration: "none", color: "#4a6880", fontSize: "0.75rem" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#4da3ff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#4a6880")}>
                  <span>{c.icon}</span>
                  <span>{c.text}</span>
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p style={{ fontSize: "0.7rem", color: "#2a4060", fontFamily: "var(--font-mono)" }}>
              © {new Date().getFullYear()} Islam Ahmed Abdelmonem
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
