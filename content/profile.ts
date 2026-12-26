export const profile = {
  name: "Ifechukwu Nwokedi",
  headline: ["I turn ideas into", "products people use."],
  intro:
    "I'm Ifechukwu Nwokedi, a full-stack engineer in Lagos. I design the interface, build the system behind it and see it through to launch, on the web, on phones and on the desktop.",
  location: "Lagos, Nigeria",
  email: "ifechinwokedi@gmail.com",
  resumeFile: "/Ifechukwu-Nwokedi-CV.pdf",
  github: "https://github.com/PerryAlex-hub",
  linkedin: "https://linkedin.com/in/ifechukwu-nwokedi-936250268",
};

export const navigation = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "Email", icon: "Gmail", href: `mailto:${profile.email}` },
  { label: "GitHub", icon: "GitHub", href: profile.github },
  { label: "LinkedIn", icon: "LinkedIn", href: profile.linkedin },
] as const;
