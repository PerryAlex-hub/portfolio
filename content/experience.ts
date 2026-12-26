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
      "Made outside integrations recover by themselves, so nothing goes missing when a provider drops an event.",
      "Designed how add-ons and AI usage are paid for, so nobody is charged twice or spends more than they have.",
      "Own features from the database to the screen, backed by more than 2,200 automated tests.",
    ],
  },
  {
    company: "Qademy",
    role: "Full-stack engineer",
    period: "Jul 2025 – Present",
    summary:
      "Building the learning platform across web, mobile and backend, from live group study to the systems behind it.",
    highlights: [
      "Built the group voice calls and the live quiz competitions, with fair timing and scores decided on the server.",
      "Made lecture processing recover by itself when a job stalls.",
    ],
  },
  {
    company: "VenturSeed",
    role: "Software engineer intern",
    period: "Jan 2026 – Mar 2026",
    summary:
      "Worked on the core of IntelliToggle, a feature-flag platform, and its real-time notifications.",
    highlights: [
      "Built the flag system teams use to release a feature to the right people, a few at a time, and turn it off without a new deploy.",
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
      "Built an interviewer that talks with candidates live in the browser.",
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
