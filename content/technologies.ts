import {
  siAmazonwebservices, siDocker, siExpo, siExpress, siFastapi, siFastify, siFirebase, siGit, siGithub, siGo, siGitlab, siGmail, siGooglecloud,
  siJavascript, siLinkedin, siMongodb, siNextdotjs, siNodedotjs, siNpm, siNuxtdotjs,
  siOpencv, siOpenjdk, siPostgresql, siPostman, siPrisma, siPython, siQt, siReact, siReactquery, siRedis,
  siRedux, siSocketdotio, siSpringboot, siSqlite, siTailwindcss, siThreedotjs, siTypescript, siWebrtc,
} from "simple-icons";

const icons = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  Java: siOpenjdk,
  Go: siGo,
  React: siReact,
  "Next.js": siNextdotjs,
  "Nuxt.js": siNuxtdotjs,
  "React Native": siReact,
  Expo: siExpo,
  "Tailwind CSS": siTailwindcss,
  "Three.js": siThreedotjs,
  "TanStack Query": siReactquery,
  Redux: siRedux,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  FastAPI: siFastapi,
  Fastify: siFastify,
  Qt: siQt,
  OpenCV: siOpencv,
  SQLite: siSqlite,
  "Spring Boot": siSpringboot,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  MongoDB: siMongodb,
  Redis: siRedis,
  Firebase: siFirebase,
  "Socket.IO": siSocketdotio,
  WebRTC: siWebrtc,
  Docker: siDocker,
  AWS: siAmazonwebservices,
  "Google Cloud": siGooglecloud,
  "GitLab CI/CD": siGitlab,
  Git: siGit,
  Postman: siPostman,
  npm: siNpm,
  Gmail: siGmail,
  GitHub: siGithub,
  LinkedIn: siLinkedin,
};

export type Technology = keyof typeof icons;

export function iconPath(name: Technology) {
  return icons[name].path;
}
