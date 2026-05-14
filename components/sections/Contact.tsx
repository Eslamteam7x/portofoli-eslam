"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { PERSONAL } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="section-padding"
      style={{ background: "var(--color-bg)" }}>
      <div className="section-container">
        <motion.div className="text-center mb-10"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="divider-accent mx-auto mb-4" />
          <p className="section-label mb-2">Get In Touch</p>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="mt-3 text-sm max-w-md mx-auto" style={{ color: "#7ba8cc" }}>
            Open to new opportunities in automation, BMS, and embedded systems engineering.
          </p>
        </motion.div>

        <motion.div className="grid md:grid-cols-2 gap-8 items-start"
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>

          {/* Form */}
          <motion.form variants={fadeUp} noValidate aria-label="Contact form"
            className="card-navy p-6 flex flex-col gap-4">
            {[
              { id: "name",    label: "Your Name",       type: "text",  placeholder: "John Doe" },
              { id: "email",   label: "Email Address",   type: "email", placeholder: "john@example.com" },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="block text-xs font-medium mb-1.5" style={{ color: "#7ba8cc" }}>{f.label}</label>
                <input id={f.id} type={f.type} placeholder={f.placeholder}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-colors"
                  style={{
                    background: "var(--color-bg-secondary)", border: "1px solid var(--color-border)",
                    color: "var(--color-text)", fontFamily: "var(--font-sans)",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                  onBlur={(e)  => (e.currentTarget.style.borderColor = "var(--color-border)")}
                />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="block text-xs font-medium mb-1.5" style={{ color: "#7ba8cc" }}>Message</label>
              <textarea id="message" rows={5} placeholder="Tell me about your project..."
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-colors resize-none"
                style={{
                  background: "var(--color-bg-secondary)", border: "1px solid var(--color-border)",
                  color: "var(--color-text)", fontFamily: "var(--font-sans)",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                onBlur={(e)  => (e.currentTarget.style.borderColor = "var(--color-border)")}
              />
            </div>
            <button type="submit" className="btn btn-primary w-full">Send Message →</button>
          </motion.form>

          {/* Direct links */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4">
            {[
              { icon: "✉", label: "Email", value: PERSONAL.email,    href: `mailto:${PERSONAL.email}` },
              { icon: "📱", label: "Phone", value: PERSONAL.phone,   href: `tel:${PERSONAL.phone}` },
              { icon: "📍", label: "Location", value: PERSONAL.location, href: "#" },
              { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/islam-ahmed-abdelmonem", href: "https://linkedin.com/" },
            ].map((c) => (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="card-navy p-4 flex items-center gap-4 group"
                style={{ textDecoration: "none" }}>
                <span className="contact-icon text-base group-hover:bg-accent transition-colors">{c.icon}</span>
                <div>
                  <p className="text-xs" style={{ color: "#3f607a" }}>{c.label}</p>
                  <p className="text-sm font-medium" style={{ color: "#e8f2ff" }}>{c.value}</p>
                </div>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
