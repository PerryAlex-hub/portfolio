import { education } from "./experience";
import { profile } from "./profile";

type Entry = {
  title: string;
  place: string;
  period?: string;
  href?: string;
  points: string[];
};

export const resume = {
  title: "Full-stack software engineer",
  contact: [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ],
  experience: [
    {
      title: "Software Engineer",
      place: "Mago Pro",
      period: "Jun 2026 – Present",
      points: [
        "Built a concurrency-safe credit ledger in FastAPI and PostgreSQL, using row-level locks and idempotency keys so parallel or retried requests cannot overspend or double-charge.",
        "Integrated Stripe subscriptions with idempotent webhooks and a daily reconciliation job that flags billing mismatches.",
        "Designed fault-tolerant webhook pipelines with background processing and nightly recovery of missed events.",
        "Deliver features end to end, from schema and REST APIs to Next.js and TypeScript screens, backed by 2,200+ pytest tests.",
      ],
    },
    {
      title: "Software Engineer Intern",
      place: "VenturSeed",
      period: "Jan 2026 – Mar 2026",
      points: [
        "Engineered core features of IntelliToggle's feature-flag system in Nuxt.js: targeting rules, percentage rollouts and environment settings that let teams release or roll back features without redeploying.",
        "Built a real-time notification pipeline for 1,000+ active users with Python, Firebase Cloud Messaging and Google Cloud.",
      ],
    },
    {
      title: "Full Stack Engineer",
      place: "EvexAI",
      period: "Feb 2024 – Dec 2025",
      points: [
        "Built a 3D AI interviewer that runs live spoken interviews in the browser with Next.js, WebRTC and the OpenAI API.",
        "Developed 15+ REST endpoints in Node.js and Express.js for the hiring pipeline, from candidate selection to email outreach, deployed to AWS EC2 and Lambda through automated CI/CD.",
        "Moved LLM candidate matching into asynchronous workflows backed by AWS S3 and optimized database queries, keeping searches across 3,000+ candidate profiles under one second.",
      ],
    },
  ] satisfies Entry[] as Entry[],
  projects: [
    {
      title: "Quakebase",
      place: "Go, PostgreSQL, Docker, GitHub Actions",
      href: "https://github.com/PerryAlex-hub/quakebase",
      points: [
        "Wrote an open-source CLI that runs a migration on a temporary Postgres under simulated traffic, then reports blocked requests, the locks behind them, damaged data and whether the old app version still works.",
        "Showed a plain index build on 1.5M rows freezing logins for over 1 second, against under 10 ms when built concurrently.",
      ],
    },
    {
      title: "Qademy",
      place: "Next.js, React Native, Express.js, PostgreSQL, Redis",
      href: "https://www.qademy.app",
      points: [
        "Co-built a study platform live on web, iOS and Android; engineered its group voice calls on WebRTC and Cloudflare's SFU, using Redis distributed locks to keep each call's state consistent.",
        "Built a live quiz competition engine with server-side timing and PostgreSQL advisory locks that prevent double scoring, plus BullMQ document workers that detect and recover stalled jobs.",
      ],
    },
    {
      title: "Slipway",
      place: "TypeScript, Next.js, WebRTC, Node.js, Fastify",
      href: "https://github.com/PerryAlex-hub/Slipway",
      points: [
        "Streams files directly between browsers over encrypted WebRTC data channels, with no upload to a server.",
        "Resumes interrupted transfers from the exact missing chunk, verifying every chunk against its SHA-256 hash.",
      ],
    },
    {
      title: "Tandem",
      place: "Next.js, FastAPI, WebSockets, Redis, Docker",
      href: "https://github.com/PerryAlex-hub/Tandem",
      points: [
        "Built a horizontally scalable shared editor and whiteboard on CRDTs: Redis pub/sub syncs rooms across servers, PostgreSQL snapshots restore them, and sandboxed code is graded in nine languages.",
      ],
    },
  ] satisfies Entry[] as Entry[],
  awards: [
    "Winner, Cavista Hackathon 2026: VitalScan, which estimates heart rate and stress from a face video (rPPG).",
    "Winner, Curacel Hackathon 2025: a voice assistant for insurance enquiries, built with Twilio and OpenAI.",
    "Third of 595 teams, DSN x Bluechip AI Challenge 2026: PulseAgent, an LLM recommendation agent.",
  ],
  skills: [
    { area: "Languages", items: "TypeScript, JavaScript, Python, Java, Go, SQL" },
    {
      area: "Frontend",
      items: "React, Next.js, Vue (Nuxt.js), React Native, Expo, Tailwind CSS, TanStack Query, Redux",
    },
    {
      area: "Backend",
      items:
        "Node.js, Express.js, FastAPI, Spring Boot, REST APIs, WebSockets, JWT authentication, SQLAlchemy, Prisma, Celery",
    },
    {
      area: "Data and cloud",
      items:
        "PostgreSQL, MongoDB, Redis, Firebase, AWS (EC2, Lambda, S3), Google Cloud, Docker, CI/CD, GitHub Actions",
    },
    {
      area: "AI and testing",
      items:
        "OpenAI API, LLM agents, RAG, unit testing, integration testing, performance testing, Pytest, Jest, Playwright, Git",
    },
  ],
  education: {
    title: education.degree,
    place: education.school,
    period: education.period,
    points: [`Coursework: ${education.coursework.join(", ")}`],
  } satisfies Entry as Entry,
};

export type ResumeEntry = Entry;
