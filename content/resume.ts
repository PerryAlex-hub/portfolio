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
  summary:
    "Full-stack engineer who takes products from database schema to shipped interface with TypeScript, React, Next.js, Node.js and Python. Experienced in third-party integrations, payments, real-time collaboration and AI features in production.",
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
        "Built the email and phone hub for a field-service SaaS with FastAPI, async SQLAlchemy, PostgreSQL and Celery, matching each call, text and email to its client; signed webhooks are deduplicated and a nightly job recovers dropped events.",
        "Designed the AI credit ledger and Stripe add-on billing around a reserve-then-settle flow with row-level locks and idempotency keys, so simultaneous requests cannot overspend a balance or charge a customer twice.",
        "Shipped complete modules across the REST API and Next.js app, including video-interview hiring, subcontractor bidding and equipment rentals, with pytest coverage, and built the internal admin dashboard from scratch.",
      ],
    },
    {
      title: "Software Engineer Intern",
      place: "VenturSeed",
      period: "Jan 2026 – Mar 2026",
      points: [
        "Built the admin panel for IntelliToggle, a feature-flag platform, in Nuxt.js with product and backend engineers, and improved frontend performance by cutting component render time by 25%.",
        "Engineered the real-time notification pipeline with Python, the Firebase Admin SDK and Cloud Messaging, serving 1,000+ active users at 99.9% uptime.",
      ],
    },
    {
      title: "Full Stack Engineer",
      place: "EvexAI",
      period: "Feb 2024 – Dec 2025",
      points: [
        "Built a 3D AI interviewer that holds spoken interviews with candidates in the browser, using Next.js, WebRTC and the OpenAI API, giving recruiters structured evaluations and cutting manual screening time by 40%.",
        "Developed the Node.js and Express.js services behind the hiring pipeline, from candidate selection to email outreach, deployed on AWS EC2 and Lambda through automated CI/CD.",
        "Moved LLM candidate matching into asynchronous workflows backed by AWS S3 and optimized database queries, keeping searches across 3,000+ candidate profiles under one second.",
      ],
    },
  ] satisfies Entry[] as Entry[],
  projects: [
    {
      title: "Qademy",
      place: "Next.js, React Native, Express.js, PostgreSQL, Redis",
      href: "https://www.qademy.app",
      points: [
        "Co-built a study platform live on web, iOS and Android that turns lecture files into summaries, quizzes and flashcards, with an AI tutor that answers from the student's own material using embeddings and vector search (RAG).",
        "Engineered live study groups with Socket.IO and Yjs CRDT shared notes, and moved document processing and AI generation onto BullMQ background workers.",
      ],
    },
    {
      title: "Tandem",
      place: "Next.js, FastAPI, WebSockets, Redis, Docker",
      href: "https://github.com/PerryAlex-hub/Tandem",
      points: [
        "Built a horizontally scalable shared editor and whiteboard with CRDTs, using Redis pub/sub to sync server instances and PostgreSQL snapshots to restore rooms; submissions run in a sandbox and are graded in nine languages.",
      ],
    },
    {
      title: "ReFound",
      place: "Next.js, Java, Spring Boot, PostgreSQL",
      href: "https://github.com/PerryAlex-hub/ReFound",
      points: [
        "Led the build and wrote the backend, which fuzzy-matches lost and found reports in PostgreSQL and alerts likely owners.",
      ],
    },
  ] satisfies Entry[] as Entry[],
  awards: [
    "Winner, Cavista Hackathon 2026: VitalScan, which estimates heart rate and stress from a face video (rPPG).",
    "Winner, Curacel Hackathon 2025: a voice assistant for insurance enquiries, built with Twilio and OpenAI.",
    "Third of 595 teams, DSN x Bluechip AI Challenge 2026: PulseAgent, an LLM recommendation agent.",
  ],
  skills: [
    { area: "Languages", items: "TypeScript, JavaScript, Python, Java, SQL" },
    {
      area: "Frontend",
      items: "React, Next.js, Nuxt.js, React Native, Expo, HTML, CSS, Tailwind CSS, TanStack Query, Redux",
    },
    {
      area: "Backend",
      items:
        "Node.js, Express.js, FastAPI, REST APIs, WebSockets, JWT authentication, Celery, BullMQ, Kafka, RabbitMQ, Prisma",
    },
    {
      area: "Data and cloud",
      items:
        "PostgreSQL, MongoDB, Redis, Firebase, AWS (EC2, Lambda, S3), Google Cloud, Docker, CI/CD, GitHub Actions",
    },
    {
      area: "AI and testing",
      items:
        "OpenAI API, LLM agents, RAG, unit testing, integration testing, Pytest, Jest, Playwright, Postman, Git",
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
