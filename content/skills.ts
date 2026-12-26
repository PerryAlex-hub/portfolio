import type { Technology } from "./technologies";

export const skills: { area: string; items: Technology[] }[] = [
  { area: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java"] },
  {
    area: "Interfaces",
    items: [
      "React", "Next.js", "Nuxt.js", "React Native", "Expo",
      "Tailwind CSS", "Three.js", "TanStack Query", "Redux",
    ],
  },
  {
    area: "Systems",
    items: ["Node.js", "Express.js", "FastAPI", "PostgreSQL", "Prisma", "MongoDB", "Redis", "Firebase"],
  },
  {
    area: "AI and real time",
    items: ["OpenAI", "Socket.IO", "WebRTC"],
  },
  { area: "Shipping", items: ["Docker", "Google Cloud", "GitLab CI/CD", "Git", "Postman"] },
];
