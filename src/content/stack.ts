export type TechCategory =
  "Languages" | "Backend" | "AI" | "Data" | "Frontend" | "DevOps";

export interface StackItem {
  name: string;
  category: TechCategory;
  iconKey: string;
}

export const stackItems: StackItem[] = [
  // Languages
  { name: "Python", category: "Languages", iconKey: "python" },
  { name: "TypeScript", category: "Languages", iconKey: "typescript" },
  { name: "JavaScript", category: "Languages", iconKey: "javascript" },
  // Backend
  { name: "Node.js", category: "Backend", iconKey: "nodedotjs" },
  { name: "Express.js", category: "Backend", iconKey: "express" },
  { name: "FastAPI", category: "Backend", iconKey: "fastapi" },
  { name: "REST APIs", category: "Backend", iconKey: "rest" },
  // AI
  { name: "LangGraph", category: "AI", iconKey: "langgraph" },
  { name: "LangChain", category: "AI", iconKey: "langchain" },
  { name: "Gemini", category: "AI", iconKey: "googlegemini" },
  { name: "Langfuse", category: "AI", iconKey: "langfuse" },
  // Data
  { name: "PostgreSQL", category: "Data", iconKey: "postgresql" },
  { name: "MongoDB", category: "Data", iconKey: "mongodb" },
  { name: "Redis", category: "Data", iconKey: "redis" },
  // Frontend
  { name: "React", category: "Frontend", iconKey: "react" },
  { name: "Next.js", category: "Frontend", iconKey: "nextdotjs" },
  { name: "Tailwind CSS", category: "Frontend", iconKey: "tailwindcss" },
  // DevOps
  { name: "Docker", category: "DevOps", iconKey: "docker" },
  { name: "AWS EC2", category: "DevOps", iconKey: "aws" },
  { name: "Nginx", category: "DevOps", iconKey: "nginx" },
  { name: "CI/CD", category: "DevOps", iconKey: "cicd" },
  { name: "Pytest", category: "DevOps", iconKey: "pytest" },
  { name: "Jest", category: "DevOps", iconKey: "jest" },
];
