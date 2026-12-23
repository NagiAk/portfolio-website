import React from "react";
import { LuGraduationCap } from "react-icons/lu";
import { MdWork } from "react-icons/md";
import hotel from "@/public/hotel.png";
import email from "@/public/Email.jpg";
import clinic from "@/public/clinic.jpg";
import ecommerce from "@/public/ecommerce.png";
import taqrirTherapy from "@/public/taqrir-therapy.png";
import taqrirCalendar from "@/public/taqrir-calendar.png";

export const links = [
  { name: "Home", hash: "#home" },
  { name: "About", hash: "#about" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Studies", hash: "#studies" },
  { name: "Experience", hash: "#experience" },
  { name: "Contact", hash: "#contact" },
] as const;

export const experiencesData = [
  {
    title: "Full-Stack Developer — Neurobase",
    location: "Remote · Morocco",
    description:
      "Built a medical-SaaS platform with Symfony, React and AI tooling. Designed and integrated REST APIs, optimised backend logic and database performance, and shipped AI assistants, RAG workflows and automation that improved operational efficiency.",
    icon: React.createElement(MdWork),
    date: "Dec 2024 — Aug 2026",
  },
  {
    title: "Full-Stack Developer, internship — Screenday",
    location: "Morocco",
    description:
      "Developed backend APIs and business features for a school-management platform, implemented mobile-integration APIs, optimised database queries and built responsive frontend interfaces.",
    icon: React.createElement(MdWork),
    date: "Oct 2024 — Dec 2024",
  },
  {
    title: "Web Developer, internship — CHU Hassan II",
    location: "Fes, Morocco",
    description:
      "Built a medical appointment-management system based on doctor availability, automated scheduling and patient-data validation, and implemented notification workflows.",
    icon: React.createElement(MdWork),
    date: "Apr 2024 — May 2024",
  },
] as const;

export const studiesData = [
  {
    title: "DTS — Full-Stack Web Development",
    location: "ISTA Al Adarissa, Fes",
    description:
      "Diploma in full-stack web development at the Institut Spécialisé de Technologie Appliquée Al Adarissa, where I built my foundation across the modern web stack.",
    icon: React.createElement(LuGraduationCap),
    date: "2022 — 2024",
  },
] as const;

export const certificationsData = [
  { title: "Advanced React", issuer: "Meta" },
  { title: "JavaScript Essentials 1 & 2", issuer: "Cisco Networking Academy" },
  { title: "Introduction to Cybersecurity", issuer: "IBM · Coursera" },
  { title: "Mastering Laravel Framework & PHP", issuer: "Board Infinity" },
] as const;

export const taqrirProject = {
  eyebrow: "Personal project",
  title: "Taqrir",
  role: "Design and code",
  period: "Built from scratch, runs locally",
  repoUrl: "https://github.com/NagiAk/Taqrir",
  summary:
    "A web app for speech therapists and psychologists in Morocco. They fill in a questionnaire during the session, get a draft report from their answers, then correct it and share it with the family. It also covers the weekly admin: patient files, calendar and invoices.",
  images: [
    {
      src: taqrirTherapy,
      alt: "Taqrir therapy page in French, showing goals and session scores for a fictional demo patient",
    },
    {
      src: taqrirCalendar,
      alt: "Taqrir weekly calendar in Arabic, laid out right to left, with fictional demo patients",
    },
  ],
  imagesNote: "Screenshots from the demo clinic. The patients are fictional.",
  columns: [
    {
      label: "Reports",
      points: [
        "AI drafts in French, Arabic or Darija. The practitioner reviews and edits every one",
        "If the AI is switched off, the app builds a plain draft from the answers",
        "Several people can edit the same report at once and see each other's cursors",
        "Print or export to Word, right to left for Arabic",
      ],
    },
    {
      label: "The rest of the week",
      points: [
        "The session form keeps saving on the device if the connection drops, then syncs",
        "Calendar, therapy goals and home exercises",
        "Invoices and receipts in dirhams",
        "Families open a report or sign a consent from a link that expires",
        "The whole interface switches between French and Arabic",
      ],
    },
  ],
  stack: [
    "NestJS",
    "Next.js",
    "TypeScript",
    "MySQL",
    "Drizzle",
    "Claude API",
    "TipTap",
    "Yjs",
    "WebSockets",
    "Tailwind",
    "Docker",
  ],
  metrics: [
    { num: "3", label: "Report languages" },
    { num: "Live", label: "Shared editing" },
    { num: "RTL", label: "Arabic interface" },
  ],
} as const;

export const neurobaseProject = {
  eyebrow: "Client work · Production",
  title: "Neurobase — AI Medical Reporting SaaS",
  role: "Full-Stack Developer",
  period: "Dec 2024 — Aug 2026 · ~2 years",
  summary:
    "A medical SaaS where clinicians run structured patient consultations and generate clinical reports with AI assistance. I worked across the whole stack, with the AI layer as my main focus — this is where my RAG and LLM experience comes from.",
  columns: [
    {
      label: "AI & LLM engineering",
      points: [
        "Built conversational AI assistants with persistent thread memory, so the model holds context across an entire consultation",
        "Implemented token-by-token SSE streaming so long clinical reports render live instead of blocking the UI",
        "Designed retrieval & prompt pipelines that ground generated text in the clinician's own structured answers and templates",
        "Automated anonymisation of patient identifiers before any text is sent to an LLM",
        "Orchestrated multi-step AI workflows for automated questionnaire and template generation",
      ],
    },
    {
      label: "Platform & security",
      points: [
        "REST APIs with Symfony & API Platform, plus role-based access control",
        "Two-factor authentication over SMS, email and TOTP, on JWT sessions",
        "Real-time notifications pushed over server-sent events",
        "Encrypted patient PII at rest, with search handled in the ORM layer",
        "Stripe subscriptions with tiered access, and Word/PDF report export",
      ],
    },
  ],
  stack: [
    "Symfony",
    "API Platform",
    "React",
    "Redux Toolkit",
    "MySQL",
    "LLM APIs",
    "RAG",
    "SSE Streaming",
    "Docker",
    "Stripe",
    "n8n",
  ],
  metrics: [
    { num: "~2 yrs", label: "In production" },
    { num: "20–30%", label: "Backend perf gain" },
    { num: "SSE", label: "Live AI streaming" },
  ],
  note: "Private commercial product — source code under NDA, so no public repo or demo.",
} as const;

export const projectsData = [
  {
    title: "Hotel & Restaurant Management",
    description:
      "Full-stack platform with multi-role authentication (User, Hotel Admin, Restaurant Admin). Built reservation and order-management features, backend APIs handling the business logic, and dynamic React interfaces.",
    tags: ["React", "Laravel", "MySQL", "REST API"],
    imageUrl: hotel,
  },
  {
    title: "Medical Appointment System — CHU",
    description:
      "My internship project at CHU Hassan II in Fes: an appointment system driven by doctor availability, with automated scheduling, patient-data validation, and notification workflows that cut manual coordination.",
    tags: ["Laravel", "MySQL", "Notifications"],
    imageUrl: email,
  },
  {
    title: "Clinic Management System",
    description:
      "A more advanced version of the CHU app, which I built on my own after the internship. Patients ask for an appointment through a public form, the front desk accepts or declines it, and the patient gets an email either way. Each doctor manages their own schedule and only sees their own appointments. Covered by feature tests.",
    tags: ["Laravel", "MySQL", "Blade", "Bootstrap"],
    imageUrl: clinic,
    repoUrl: "https://github.com/NagiAk/Clinic",
  },
  {
    title: "E-Commerce Platform",
    description:
      "An electronics store with product filters, a cart, and checkout by Stripe or cash on delivery. Staff manage products, orders and users from a Filament dashboard. Feature tests run on GitHub Actions at every push.",
    tags: ["Laravel", "Livewire", "Filament", "Stripe", "Tailwind", "MySQL"],
    imageUrl: ecommerce,
    repoUrl: "https://github.com/NagiAk/Laravel-eco-livewire-filament",
  },
] as const;

export const skillGroups = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query", "Tailwind", "Bootstrap"],
  },
  {
    category: "Backend",
    items: ["Symfony", "Laravel", "Node.js", "NestJS", "Express", "REST APIs", "SSE", "WebSockets"],
  },
  {
    category: "AI & Automation",
    items: ["AI Assistants", "RAG Pipelines", "LLM APIs", "Claude API", "Prompt Engineering", "n8n"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Supabase", "Drizzle"],
  },
  {
    category: "Security & Auth",
    items: ["JWT", "2FA", "Keycloak"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "Vitest", "Filament", "Livewire"],
  },
] as const;
