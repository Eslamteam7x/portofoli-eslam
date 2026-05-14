/**
 * lib/constants.ts
 * All static portfolio data — sourced from Islam Ahmed Abdelmonem's CV.
 */

import type { NavLink, Project, SkillCategory, SocialLink } from "@/types";

/* ── Navigation ─────────────────────────────────────────── */

export const NAV_LINKS: NavLink[] = [
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
];

/* ── Personal Info ──────────────────────────────────────── */

export const PERSONAL = {
  name:     "Islam Ahmed Abdelmonem",
  email:    "eng.eslam.ahmed.abdo@gmail.com",
  phone:    "+201554229558",
  location: "10th of Ramadan, Sharqia, Egypt",
  summary:
    "Highly motivated and detail-oriented Electrical Engineer with a strong academic background and extensive experience in PLC programming, automation systems, and embedded systems. Proficient in MATLAB, AutoCAD, and Arduino development, with a passion for designing innovative solutions in industrial automation and control systems.",
} as const;

/* ── Social / Contact Links ─────────────────────────────── */

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Email",    href: `mailto:${PERSONAL.email}`, icon: "mail"     },
  { label: "GitHub",   href: "https://github.com/",       icon: "github"   },
  { label: "LinkedIn", href: "https://linkedin.com/",      icon: "linkedin" },
];

/* ── Skills ─────────────────────────────────────────────── */

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "plc-automation",
    label: "PLC & Automation",
    skills: [
      "Siemens S7-1200/1500",
      "Allen-Bradley PLCs",
      "Ladder Logic",
      "HMI Design",
      "SCADA Integration",
      "Process Control",
      "Panel Building",
      "PLC Diagnostics",
    ],
  },
  {
    id: "software-tools",
    label: "Software & Tools",
    skills: [
      "MATLAB",
      "AutoCAD",
      "Proteus",
      "Siemens TIA Portal",
      "Factory I/O",
      "LTSpice",
      "C / C++",
      "Arduino IDE",
    ],
  },
  {
    id: "classic-control",
    label: "Classic Control",
    skills: [
      "PID Control",
      "Lead-Lag Compensation",
      "Root Locus",
      "Bode Plots",
      "Stability Analysis",
      "Frequency Response",
      "Time Domain Analysis",
    ],
  },
  {
    id: "motor-drive",
    label: "Motor Drive",
    skills: [
      "DC / AC / Stepper Motors",
      "Motor Driver Circuit Design",
      "Closed-Loop Motor Control",
    ],
  },
  {
    id: "embedded-hardware",
    label: "Embedded & Hardware",
    skills: [
      "ATmega / Arduino",
      "STM32",
      "ESP8266 / ESP32",
      "PCB Design",
      "Circuit Troubleshooting",
      "Embedded Systems Development",
    ],
  },
  {
    id: "sensors-iot",
    label: "Sensors & IoT",
    skills: [
      "Sensor Calibration",
      "Signal Processing",
      "MQTT Protocol",
      "Firebase",
      "Cloud Integration",
      "Real-time Monitoring",
    ],
  },
];

/* ── Projects ───────────────────────────────────────────── */

export const PROJECTS: Project[] = [
  {
    id: "conveyor-plc",
    title: "PLC-Based Conveyor Belt Automation System",
    description:
      "Designed and implemented an automated conveyor belt system using Siemens PLC for industrial material handling. Reduced manual labour by 30% and improved operational efficiency by 20%.",
    tags: ["Siemens TIA Portal", "Ladder Logic", "HMI Panel", "Automation"],
    year: "2024",
    featured: true,
  },
  {
    id: "smart-home",
    title: "Smart Home Automation System",
    description:
      "Designed and implemented a smart home automation system using Arduino and IoT technologies to control lighting and appliances remotely. Reduced energy consumption by 20% through optimised scheduling.",
    tags: ["Arduino", "ESP32", "MQTT", "Firebase", "IoT"],
    year: "2024",
    featured: true,
  },
];

/* ── Work Experience ────────────────────────────────────── */

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "full-time" | "internship" | "training";
  bullets: string[];
  tags: string[];
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: "mevac",
    role: "BMS Engineer",
    company: "MEVAC Company",
    period: "May 2025 – Present",
    type: "full-time",
    bullets: [
      "Managing Building Management Systems (BMS) for environmental control in industrial and cleanroom environments.",
      "Monitoring HVAC, lighting, and utility systems via SCADA interfaces.",
      "Troubleshooting sensor communication issues, gateways, and system alarms.",
      "Optimising system performance for GMP compliance and energy efficiency.",
    ],
    tags: ["BMS", "SCADA", "HVAC", "GMP"],
  },
  {
    id: "diamond",
    role: "Automation Engineer",
    company: "Diamond Automation",
    period: "Jan 2025 – May 2025",
    type: "full-time",
    bullets: [
      "PLC programming and automation solutions for industrial applications.",
      "Designing and troubleshooting control panels and wiring systems.",
      "Developing and integrating HMI interfaces for industrial processes.",
      "Implementing SCADA systems for remote monitoring and control.",
    ],
    tags: ["PLC", "HMI", "SCADA", "Wiring"],
  },
  {
    id: "cairo-power",
    role: "Electrical Engineering Intern",
    company: "Cairo Electricity Production Company — North Cairo Power Plant",
    period: "June 2022 – August 2022",
    type: "internship",
    bullets: [
      "Hands-on training in power plant operations and electrical systems maintenance.",
      "Assisted in troubleshooting and maintaining high-voltage equipment and switchgear.",
      "Gained experience in the generation and distribution of electrical power.",
    ],
    tags: ["Power Systems", "High Voltage", "Switchgear"],
  },
  {
    id: "iti",
    role: "IoT Internship",
    company: "Information Technology Institute (ITI), Ismailia",
    period: "July 2024 – August 2024",
    type: "internship",
    bullets: [
      "Hands-on experience in IoT system development and deployment.",
      "Integrating sensors and actuators with cloud platforms for real-time data monitoring.",
      "Workshops on advanced IoT protocols and security.",
    ],
    tags: ["IoT", "Cloud", "Sensors", "Protocols"],
  },
  {
    id: "ah-consulting",
    role: "Trainee",
    company: "AH Consulting Group",
    period: "September 2024 – December 2024",
    type: "training",
    bullets: [
      "Practical knowledge in electrical engineering and automation systems.",
      "Hands-on training in PLC programming, wiring, and panel design.",
      "Assisted in designing and testing automation solutions for industrial projects.",
    ],
    tags: ["PLC", "Panel Design", "Wiring"],
  },
];

/* ── Certifications ─────────────────────────────────────── */

export const CERTIFICATIONS = [
  {
    id: "cairo-cert",
    title: "Protection Devices, Control & Communication Systems",
    issuer: "North Cairo Stations Training Center",
    year: "2022",
  },
  {
    id: "iti-cert",
    title: "Wireless Communication for IoT",
    issuer: "Information Technology Institute (ITI)",
    year: "2024",
  },
  {
    id: "ha-cert",
    title: "Classic Control, PLC, Motor & Drive Systems, Panel Building",
    issuer: "HA Consulting Group",
    year: "2024",
  },
];
