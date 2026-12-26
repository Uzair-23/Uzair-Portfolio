import React from "react";
import {
  siCelery,
  siDocker,
  siExpress,
  siFastapi,
  siGithubactions,
  siGooglegemini,
  siJavascript,
  siJest,
  siJsonwebtokens,
  siLangchain,
  siLanggraph,
  siMongodb,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPytest,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import {
  Activity,
  Cloud,
  Coins,
  Cpu,
  Database,
  Layers,
  Webhook,
} from "lucide-react";

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  python: siPython,
  typescript: siTypescript,
  javascript: siJavascript,
  nodedotjs: siNodedotjs,
  express: siExpress,
  fastapi: siFastapi,
  celery: siCelery,
  langchain: siLangchain,
  langgraph: siLanggraph,
  googlegemini: siGooglegemini,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  redis: siRedis,
  react: siReact,
  nextdotjs: siNextdotjs,
  tailwindcss: siTailwindcss,
  docker: siDocker,
  nginx: siNginx,
  cicd: siGithubactions,
  pytest: siPytest,
  jest: siJest,
  jwt: siJsonwebtokens,
};

const TAG_TO_KEY: Record<string, string> = {
  Python: "python",
  TypeScript: "typescript",
  JavaScript: "javascript",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  FastAPI: "fastapi",
  "REST APIs": "rest",
  Celery: "celery",
  BullMQ: "bullmq",
  LangGraph: "langgraph",
  LangChain: "langchain",
  "Groq API": "groq",
  Gemini: "googlegemini",
  Langfuse: "langfuse",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  Redis: "redis",
  React: "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwindcss",
  Docker: "docker",
  "AWS EC2": "aws",
  Nginx: "nginx",
  "CI/CD": "cicd",
  Pytest: "pytest",
  Jest: "jest",
  JWT: "jwt",
  "node-cache": "nodecache",
  "CoinGecko API": "coingecko",
};

// Brand hex colors that are near-black need currentColor so they stay legible in dark mode
const MONOCHROME_KEYS = new Set(["express", "nextdotjs", "jwt"]);

interface TechIconProps {
  nameOrKey: string;
  size?: number;
  className?: string;
}

export function TechIcon({
  nameOrKey,
  size = 14,
  className = "",
}: TechIconProps) {
  const key = TAG_TO_KEY[nameOrKey] ?? nameOrKey.toLowerCase();
  const simpleIcon = SIMPLE_ICON_MAP[key];

  if (simpleIcon) {
    const isMonochrome = MONOCHROME_KEYS.has(key);
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill={isMonochrome ? "currentColor" : `#${simpleIcon.hex}`}
      >
        <path d={simpleIcon.path} />
      </svg>
    );
  }

  const iconProps = {
    size,
    className,
    "aria-hidden": true as const,
  };

  switch (key) {
    case "rest":
      return <Webhook {...iconProps} className={`text-sky-400 ${className}`} />;
    case "bullmq":
      return <Layers {...iconProps} className={`text-rose-400 ${className}`} />;
    case "groq":
      return <Cpu {...iconProps} className={`text-orange-400 ${className}`} />;
    case "langfuse":
      return (
        <Activity {...iconProps} className={`text-indigo-400 ${className}`} />
      );
    case "aws":
      return <Cloud {...iconProps} className={`text-amber-400 ${className}`} />;
    case "nodecache":
      return (
        <Database {...iconProps} className={`text-emerald-400 ${className}`} />
      );
    case "coingecko":
      return <Coins {...iconProps} className={`text-lime-400 ${className}`} />;
    default:
      return <Cpu {...iconProps} />;
  }
}
