"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const ids = ["hero", ...NAV_LINKS.map((l) => l.href.replace("#", ""))];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { threshold: 0.35, rootMargin: "-10% 0px -55% 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      aria-label="Primary navigation"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center"
    >
      <div className="flex flex-col items-center gap-2 py-5 px-3 rounded-full"
        style={{
          background: "rgba(9,18,35,0.75)",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(38,128,208,0.18)",
          boxShadow: "0 0 0 1px rgba(38,128,208,0.05), 0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(38,128,208,0.08)",
        }}>
        {/* Pulsing top pip */}
        <motion.span animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 3, repeat: Infinity }}
          className="block w-1 h-1 rounded-full mb-1" style={{ background: "rgba(38,128,208,0.6)" }} />

        {NAV_LINKS.map((link) => {
          const id = link.href.replace("#", "");
          const isActive = activeSection === id;
          return (
            <div key={link.href} className="relative flex items-center justify-center">
              <AnimatePresence>
                {hovered === link.href && (
                  <motion.span
                    initial={{ opacity: 0, x: 8, scale: 0.94 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 8, scale: 0.94 }}
                    transition={{ duration: 0.14 }}
                    className="absolute right-10 pointer-events-none whitespace-nowrap rounded-full px-3 py-1"
                    style={{
                      background: "rgba(6,14,29,0.9)", border: "1px solid rgba(38,128,208,0.25)",
                      fontSize: "0.6rem", fontFamily: "var(--font-mono)", letterSpacing: "0.16em",
                      textTransform: "uppercase", color: "#4da3ff",
                    }}>
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>

              <a href={link.href} aria-label={`Go to ${link.label}`}
                onMouseEnter={() => setHovered(link.href)} onMouseLeave={() => setHovered(null)}
                className="relative w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ background: hovered === link.href ? "rgba(38,128,208,0.08)" : "transparent" }}>
                {isActive && (
                  <motion.span layoutId="nav-ring" className="absolute inset-0 rounded-full"
                    style={{ border: "1px solid rgba(38,128,208,0.6)", boxShadow: "0 0 12px rgba(38,128,208,0.2)" }}
                    transition={{ type: "spring", stiffness: 320, damping: 28 }} />
                )}
                <motion.span
                  animate={{
                    scale: isActive ? 1.4 : hovered === link.href ? 1.1 : 1,
                    backgroundColor: isActive ? "#4da3ff" : hovered === link.href ? "rgba(77,163,255,0.5)" : "rgba(38,128,208,0.35)",
                  }}
                  transition={{ duration: 0.2 }}
                  className="block w-1.5 h-1.5 rounded-full" />
              </a>
            </div>
          );
        })}

        <motion.span animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
          className="block w-1 h-1 rounded-full mt-1" style={{ background: "rgba(38,128,208,0.6)" }} />
      </div>

      {/* Scan line ornament */}
      <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1.6, duration: 0.5 }}
        className="w-px h-10 mt-2 origin-top"
        style={{ background: "linear-gradient(to bottom,rgba(38,128,208,0.25),transparent)" }} />
    </motion.nav>
  );
}
