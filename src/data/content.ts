// ============================================
// PORTFOLIO CONTENT — Edit this file to update your info.
// ============================================

export const personalInfo = {
  name: "Muhammad Suhail Shaikh",
  domain: "muhammadsuhail.cv",
  title: "Full-Stack Developer | AI & Agentic Systems Builder | BSN Nursing Student | Reporting Officer (YLP 2.0)",
  tagline: "Bridging healthcare, agentic AI, and community impact through technology.",
  email: "mmuhammadsuhail234@gmail.com",
  phone: "03171207940",
  location: "Badin, Sindh, Pakistan",
  bio: {
    short:
      "Full-stack web developer, AI builder, nursing student, and youth leadership coordinator bridging healthcare operations, agentic AI systems, and community impact. Currently serving as Reporting Officer at Combine Foundation for the Youth Leadership Program (YLP 2.0) since August 5, 2026, overseeing project deliverables, supervising university Youth Leaders, managing volunteer onboarding/interviews, and tracking performance. Technical foundation in Next.js, TypeScript, Python, FastAPI, SQLModel, PostgreSQL, Tailwind CSS, and Gemini/agentic workflows.",
    long: `Muhammad Suhail Shaikh is a full-stack web developer, agentic AI builder, BSN nursing student at BINAHS (LUMHS-affiliated), and Reporting Officer for Combine Foundation's Youth Leadership Program (YLP 2.0). Based in Badin, Sindh, Pakistan, he combines technical depth with healthcare operations experience and community leadership.

His technical foundation spans Next.js, TypeScript, Python, FastAPI, SQLModel, PostgreSQL, Tailwind CSS, and Gemini-powered agentic workflows. His flagship project, E-Shifa AI, is a multi-lingual AI-operated healthcare triage, nurse dispatch, and clinical workflow platform submitted for the 13th Shell Tameer Awards 2026 under Technology Innovation.

Since August 5, 2026, he has served as Reporting Officer for YLP 2.0, supervising university Youth Leaders across campuses, conducting volunteer onboarding and interviews, tracking deliverables, and coordinating institutional outreach. He completed the YLP 1.0 programme (January–July 2026, graduated August 14, 2026) and organised, hosted, and spoke at the "Digital Health and Leadership — The Future of Nursing" webinar on April 15, 2026 (postponed from April 14; 21 e-certificates issued).

His healthcare background includes clinical training at BINAHS covering medical-surgical and surgical nursing, an OT Technician background, and healthcare logistics and supply operations at The Indus Hospital, Badin (December 2024 – October 2025). He holds an AI Engineering and full-stack development education from GIAIC (Governor Sindh Initiative for GenAI, Web3 and Metaverse), continuing into the Panaversity AI Agent Factory (Quarter 5+).

Key areas: Full-Stack Web Development · Agentic AI & GenAI · Healthcare & Clinical Workflows · Youth Leadership & Mentorship · Project Monitoring & Reporting.`,
  },
  keyAreas: [
    "Full-Stack Web Development",
    "Agentic AI & GenAI",
    "Healthcare & Clinical Workflows",
    "Youth Leadership & Mentorship",
    "Project Monitoring & Reporting",
  ],
  social: {
    github: "https://github.com/Suhailshaikh218",
    linkedin: "https://www.linkedin.com/in/muhammad-suhail-shaikh-1866ab275",
    twitter: "",
    whatsapp: "https://wa.me/923171207940",
  },
  resume: "/resume.pdf", // [ADD YOUR RESUME PDF TO /public]
};

export const stats = [
  { label: "Projects Built",       value: 4,  suffix: "+" },
  { label: "Certificates & Awards", value: 7,  suffix: "" },
  { label: "Years of Experience",  value: 2,  suffix: "+" },
  { label: "Leadership Programmes", value: 2, suffix: "" },
];

export const skills = {
  frontend: [
    { name: "Next.js",       level: 85 },
    { name: "React",         level: 85 },
    { name: "TypeScript",    level: 80 },
    { name: "Tailwind CSS",  level: 90 },
    { name: "HTML5 / CSS3",  level: 95 },
    { name: "JavaScript",    level: 85 },
  ],
  backend: [
    { name: "Python",        level: 80 },
    { name: "FastAPI",       level: 75 },
    { name: "SQLModel",      level: 70 },
    { name: "REST APIs",     level: 85 },
    { name: "Node.js",       level: 70 },
  ],
  databases: [
    { name: "PostgreSQL",    level: 75 },
    { name: "MongoDB",       level: 70 },
    { name: "Firebase",      level: 65 },
  ],
  tools: [
    { name: "Git / GitHub",  level: 85 },
    { name: "Kiro IDE",      level: 80 },
    { name: "Vercel",        level: 85 },
    { name: "Gemini API",    level: 75 },
    { name: "Figma",         level: 65 },
    { name: "Postman",       level: 80 },
  ],
};

// ── Projects ─────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  video?: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  award?: string;
}

export const projects: Project[] = [
  {
    id: "e-shifa-ai",
    title: "E-Shifa AI",
    description:
      "Multi-lingual AI-operated healthcare triage, nurse dispatch, and clinical workflow platform.",
    longDescription: `E-Shifa AI is a production-grade healthcare platform built with 43 structured specifications inside Kiro IDE. It provides multi-lingual AI-driven triage, automated nurse dispatch, appointment management, and clinical workflow orchestration powered by Google Gemini 2.5.

The platform was submitted for the 13th Shell Tameer Awards 2026 under the Technology Innovation category. Architecture: Next.js, FastAPI, SQLModel, PostgreSQL, Tailwind CSS, Gemini API, agentic workflow engine.`,
    image: "/images/projects/e-shifa-ai.jpg", // [ADD SCREENSHOT]
    video: "/videos/e-shifa-ai-preview.mp4",  // [ADD VIDEO PREVIEW]
    tags: ["Next.js", "FastAPI", "SQLModel", "PostgreSQL", "Gemini API", "TypeScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "",
    featured: true,
    award: "Shell Tameer Awards 2026 — Technology Innovation",
  },
  {
    id: "national-mart",
    title: "National Mart",
    description:
      "Full-stack e-commerce platform with Google Gemini 2.5 Flash AI integration, built for AI Seekho 2026.",
    longDescription: `National Mart is a full-stack e-commerce platform developed during AI Seekho 2026. It features a product catalogue, cart and checkout, order management, an admin dashboard, and AI-powered product recommendations and search via Google Gemini 2.5 Flash.

Stack: Next.js, FastAPI, PostgreSQL, Tailwind CSS, Gemini 2.5 Flash, TypeScript.`,
    image: "/images/projects/national-mart.jpg", // [ADD SCREENSHOT]
    video: "/videos/national-mart-preview.mp4",  // [ADD VIDEO PREVIEW]
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Gemini 2.5 Flash", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://nationalmart.vercel.app",
    githubUrl: "https://github.com/Suhailshaikh218/national-mart",
    featured: true,
  },
  {
    id: "ylp2-instagram-hub",
    title: "YLP 2.0 Instagram Spotlight Hub",
    description:
      "Youth Leadership Programme 2.0 social media coordination hub for Combine Foundation campus outreach.",
    longDescription: `A social media coordination and content management hub built to support Combine Foundation's YLP 2.0 campus outreach. The hub aggregates Instagram spotlight content, tracks engagement, and surfaces Youth Leader milestones for reporting purposes.`,
    image: "/images/projects/ylp2-hub.jpg",
    tags: ["Community", "Leadership", "Social Media", "Reporting"],
    liveUrl: "https://www.instagram.com/cf.pioneers.growth?avpt=MTFjNjJqd2o2NjUxZw==",
    githubUrl: "",
    featured: false,
  },
  {
    id: "nhs-ebook",
    title: "NHS-Related Digital PDF E-book",
    description:
      "Digital publishing project with custom cover artwork on NHS-related topics.",
    longDescription: `Created a comprehensive digital PDF e-book covering NHS-related topics with custom-designed cover artwork. The e-book serves as an educational resource for nursing students and healthcare professionals.`,
    image: "/images/projects/nhs-ebook.jpg",
    tags: ["Healthcare", "Publishing", "Education", "Design"],
    liveUrl: "https://suhailstar2003.gumroad.com/l/ccjwnv",
    githubUrl: "",
    featured: false,
  },
  // Add more projects here by copying the structure above.
];

// ── Certificates & Letters ───────────────────────────────────────────────────

export type CertCategory = "All" | "Leadership" | "Technical/AI" | "Healthcare" | "Letters";

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
  category: CertCategory;
}

export const certificates: Certificate[] = [
  {
    id: "appointment-letter-ylp2",
    title: "Official Appointment Letter — Reporting Officer (YLP 2.0)",
    issuer: "Combine Foundation",
    date: "August 5, 2026",
    image: "/images/certificates/appointment-letter-ylp2.jpg", // [CONVERT PDF TO JPG AND ADD]
    description:
      "Official appointment as Reporting Officer for the Youth Leadership Program (YLP 2.0) at Combine Foundation, effective August 5, 2026. Responsibilities include supervising university Youth Leaders, managing volunteer onboarding and interviews, tracking deliverables, and coordinating institutional outreach.",
    category: "Letters",
  },
  {
    id: "experience-letter-ylp1",
    title: "Experience Letter — Youth Leader (YLP 1.0)",
    issuer: "Combine Foundation",
    date: "August 2026",
    image: "/images/certificates/experience-letter-ylp1.jpg",
    description:
      "Experience letter for completing the Youth Leadership Program (YLP 1.0) from January 2026 to July 2026, graduating August 14, 2026. Issued by Combine Foundation.",
    category: "Leadership",
  },
  {
    id: "recommendation-letter-cf",
    title: "Recommendation Letter — Combine Foundation",
    issuer: "Combine Foundation (Muhammad  Umar, Project Coordinator)",
    date: "April 25, 2026",
    image: "/images/certificates/recommendation-letter-cf.jpg",
    description:
      "Recommendation letter issued by Muhammad  Umar, Project Coordinator at Combine Foundation, in recognition of contributions during the Youth Leadership Program (YLP 1.0).",
    category: "Letters",
  },
  {
    id: "webinar-organizer",
    title: "Webinar Organiser & Speaker — Digital Health and Leadership",
    issuer: "Combine Foundation",
    date: "April 15, 2026",
    image: "/images/certificates/webinar-organizer.jpg",
    description:
      "Organised, hosted, and served as speaker for the \"Digital Health and Leadership — The Future of Nursing\" webinar on April 15, 2026 (postponed from April 14; 21 e-certificates issued to participants).",
    category: "Healthcare",
  },
  {
    id: "pitp-phase2",
    title: "PITP Phase-II Certified Web Developer",
    issuer: "Mehran University of Engineering and Technology (MUET)",
    date: "March 2026",
    image: "/images/certificates/pitp-phase2.jpg",
    description:
      "2-month Web Developer course (12 Jan to 6 Mar 2026) under the People's Information Technology Programme Phase-II, conducted by MUET.",
    category: "Technical/AI",
  },
  {
    id: "digiskills-dstp3",
    title: "DigiSkills.pk Certification (DSTP 3.0 Batch 02)",
    issuer: "DigiSkills.pk",
    date: "March 2026",
    image: "/images/certificates/digiskills-dstp3.jpg",
    description:
      "Freelancing course certification under DSTP 3.0 Batch 02 from DigiSkills.pk.",
    category: "Technical/AI",
  },
  {
    id: "ylp1-completion",
    title: "Certificate of Leadership, 6-Month Youth Leadership Program",
    issuer: "Combine Foundation",
    date: "2026",
    image: "/images/certificates/ylp1-completion-certificate.jpg",
    description:
      "Certificate of Leadership for completing the 6-month Youth Leadership Program (YLP 1.0) at Combine Foundation.",
    category: "Leadership",
  },
  // Add more certificates here.
];

// ── Experience ───────────────────────────────────────────────────────────────

export interface Experience {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  workMode: string;
  type: "work" | "education" | "volunteer";
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  highlights: string[];
  relatedDocuments?: string[]; // labels for related certificate IDs
}

export const experiences: Experience[] = [
  // ── Work ──────────────────────────────────────────────────────────────────
  {
    id: "reporting-officer-ylp2",
    role: "Reporting Officer (YLP 2.0)",
    company: "Combine Foundation",
    employmentType: "Contract",
    workMode: "Hybrid",
    type: "work",
    location: "Badin, Sindh, Pakistan",
    startDate: "Aug 5, 2026",
    endDate: "Present",
    current: true,
    description:
      "Appointed for the Youth Leadership Program (YLP 2.0). Supervises university Youth Leaders across campuses, tracks program deliverables, conducts volunteer onboarding and interviews, and coordinates institutional outreach.",
    highlights: [
      "Supervise university Youth Leaders across multiple campuses",
      "Conduct volunteer onboarding sessions and candidate interviews",
      "Track program deliverables and prepare progress reports",
      "Coordinate with partner institutions for outreach and engagement",
      "Maintain documentation standards for YLP 2.0 programme delivery",
    ],
    relatedDocuments: ["appointment-letter-ylp2"],
  },
  {
    id: "youth-leader-ylp1",
    role: "Youth Leader (YLP 1.0)",
    company: "Combine Foundation",
    employmentType: "Part-time",
    workMode: "On-site",
    type: "work",
    location: "Badin, Sindh, Pakistan",
    startDate: "Jan 2026",
    endDate: "Jul 2026 (Graduated Aug 14, 2026)",
    current: false,
    description:
      "Completed the 6-month Youth Leadership Program (YLP 1.0). Organised, hosted, and served as speaker for the \"Digital Health and Leadership — The Future of Nursing\" webinar on April 15, 2026 (postponed from April 14; 21 e-certificates issued).",
    highlights: [
      "Completed the full 6-month YLP 1.0 curriculum and graduated August 14, 2026",
      "Organised and hosted the Digital Health and Leadership webinar (Apr 15, 2026, postponed from Apr 14)",
      "Served as speaker delivering content on nursing, digital health, and leadership",
      "Issued 21 e-certificates to webinar participants",
      "Facilitated community outreach and campus engagement activities",
    ],
    relatedDocuments: ["experience-letter-ylp1", "recommendation-letter-cf", "webinar-organizer"],
  },
  {
    id: "indus-hospital",
    role: "Warehouse Assistant",
    company: "The Indus Hospital",
    employmentType: "Full-time",
    workMode: "On-site",
    type: "work",
    location: "Badin, Sindh, Pakistan",
    startDate: "Dec 2024",
    endDate: "Oct 2025",
    current: false,
    description:
      "Managed healthcare supply and logistics operations within a hospital warehouse environment, with a focus on computer information systems and inventory management.",
    highlights: [
      "Managed supply and logistics operations for a hospital warehouse",
      "Applied computer information systems to track inventory and orders",
      "Maintained accuracy in a healthcare supply chain environment",
    ],
    relatedDocuments: [],
  },
  // ── Education ─────────────────────────────────────────────────────────────
  {
    id: "giaic",
    role: "Student — AI Engineering & Full-Stack Development",
    company: "Governor Sindh Initiative for GenAI, Web3 and Metaverse (GIAIC) / Panaversity",
    employmentType: "Full-time",
    workMode: "On-site",
    type: "education",
    location: "Karachi, Sindh, Pakistan",
    startDate: "Feb 2024",
    endDate: "Jul 2026 (Continued — Quarter 5 / Panaversity AI Agent Factory)",
    current: true,
    description:
      "Full-time programme covering Next.js, TypeScript, Python, AI Engineering, and full-stack development. Continuing into Quarter 5 and the Panaversity AI Agent Factory.",
    highlights: [
      "Next.js, TypeScript, React, Tailwind CSS — front-end engineering",
      "Python, FastAPI, SQLModel — back-end and API development",
      "AI Engineering: Gemini API, agentic workflows, GenAI tooling",
      "Continuing in Quarter 5 / Panaversity AI Agent Factory",
    ],
    relatedDocuments: [],
  },
  {
    id: "binahs-bsn",
    role: "BSN Generic — Bachelor of Science in Nursing",
    company: "Badin Institute of Nursing and Allied Health Sciences (BINAHS), affiliated with LUMHS",
    employmentType: "Full-time",
    workMode: "On-site",
    type: "education",
    location: "Badin, Sindh, Pakistan",
    startDate: "Apr 2025",
    endDate: "Present (Currently advancing into 4th Semester; completed 3rd Semester finals Nov 2026; accelerated 4th Semester exams scheduled Jan 2027)",
    current: true,
    description:
      "Generic BSN programme. Currently advancing into the 4th Semester; completed 3rd Semester finals November 2026; accelerated 4th Semester exams scheduled January 2027.",
    highlights: [
      "Medical-surgical nursing and clinical care",
      "Surgical nursing with OT Technician background",
      "Completed 3rd Semester finals November 2026",
      "Accelerated 4th Semester progression (exams scheduled Jan 2027)",
    ],
    relatedDocuments: [],
  },
  {
    id: "uos-ad-science",
    role: "Associate Degree in Science (AD Science, Part-II)",
    company: "University of Sindh, Jamshoro — via Government Islamia Degree College, Badin",
    employmentType: "Full-time",
    workMode: "On-site",
    type: "education",
    location: "Badin, Sindh, Pakistan",
    startDate: "Aug 2024",
    endDate: "Jul 2026 (ongoing exams / practicals)",
    current: false,
    description:
      "Associate Degree in Science (Part-II), enrolled through Government Islamia Degree College, Badin, affiliated with University of Sindh, Jamshoro.",
    highlights: [
      "Science focus with ongoing practicals and examinations",
    ],
    relatedDocuments: [],
  },
  {
    id: "gidc-intermediate",
    role: "Intermediate — Pre-Medical",
    company: "Government Islamia Degree College, Badin",
    employmentType: "",
    workMode: "On-site",
    type: "education",
    location: "Badin, Sindh, Pakistan",
    startDate: "Aug 2021",
    endDate: "Jun 2023",
    current: false,
    description: "Pre-Medical track. Grade: A.",
    highlights: ["Grade: A", "Pre-Medical (Biology, Chemistry, Physics)"],
    relatedDocuments: [],
  },
  {
    id: "gbss-matric",
    role: "Matriculation — Biology / Biological Sciences",
    company: "Government Boys Secondary School, Karachi",
    employmentType: "",
    workMode: "On-site",
    type: "education",
    location: "Karachi, Sindh, Pakistan",
    startDate: "Aug 2019",
    endDate: "Aug 2021",
    current: false,
    description: "Secondary School Certificate (Matric). Grade: C.",
    highlights: ["Grade: C", "Biology and Biological Sciences focus"],
    relatedDocuments: [],
  },
];

// ── Navigation ───────────────────────────────────────────────────────────────

export const navLinks = [
  { label: "Home",        href: "#hero" },
  { label: "About",       href: "#about" },
  { label: "Projects",    href: "#projects" },
  { label: "Skills",      href: "#skills" },
  { label: "Experience",  href: "#experience" },
  { label: "Credentials", href: "#certificates" },
  { label: "Contact",     href: "#contact" },
];

// ── Skill marquee strip ──────────────────────────────────────────────────────

export const skillMarquee = [
  "Next.js", "TypeScript", "React", "Python", "FastAPI", "SQLModel",
  "PostgreSQL", "Tailwind CSS", "Gemini API", "Git", "Vercel", "Kiro IDE",
  "Agentic AI", "REST APIs", "Node.js", "Figma", "Postman",
];
