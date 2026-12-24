/**
 * Central Portfolio Configuration
 *
 * Single source of truth for Piyush Pawar's personal data,
 * capabilities, process, projects, and contact details.
 */

import type { PortfolioConfig } from "@/types";
import { defaultFeatureFlags } from "./features";
import { siteConfig } from "./site";

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Piyush Pawar",
    displayName: "Piyush Pawar",
    eyebrow: "Frontend Developer · Creative 3D & AI Automation",
    scriptGreeting: "hello,",
    headlinePrefix: "I turn ideas into digital experiences that feel ",
    headlineEmphasis: "intentional.",
    headlineSuffix: "",
    role: "Frontend Developer & Creative Engineer",
    currentRole: "B.Tech Computer Science Student",
    lede: "Crafting tactile web interfaces, interactive 3D experiences, and thoughtful AI systems with editorial clarity and human warmth.",
    aboutHeadline: "Part engineer, part creative builder, always learning.",
    bio: [
      "I'm Piyush, a Computer Science student and developer who enjoys building things that combine technology, creativity, and interaction. I started with web development and gradually grew fascinated by 3D on the web, motion choreography, AI, and the quiet details that make digital products feel distinct.",
      "I don't want to build websites that simply function. I want to build experiences that feel deliberate — clean typography, grounded spacing, meaningful interactions, smooth physics, and products people genuinely enjoy using.",
      "Right now, I'm deepening my foundations in Computer Science while experimenting with modern frontend architecture, lightweight real-time geometry, and practical automation systems.",
    ],
    interests: [
      "Web Development",
      "UI / UX Craft",
      "Interactive 3D",
      "Web Animations",
      "AI & Automation",
      "Design Systems",
    ],
    statusText: "Available for new projects",
    location: "India · Open to Remote",
    email: "pawarpiyush172@gmail.com",
    availableForWork: true,
    socials: {
      instagram: "https://www.instagram.com/piyuxh.3xe/",
    },
  },

  navigation: [
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "process", label: "Process", href: "#process" },
    { id: "work", label: "Projects", href: "#work" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  inkThemes: [
    {
      id: "blue-black",
      label: "Blue-black",
      ink: "#1b2560",
      inkDeep: "#121a47",
      muted: "#4d5478",
      subtle: "#6d7491",
      line: "rgba(27, 37, 96, 0.16)",
      lineStrong: "rgba(27, 37, 96, 0.30)",
      paperLine: "rgba(27, 37, 96, 0.055)",
      accent: "#8c1d27",
    },
  ],

  capabilities: [
    {
      id: "frontend",
      number: "01",
      title: "Frontend Engineering",
      summary:
        "Semantic, responsive web interfaces built with crisp layout rhythm, strict typing, and fast rendering.",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js"],
    },
    {
      id: "creative-3d",
      number: "02",
      title: "Interactive 3D & WebGL",
      summary:
        "Lightweight geometric visuals, real-time Canvas projections, and WebGL studies tuned for smooth frame pacing.",
      skills: ["Three.js", "React Three Fiber", "WebGL", "Canvas 2D", "3D Interactions"],
    },
    {
      id: "motion-ui",
      number: "03",
      title: "Motion & UI Craft",
      summary:
        "Tactile micro-interactions, spring physics, and scroll choreography that guide attention without clutter.",
      skills: ["GSAP", "Motion", "Scroll-Based Motion", "Interactive UI Systems", "CSS Modules"],
    },
    {
      id: "programming",
      number: "04",
      title: "Programming & CS Foundations",
      summary:
        "Grounded problem-solving across data structures, algorithms, operating systems, and database theory.",
      skills: ["C", "C++", "Java", "Python", "Data Structures", "Algorithms"],
    },
    {
      id: "backend-automation",
      number: "05",
      title: "Backend, Data & AI Automation",
      summary:
        "Structured databases, webhook pipelines, and practical workflow automation connecting APIs and tools.",
      skills: ["PHP", "SQL", "MySQL", "MongoDB", "Supabase", "n8n Automation", "Git", "GitHub", "Vercel", "Power BI", "Tableau"],
    },
  ],

  process: [
    {
      id: "talk",
      number: "01",
      label: "Discovery & Planning",
      title: "Talk",
      description:
        "Understand the idea, audience, constraints, and goals before reaching for any framework.",
    },
    {
      id: "sketch",
      number: "02",
      label: "Design & Direction",
      title: "Sketch",
      description:
        "Shape typography, layout hierarchy, user flow, and interactive feel into a deliberate blueprint.",
    },
    {
      id: "build",
      number: "03",
      label: "Engineering & Motion",
      title: "Build",
      description:
        "Write clean, modular components with responsive structure, accessible controls, and smooth interactions.",
    },
    {
      id: "launch",
      number: "04",
      label: "Testing & Delivery",
      title: "Launch",
      description:
        "Verify builds, polish edge cases, optimize performance, and deploy the finished experience.",
    },
  ],

  projects: [
    {
      id: "spartan",
      number: "01",
      title: "SPARTAN",
      subtitle: "Custom Automation Systems Studio",
      category: "Automation & Web",
      summary:
        "A two-person technical studio building custom automation systems around email, WhatsApp, spreadsheets, CRMs, ERPs, databases, and APIs — keeping people in control of critical decisions.",
      highlights: [
        "Multi-page studio platform covering services, workflow walkthroughs, about, and project intake.",
        "Validated workflow intake API persisting submissions to Supabase with Resend email alerts.",
        "60-second n8n-style ecosystem walkthrough video produced with Remotion.",
      ],
      technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Supabase",
        "Resend",
        "Remotion",
      ],
      image: "/projects/spartan.jpg",
      imageAlt: "Preview mockup of the SPARTAN custom automation studio website",
    },
    {
      id: "freelanceflow",
      number: "02",
      title: "FreelanceFlow",
      subtitle: "Client CRM, Time Tracking & PDF Invoicing SaaS",
      category: "Full-Stack SaaS",
      summary:
        "A multi-tenant B2B SaaS workspace for independent freelancers and creative studios to manage clients, projects, live stopwatch hours, revenue analytics, and PDF invoices.",
      highlights: [
        "Persistent dual-state stopwatch reconciled against server-side SQLite UTC timestamps.",
        "BigInt minor-unit invoice math with atomic double-billing locks and idempotency keys.",
        "Multi-tenant JWT auth, Free/Pro tier gates, Recharts analytics, and PDFKit export.",
      ],
      technologies: [
        "React 19",
        "Vite 8",
        "Tailwind CSS v4",
        "Motion",
        "Recharts",
        "Node.js 22",
        "Express 4",
        "SQLite",
        "PDFKit",
      ],
      image: "/projects/freelanceflow.jpg",
      imageAlt: "Preview mockup of the FreelanceFlow SaaS dashboard and invoice view",
    },
    {
      id: "artisans-corner",
      number: "03",
      title: "Artisan's Corner",
      subtitle: "Multi-Vendor Handmade Goods Marketplace",
      category: "Full-Stack E-Commerce",
      summary:
        "A multi-vendor marketplace connecting independent makers across ceramics, textiles, woodwork, leatherwork, and fine metals with buyers through editorial storefronts and Stripe checkout.",
      highlights: [
        "Atomic MongoDB inventory decrements with automatic rollback on partial depletion.",
        "Magic-byte upload validation, constant-time auth checks, and tiered Helmet/rate limiting.",
        "Maker studio dashboard with sales analytics, fulfillment tracking, and payout ledgers.",
      ],
      technologies: [
        "React 18",
        "TypeScript",
        "Vite 6",
        "Redux Toolkit",
        "Tailwind CSS",
        "Express 4",
        "MongoDB",
        "Stripe",
        "Cloudinary",
      ],
      image: "/projects/artisans-corner.jpg",
      imageAlt: "Preview mockup of the Artisan's Corner handmade marketplace",
      linkLabel: "Visit artisans-corner-web-three.vercel.app",
      liveUrl: "https://artisans-corner-web-three.vercel.app/",
    },
  ],

  lab: [],

  education: [
    {
      id: "btech-cs",
      degree: "Bachelor of Technology in Computer Science",
      institution: "Undergraduate Engineering Degree",
      period: "In Progress",
      highlights: [
        "Core coursework in Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks.",
        "Independent R&D in modern frontend architecture, interactive UI systems, and AI workflow automation.",
      ],
    },
  ],

  contact: {
    scriptEyebrow: "contact",
    headline: "Have an idea? Let's bring it to life.",
    emailLabel: "Email",
    locationLabel: "Location",
    socialLabel: "Instagram",
    signoff: "Piyush",
    sealMonogram: "P",
  },

  features: defaultFeatureFlags,
  seo: siteConfig,
};
