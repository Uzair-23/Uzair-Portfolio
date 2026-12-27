export interface RichSegment {
  text: string;
  highlight?: boolean;
}

export interface SocialLink {
  id: "github" | "linkedin" | "x" | "email";
  label: string;
  href: string;
  external: boolean;
}

export const profile = {
  name: "Uzair Khan",
  siteTitle: "Uzair Khan — Full-Stack AI Engineer & Backend Developer",
  siteDescription:
    "Full-Stack AI Engineer and Backend Developer building secure REST APIs, caching layers, queue-based services, and multi-agent LLM applications.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://uzairk.vercel.app"),
  rolePrefix: "I'm a",
  primaryRole: "Full-Stack AI Engineer",
  roleConnector: "&",
  secondaryRole: "Backend Developer",
  availability: "Open to opportunities",
  avatar: {
    src: "/pfp.jpeg",
    alt: "Portrait illustration of Uzair Khan",
  },
  banner: {
    videoSrc: "/banner.mp4",
    posterSrc: "/banner-poster.jpg",
    alt: "Atmospheric animated banner backdrop",
  },
  aboutHeading: "about me.",
  aboutParagraphs: [
    [
      { text: "Hey, I'm " },
      { text: "Uzair", highlight: true },
      { text: ", a full-stack AI engineer who builds " },
      { text: "backend systems", highlight: true },
      {
        text: " that hold up beyond the demo. I work in Python and TypeScript, designing ",
      },
      { text: "secure REST APIs", highlight: true },
      { text: ", caching layers and queue-based services, and building " },
      { text: "multi-agent LLM applications", highlight: true },
      { text: " with LangGraph." },
    ],
    [
      { text: "I care about what it takes to run software: " },
      { text: "Docker", highlight: true },
      { text: ", " },
      { text: "AWS", highlight: true },
      {
        text: ", Nginx, CI/CD, load testing and observability. Currently a Backend Intern at ",
      },
      { text: "Jio", highlight: true },
      { text: "." },
    ],
  ] as RichSegment[][],
  actions: {
    contactLabel: "Get in touch",
    contactHref: "mailto:uzairworks7@gmail.com",
    resumeLabel: "View resume",
    resumeHref:
      "https://drive.google.com/file/d/1zAW5mJGe-5F1wge7sNxa0EoZObm8O1Ue/view",
  },
  email: "uzairworks7@gmail.com",
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Uzair-23",
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/uzair-khan231205",
      external: true,
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/uzair_twt",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:uzairworks7@gmail.com",
      external: false,
    },
  ] as SocialLink[],
  sections: {
    techStack: "Tech Stack",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    contactSubtitle:
      "Open to Full-Stack AI Engineer and Backend Engineer roles. Reach out directly by email or connect below.",
  },
};
