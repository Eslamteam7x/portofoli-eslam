"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const SKILL_BARS = [
  { label: "PLC Programming & Automation", pct: 92 },
  { label: "SCADA & HMI", pct: 87 },
  { label: "Control Systems (PID, Bode, Root Locus)", pct: 80 },
  { label: "Motor Drives", pct: 78 },
  { label: "Embedded Systems & IoT", pct: 85 },
  { label: "Circuit Design & Troubleshooting", pct: 82 },
  { label: "Problem Solving & Teamwork", pct: 95 },
];

const TOOLS = [
  { name: "SIEMENS",         sub: "TIA Portal" },
  { name: "AB",              sub: "Studio 5000" },
  { name: "MATLAB",          sub: "MATLAB" },
  { name: "AutoCAD",         sub: "AutoCAD" },
  { name: "ARDUINO",         sub: "Arduino IDE" },
  { name: "PROTEUS",         sub: "Proteus" },
  { name: "FACTORY I/O",     sub: "Factory I/O" },
  { name: "SCADA",           sub: "SCADA Systems" },
  { name: "C/C++",           sub: "C / C++" },
  { name: "LTSpice",         sub: "LTSpice" },
  { name: "ESP32",           sub: "ESP8266/ESP32" },
  { name: "GIT",             sub: "Git / GitHub" },
];

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills and technologies" className="section-padding"
      style={{ background: "var(--color-bg-secondary)" }}>
      <div className="section-container">
        {/* Heading */}
        <motion.div className="text-center mb-10"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="divider-accent mx-auto mb-4" />
          <p className="section-label mb-2">Technical Profile</p>
          <h2 className="section-title">Skills & Technologies</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* ── Left: Skill bars ── */}
          <motion.div className="card-navy p-6"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <p className="section-label mb-5 text-center">Skills Snapshot</p>
            <div className="flex flex-col gap-4">
              {SKILL_BARS.map((s) => (
                <motion.div key={s.label} variants={fadeUp}>
                  <div className="flex justify-between items-center mb-1.5">
                    <p className="text-xs" style={{ color: "#7ba8cc" }}>{s.label}</p>
                    <p className="text-xs font-mono" style={{ color: "#4da3ff" }}>{s.pct}%</p>
                  </div>
                  <div className="skill-bar-track">
                    <motion.div
                      className="skill-bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Tools grid ── */}
          <motion.div className="card-navy p-6"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <p className="section-label mb-5 text-center">Tools & Technologies</p>
            <div className="grid grid-cols-4 gap-3">
              {TOOLS.map((t) => (
                <motion.div key={t.name} variants={fadeUp} className="tool-card">
                  <span className="tool-logo">{t.name}</span>
                  <span className="text-center" style={{ fontSize: "0.625rem", color: "#3f607a" }}>{t.sub}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
