/**
 * Framer Motion animation presets
 *
 * Import named exports to keep motion props consistent
 * across every section and component.
 */

import type { Variants, Transition } from "framer-motion";

/* ── Shared transitions ────────────────────────────── */

export const easings = {
  smooth:  [0.4, 0, 0.2, 1]  as [number, number, number, number],
  spring:  [0.34, 1.56, 0.64, 1] as [number, number, number, number],
  decelerate: [0, 0, 0.2, 1] as [number, number, number, number],
} as const;

export const transitions = {
  fast:   { duration: 0.15, ease: easings.smooth } satisfies Transition,
  base:   { duration: 0.3,  ease: easings.smooth } satisfies Transition,
  slow:   { duration: 0.6,  ease: easings.smooth } satisfies Transition,
  spring: { type: "spring", damping: 20, stiffness: 200 } satisfies Transition,
} as const;

/* ── Variants ──────────────────────────────────────── */

/** Fade in from below — primary entrance animation */
export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easings.decelerate } },
};

/** Simple opacity fade */
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: easings.smooth } },
};

/** Stagger container — apply to the wrapper element */
export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

/** Slide in from left */
export const slideLeft: Variants = {
  hidden:  { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easings.decelerate } },
};

/** Slide in from right */
export const slideRight: Variants = {
  hidden:  { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: easings.decelerate } },
};

/** Scale up from slightly smaller */
export const scaleUp: Variants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: easings.spring } },
};

/* ── Viewport config (re-usable while prop) ─────────── */

export const viewportOnce = { once: true, margin: "-80px" } as const;
