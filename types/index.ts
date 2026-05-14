/* ────────────────────────────────────────────────
   Shared TypeScript types for the portfolio site
   ──────────────────────────────────────────────── */

/** Navigation link entry used by the Navbar */
export interface NavLink {
  label: string;
  href: string;
}

/** A single project card entry */
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repoUrl?: string;
  /** Optional: year or date string */
  year?: string;
  featured?: boolean;
}

/** A skill category grouping */
export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

/** Social link */
export interface SocialLink {
  label: string;
  href: string;
  /** Icon name / identifier — resolved by your icon component */
  icon: string;
}

/** Contact form field values */
export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}
