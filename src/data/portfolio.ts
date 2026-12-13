export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ProjectScreenshot {
  label: string;
  src: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  architectureNote: string;
  image: string | null;
  gallery?: ProjectScreenshot[];
  technologies: string[];
  github: string | null;
  githubLabel?: string;
  live: string | null;
  features: string[];
  schematic: "erp" | "saas" | "commerce" | "grocery";
}

export interface ContactLink {
  id: "email" | "github" | "linkedin";
  label: string;
  value: string;
  href: string | null;
  external?: boolean;
}

export const siteConfig = {
  initials: "OA",
  name: "Oli Alemayehu",
  firstName: "Oli",
  lastName: "Alemayehu",
  role: "Full Stack Developer",
  location: "Addis Ababa, Ethiopia",
  tagline:
    "Full Stack Software Developer building scalable web applications, multi-tenant ERP & SaaS platforms, real-time commerce systems, and AI-powered workflows with a focus on speed, security, and clean architecture.",
  aboutBio:
    "Based in Addis Ababa with a B.Sc. in Computer Science / Software Engineering, I design and engineer end-to-end production systems—from multi-tenant Enterprise Resource Planning platforms and double-entry financial ledgers to real-time live-commerce marketplaces and civic infrastructure tools. I advocate for Test-Driven Development, tuned PostgreSQL indexing, containerized Docker deployments, and clean, resilient interfaces.",
  email: "hahulu2024@gmail.com",
  githubUrl: "https://github.com/olix09",
  linkedinUrl: null as string | null,
  resumeUrl: "/Oli_Alemayehu_CV.pdf",
  profileImage: "/images/profile.png",
  availabilityNote:
    "I'm currently open to full stack engineering roles, technical consulting, and ambitious product builds. Send a note via the form or reach out directly by email.",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const services: ServiceItem[] = [
  {
    index: "01",
    title: "Full Stack Web & SaaS Systems",
    description:
      "End-to-end engineering of multi-tenant web applications, commercial SaaS portals, subscription billing pipelines, and production-grade operational dashboards.",
    capabilities: ["Next.js & TypeScript", "Multi-Tenant Isolation", "Stripe & Chapa Billing"],
  },
  {
    index: "02",
    title: "Frontend Performance & UI",
    description:
      "Fast, accessible, keyboard-friendly interfaces engineered for Core Web Vitals, crisp editorial hierarchy, and smooth responsiveness even on bandwidth-constrained networks.",
    capabilities: ["React & Next.js", "Core Web Vitals", "Tailwind CSS Systems"],
  },
  {
    index: "03",
    title: "Backend, Ledgers & Databases",
    description:
      "ACID-compliant REST APIs, normalized PostgreSQL schemas, double-entry financial modeling, optimistic concurrency control, and cryptographic SSO authentication.",
    capabilities: ["PostgreSQL & Prisma", "Double-Entry Ledgers", "RBAC & HMAC Auth"],
  },
  {
    index: "04",
    title: "Realtime, AI & DevOps Automation",
    description:
      "WebRTC live streaming, Socket.IO real-time messaging, structured LLM automation workflows, Jest/TDD test suites, and containerized Docker deployments.",
    capabilities: ["WebRTC & Socket.IO", "LLM Integrations", "Docker & TDD"],
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    summary:
      "Define domain rules, tenant isolation boundaries, concurrency hazards, and real user constraints before writing implementation code.",
    deliverables: [
      "Domain modeling & state transition specs",
      "Relational schema & indexing strategy",
      "Security & edge-case threat mapping",
    ],
  },
  {
    number: "02",
    title: "Design & Plan",
    summary:
      "Architect clean boundaries between UI, API validation, transactional services, and background workers with test-first verification gates.",
    deliverables: [
      "Failing baseline tests (RED) across edge cases",
      "API contracts & idempotency guarantees",
      "Accessible, zero-bloat UI layout",
    ],
  },
  {
    number: "03",
    title: "Develop & Deliver",
    summary:
      "Ship strictly typed, containerized software verified with automated test suites, static typechecks, and production performance tuning.",
    deliverables: [
      "Full stack TypeScript & PostgreSQL build",
      "Dockerized multi-service deployment",
      "100% green regression & build verification",
    ],
  },
];

export const stats: StatItem[] = [
  { value: "03+", label: "Years Of Experience" },
  { value: "20+", label: "Projects Completed" },
  { value: "05+", label: "Clients Served" },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    skills: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "SSR / SSG",
      "Responsive UI",
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Java",
      "Django",
      "RESTful APIs",
      "WebRTC & Socket.IO",
      "RBAC & HMAC SSO",
    ],
  },
  {
    id: "cloud",
    title: "Databases & Runtimes",
    skills: [
      "PostgreSQL",
      "Prisma ORM",
      "SQL Tuning & Indexing",
      "SQLite",
      "MongoDB",
      "MySQL",
      "Tauri v2 & Capacitor",
      "Stripe & Chapa APIs",
    ],
  },
  {
    id: "workflow",
    title: "DevOps, QA & AI",
    skills: [
      "Docker & Compose",
      "Jest & TDD",
      "CI/CD (GitHub Actions)",
      "Git & GitHub",
      "Linux",
      "LLM API Integration",
      "Prompt Engineering",
      "System Design",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "epitexe-erp",
    index: "01",
    title: "Epitexe ERP",
    category: "Multi-Tenant Enterprise Resource Planning",
    description:
      "Modular multi-tenant ERP suite covering supply chain logistics, spatial warehouse management (WMS), discrete manufacturing (MRP), immutable double-entry GAAP/IFRS accounting, statutory HR/payroll, POS, and native desktop/mobile shells.",
    architectureNote:
      "Enforces strict tenant isolation (organizationId) across proxy and domain services, event-driven financial auto-posting, 5-country localization packs (ET, KE, US, GB, GLOBAL) with Ge'ez/Gregorian calendars, and unified web + Tauri v2 desktop + Capacitor v8 mobile runtimes.",
    image: "/images/projects/clean_erp_dashboard.png",
    gallery: [
      { label: "Dashboard", src: "/images/projects/clean_erp_dashboard.png" },
      { label: "Warehouses", src: "/images/projects/clean_erp_warehouses.png" },
      { label: "Reports", src: "/images/projects/clean_erp_reports.png" },
      { label: "Country Packs", src: "/images/projects/clean_erp_country_packs.png" },
    ],
    technologies: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Tauri v2", "Capacitor"],
    github: null,
    live: null,
    features: [
      "Immutable double-entry general ledger with event-driven GAAP/IFRS auto-posting",
      "Spatial warehouse management (WMS), discrete manufacturing (MRP), and POS",
      "Dynamic Country Version Packs (ET, KE, US, GB, GLOBAL) with statutory tax/payroll",
      "Cryptographic HMAC-SHA256 SSO handoff + native desktop (Tauri) and mobile (Capacitor) clients",
    ],
    schematic: "erp",
  },
  {
    id: "epitexe-saas",
    index: "02",
    title: "Epitexe SaaS",
    category: "Commercial Gateway & Billing Engine",
    description:
      "Customer self-service portal, automated 7-day trial onboarding, multi-gateway subscription billing, and high-concurrency support desk for the Epitexe ERP ecosystem.",
    architectureNote:
      "Shares the PostgreSQL tenant database for zero-lag provisioning, uses row-level locking (SELECT FOR UPDATE) to prevent support ticket sequence collisions, and launches into Epitexe ERP via 60-second single-use HMAC-SHA256 SSO tokens.",
    image: null,
    technologies: ["Next.js 16", "TypeScript", "PostgreSQL", "Stripe", "Chapa"],
    github: "https://github.com/olix09/epitexe-saas",
    githubLabel: "Code",
    live: null,
    features: [
      "Automated 7-day trial provisioning with two-tier plan upgrades (Pro & Enterprise)",
      "Multi-gateway billing via Stripe Checkout/Portal and Chapa regional payments",
      "Concurrency-safe support ticket desk backed by PostgreSQL row-level locks",
      "Single-use jti HMAC-SHA256 SSO bridge directly into Epitexe ERP",
    ],
    schematic: "saas",
  },
  {
    id: "omnisale",
    index: "03",
    title: "Omnisale",
    category: "Live-Commerce & Auction Marketplace",
    description:
      "Decoupled multi-process live-commerce and interactive auction marketplace featuring WebRTC video broadcasting, sudden-death blitz auctions, anti-sniping soft closes, and double-entry settlement.",
    architectureNote:
      "Splits Next.js App Router, Socket.IO real-time signaling gateway, and background settlement workers for sub-50ms bid/chat updates with optimistic concurrency inventory reservations.",
    image: null,
    technologies: ["Next.js 16", "TypeScript", "PostgreSQL", "WebRTC", "Socket.IO"],
    github: "https://github.com/olix09/omnisale",
    githubLabel: "Code",
    live: null,
    features: [
      "Real-time WebRTC live video broadcasting & Socket.IO signaling mesh",
      "Sudden-death blitz auctions with anti-sniping soft-close extensions",
      "Optimistic concurrency inventory reservations and double-entry ledger",
      "Dockerized multi-service architecture with automated settlement workers",
    ],
    schematic: "commerce",
  },
  {
    id: "omnicart",
    index: "04",
    title: "Omnicart",
    category: "Multi-Merchant Grocery & Fulfillment",
    description:
      "Addis Ababa multi-store grocery marketplace and delivery platform connecting neighborhood grocers, inventory reservations, idempotent checkout, and rider dispatch.",
    architectureNote:
      "Models multi-merchant fulfillment groups, explicit inventory reservation ledgers, idempotency keys on checkout, and rider earning + merchant payout reconciliation in Prisma.",
    image: null,
    technologies: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS", "SQL"],
    github: "https://github.com/olix09",
    githubLabel: "GitHub",
    live: null,
    features: [
      "Multi-store storefront catalog with variant pricing and store hours",
      "Inventory transaction & reservation ledger preventing overselling",
      "Idempotent order placement with split fulfillment groups per merchant",
      "Rider delivery dispatch, earnings ledger, and merchant payout tracking",
    ],
    schematic: "grocery",
  },
];

export const contactLinks: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/olix09",
    href: siteConfig.githubUrl,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: siteConfig.linkedinUrl ? "LinkedIn Profile" : "Profile link not configured",
    href: siteConfig.linkedinUrl,
    external: true,
  },
];
