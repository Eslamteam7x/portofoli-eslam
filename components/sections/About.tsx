"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const SERVICES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93A10 10 0 0 0 4.93 19.07M4.93 4.93A10 10 0 0 1 19.07 19.07"/>
        <path d="M12 2v2m0 18v-2M2 12h2m16 0h2"/>
      </svg>
    ),
    title: "Automation Systems Design",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
        <path d="M7 8h2v3H7zM11 8h2v5h-2zM15 8h2v2h-2z"/>
      </svg>
    ),
    title: "PLC Programming & Integration",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
        <circle cx="15" cy="15" r="2"/>
      </svg>
    ),
    title: "SCADA & HMI Development",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>
        <path d="M8 6h8M8 10h8M8 14h4"/>
      </svg>
    ),
    title: "Embedded Systems & IoT Solutions",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4"/><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/>
      </svg>
    ),
    title: "Motor Control & Drives",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    title: "Troubleshooting & Maintenance",
  },
];

export default function About() {
  return (
    <section id="about" aria-label="What I do" className="section-padding"
      style={{ background: "var(--color-bg-secondary)" }}>
      <div className="section-container">
        {/* Heading */}
        <motion.div className="text-center mb-10"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="divider-accent mx-auto mb-4" />
          <p className="section-label mb-2">What I Do</p>
          <h2 className="section-title">Services & Expertise</h2>
        </motion.div>

        {/* Services grid */}
        <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          {SERVICES.map((s) => (
            <motion.div key={s.title} variants={fadeUp} className="service-card">
              <div className="service-icon-wrap">{s.icon}</div>
              <p className="text-xs font-medium leading-snug text-center"
                style={{ color: "#7ba8cc" }}>{s.title}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
