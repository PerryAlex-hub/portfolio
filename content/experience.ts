export type Role = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    company: "Mago Pro",
    role: "Software engineer",
    period: "Jun 2026 – Present",
    summary:
      "Building the software contractors use to win work, run crews and get paid, from the API to the screens.",
    highlights: [
      "Brought every call, text and email with a client into one place, and made sure none goes missing when a provider drops an event.",
      "Designed how add-ons and AI usage are paid for, so nobody is charged twice or spends more than they have.",
      "Shipped video-interview hiring, subcontractor bidding and equipment rentals, and built the internal admin dashboard from scratch.",
    ],
  },
  {
    company: "Qademy",
    role: "Full-stack engineer",
    period: "Jul 2025 – Present",
    summary:
      "Building the learning platform across web, mobile and backend, from AI study tools to live group study.",
    highlights: [
      "Built the AI tutor, quizzes and summaries that work from a student's own lectures.",
      "Made group study live, with shared notes two people can edit at once.",
    ],
  },
  {
    company: "VenturSeed",
    role: "Software engineer intern",
    period: "Jan 2026 – Mar 2026",
    summary:
      "Built the IntelliToggle admin panel and its real-time notifications.",
    highlights: [
      "Built the panel teams use to switch product features on and off, and made its screens render 25% faster.",
      "Delivered real-time notifications to more than 1,000 active users.",
    ],
  },
  {
    company: "EvexAI",
    role: "Full-stack engineer",
    period: "Feb 2024 – Dec 2025",
    summary:
      "Built the 3D AI interviewer and the hiring workflow recruiters use to review and shortlist candidates.",
    highlights: [
      "Built an interviewer that talks with candidates in the browser and cut manual screening time by 40%.",
      "Kept search across 3,000+ candidate profiles under a second.",
    ],
  },
];

export type Award = { place: string; event: string; project: string; year: string };

export const awards: Award[] = [
  {
    place: "Winner",
    event: "Cavista Hackathon",
    project: "VitalScan, a health check from a face scan",
    year: "2026",
  },
  {
    place: "Winner",
    event: "Curacel Hackathon",
    project: "A voice assistant for insurance questions",
    year: "2025",
  },
  {
    place: "Third of 595 teams",
    event: "DSN x Bluechip AI Challenge",
    project: "PulseAgent, an AI that knows the customer",
    year: "2026",
  },
];

export const education = {
  school: "University of Lagos",
  degree: "BSc Computer Science",
  period: "2024 – 2028",
  coursework: [
    "Data structures and algorithms",
    "Concurrent programming",
    "Object-oriented programming",
    "System design",
  ],
};
