"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { PROJECTS } from "@/lib/constants";

const projectMeta = [
  {
    number: "01",
    imgGradient: "linear-gradient(135deg,#0a1e3a 0%,#0d2d52 50%,#112845 100%)",
    imgPattern: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect x='5' y='28' width='50' height='8' rx='2' fill='none' stroke='rgba(77,163,255,0.12)' stroke-width='1.5'/%3E%3Crect x='5' y='20' width='50' height='4' rx='1' fill='none' stroke='rgba(77,163,255,0.07)' stroke-width='1'/%3E%3Crect x='5' y='36' width='50' height='4' rx='1' fill='none' stroke='rgba(77,163,255,0.07)' stroke-width='1'/%3E%3Ccircle cx='10' cy='32' r='2.5' fill='rgba(77,163,255,0.2)'/%3E%3Ccircle cx='50' cy='32' r='2.5' fill='rgba(77,163,255,0.2)'/%3E%3C/svg%3E")`,
    achievement: "Reduced manual labour by 30% · Improved efficiency by 20%",
  },
  {
    number: "02",
    imgGradient: "linear-gradient(135deg,#0f1e38 0%,#1a2d4a 50%,#0f2035 100%)",
    imgPattern: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect x='20' y='8' width='20' height='25' rx='3' fill='none' stroke='rgba(77,163,255,0.15)' stroke-width='1.5'/%3E%3Crect x='22' y='10' width='16' height='5' rx='1' fill='rgba(77,163,255,0.08)'/%3E%3Ccircle cx='30' cy='37' r='3' fill='none' stroke='rgba(77,163,255,0.18)' stroke-width='1.2'/%3E%3Crect x='15' y='42' width='30' height='3' rx='1' fill='rgba(77,163,255,0.1)'/%3E%3C/svg%3E")`,
    achievement: "Reduced energy consumption by 20% through smart scheduling",
  },
];

export default function Projects() {
  return (
    <section id="projects" aria-label="Featured projects" className="section-padding"
      style={{ background: "var(--color-bg)" }}>
      <div className="section-container">
        {/* Heading */}
        <motion.div className="text-center mb-10"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="divider-accent mx-auto mb-4" />
          <p className="section-label mb-2">Featured Projects</p>
          <h2 className="section-title">Selected Work</h2>
        </motion.div>

        {/* Project cards grid */}
        <motion.div className="grid md:grid-cols-2 gap-6"
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          {PROJECTS.map((project, i) => {
            const meta = projectMeta[i];
            return (
              <motion.article key={project.id} variants={fadeUp} className="card-navy overflow-hidden flex flex-col">
                {/* Image header */}
                <div className="relative h-44 flex items-center justify-center overflow-hidden"
                  style={{ background: meta.imgGradient, backgroundImage: `${meta.imgPattern}, ${meta.imgGradient}` }}>
                  {/* Number badge */}
                  <span className="absolute top-4 left-4 font-mono font-bold text-3xl"
                    style={{ color: "rgba(77,163,255,0.35)", letterSpacing: "-0.02em" }}>
                    {meta.number}
                  </span>
                  {/* Accent corner */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ background: "linear-gradient(to right,transparent,rgba(38,128,208,0.6),transparent)" }} />
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="font-bold text-base leading-snug" style={{ color: "#e8f2ff" }}>
                    {project.title}
                  </h3>
                  <p className="text-xs leading-5" style={{ color: "#7ba8cc" }}>
                    {project.description}
                  </p>

                  {/* Tools */}
                  <div>
                    <p className="text-xs font-semibold mb-1.5" style={{ color: "#4da3ff" }}>
                      Tools Used
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>

                  {/* Achievement */}
                  <div className="mt-auto pt-3 border-t" style={{ borderColor: "var(--color-border)" }}>
                    <p className="text-xs leading-5" style={{ color: "#7ba8cc" }}>
                      <span className="font-semibold" style={{ color: "#4da3ff" }}>Achievement: </span>
                      {meta.achievement}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
