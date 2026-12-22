export const profile = {
  name: "Rakshitha V",
  title: "Cybersecurity & Software Development",
  location: "Tamil Nadu, India",
  intro:
    "Third-year B.E. Cybersecurity student building web applications and backend projects.",
  about:
    "Third-year B.E. Cybersecurity student with certifications in computer networks, cloud security and identity and access management. Has built web applications and backend projects using React, JavaScript, Node.js and Express, and is looking for security and software development opportunities.",
  email: "rakshitha120107@gmail.com",
  phone: "7339665394",
  phoneHref: "tel:+917339665394",
  linkedin: "https://www.linkedin.com/in/rakshitha-venkatesan-889081355/",
  github: "https://github.com/rakshitha120107",
  resume: "/resume.pdf",
  contactLine: "Open to security and software development opportunities.",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const skillGroups = [
  {
    name: "Security",
    items: ["Identity and Access Management (IAM)", "Computer Networks", "Cloud Security"],
  },
  { name: "Programming & Web", items: ["Python", "JavaScript", "HTML", "CSS", "React"] },
  {
    name: "Backend & Database",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose"],
  },
  {
    name: "Tools & Platforms",
    items: ["Git/GitHub", "Postman", "MongoDB Atlas", "Netlify", "Render"],
  },
] as const;

export type Project = {
  title: string;
  description: string;
  tech: readonly string[];
  demo: string;
  repos: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    title: "MediTrack – Medicine Reminder Application",
    description:
      "Medicine reminder application with registration, login and JWT-based authentication. Includes medicine scheduling, dose status tracking, a dashboard, browser alerts and reports. Frontend deployed on Netlify, backend on Render.",
    tech: ["React", "Node.js", "Express"],
    demo: "https://meditracx.netlify.app/login",
    repos: [
      {
        label: "GitHub (Frontend)",
        href: "https://github.com/rakshitha120107/MediTrack-frontend",
      },
      {
        label: "GitHub (Backend)",
        href: "https://github.com/rakshitha120107/Meditrack_backend",
      },
    ],
  },
  {
    title: "Task Management System – REST API",
    description:
      "RESTful backend with CRUD operations and MongoDB data modelling. Supports task search and filtering by status and priority. API deployed on Render.",
    tech: ["Node.js", "Express", "MongoDB"],
    demo: "https://task-management-system-aknw.onrender.com/",
    repos: [
      { label: "GitHub", href: "https://github.com/rakshitha120107/task-management-system" },
    ],
  },
  {
    title: "E-Commerce Storefront",
    description:
      "Storefront with product browsing, search, filtering, sorting, cart and wishlist functionality.",
    tech: ["React", "JavaScript"],
    demo: "https://rakshitha120107.github.io/ecommerce-store/",
    repos: [{ label: "GitHub", href: "https://github.com/rakshitha120107/ecommerce-store" }],
  },
  {
    title: "Finora – Expense Tracker",
    description:
      "Income and expense tracker with transaction management, input validation and a financial dashboard with charts.",
    tech: ["HTML", "CSS", "JavaScript", "Chart.js"],
    demo: "https://rakshitha120107.github.io/Expense-Tracker/",
    repos: [{ label: "GitHub", href: "https://github.com/rakshitha120107/Expense-Tracker" }],
  },
];

export const experience = [
  {
    role: "Cybersecurity Intern",
    org: "CodeAlpha",
    meta: "Remote | Jun 2026 – Jul 2026",
    description: "",
  },
  {
    role: "Team Lead, Team SHARBY",
    org: "Smart India Hackathon 2025",
    meta: "",
    description:
      "Led a six-member team for SIH25126 (Food Tech), contributing to problem research, solution design and prototype submission.",
  },
] as const;

export const certifications = [
  {
    issuer: "NPTEL",
    name: "Computer Networks and Internet Protocol, IIT Kharagpur",
    meta: "Jan–Apr 2026",
  },
  { issuer: "NPTEL", name: "Cloud Security", meta: "Bronze and Silver" },
  { issuer: "TCS", name: "Cybersecurity Analyst Job Simulation, Forage", meta: "Jun 2026" },
  {
    issuer: "Tata Forage",
    name: "Identity and Access Management (IAM) virtual experience",
    meta: "",
  },
] as const;

export const education = {
  school: "Prathyusha Engineering College (Autonomous)",
  degree: "B.E. Computer Science & Engineering (Cybersecurity)",
  facts: ["Third Year, expected 2028", "CGPA 8.2/10", "Tamil Nadu, India"],
} as const;
