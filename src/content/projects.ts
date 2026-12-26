export type ProjectStatus = "working" | "building";

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  cover: string;
  /** TODO: Set to "working" or "building" once confirmed by Uzair. */
  status?: ProjectStatus;
  /** TODO: Add repository URL when ready. */
  githubUrl: string;
  /** TODO: Add live demo URL when ready. */
  liveUrl: string;
  problem: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  keyDecisions: string[];
  results: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: "agentic-sre",
    title: "Agentic SRE",
    subtitle: "Multi-agent autonomous incident response platform",
    summary:
      "Multi-agent orchestration pipeline with LangGraph, FastAPI, and React featuring human-in-the-loop approval gates, risk classifiers, and a Pytest CI/CD evaluation harness.",
    tags: [
      "Python",
      "React",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Groq API",
      "Langfuse",
      "Docker",
      "Pytest",
      "CI/CD",
    ],
    cover: "/projects/agentic-sre.svg",
    status: undefined,
    githubUrl: "",
    liveUrl: "",
    problem:
      "DevOps incident investigation and mitigation require coordinating diagnostics across multiple steps while preventing autonomous agents from executing high-risk actions without human oversight.",
    architectureSummary:
      "A LangGraph multi-agent pipeline served over FastAPI with a React interface, guarded by risk classification and human-in-the-loop gates, traced with self-hosted Langfuse and validated by a Pytest evaluation harness in CI/CD.",
    architectureNodes: [
      {
        id: "ui",
        label: "React & FastAPI",
        detail: "API and operator console",
      },
      {
        id: "orchestrator",
        label: "LangGraph Pipeline",
        detail: "Multi-agent orchestration",
      },
      {
        id: "gate",
        label: "Risk Classifier & HITL",
        detail: "Intercepts high-risk actions",
      },
      {
        id: "eval",
        label: "Langfuse & Pytest CI",
        detail: "Tracing + 75% accuracy gate",
      },
    ],
    keyDecisions: [
      "Built a multi-agent orchestration pipeline with LangGraph, FastAPI and React.",
      "Added human-in-the-loop approval gates and risk classifiers that intercept high-risk actions before execution.",
      "Built a Pytest evaluation harness that blocks CI/CD if diagnostic accuracy drops below 75%, paired with self-hosted Langfuse tracing.",
    ],
    results: [
      "Cut simulated DevOps investigation and mitigation from minutes to seconds.",
      "Enforced a 75% minimum diagnostic accuracy threshold in CI/CD via the Pytest evaluation harness.",
      "Captured end-to-end execution traces in self-hosted Langfuse with pre-execution interception for high-risk actions.",
    ],
  },
  {
    slug: "agentic-swe-teammate",
    title: "Agentic Software Engineering Teammate",
    subtitle:
      "Turns GitHub issues into tested draft pull requests with human approval",
    summary:
      "Reads GitHub issues, locates root causes, proposes plans, writes code in isolated non-root Docker sandboxes, runs pytest, and opens draft PRs with pause-and-resume approval.",
    tags: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "LangGraph",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Celery",
    ],
    cover: "/projects/agentic-swe-teammate.svg",
    status: undefined,
    githubUrl: "",
    liveUrl: "",
    problem:
      "Turning GitHub issues into verified pull requests requires targeted codebase understanding, safe isolated test execution, strict token budgets, and explicit human sign-off before editing code or opening a PR.",
    architectureSummary:
      "Verified GitHub App webhooks trigger a Celery/Redis-backed FastAPI service running a LangGraph workflow with PostgreSQL checkpoints, streaming live logs over SSE to a Next.js dashboard and executing generated code inside network-disabled non-root Docker containers.",
    architectureNodes: [
      {
        id: "github",
        label: "GitHub App",
        detail: "Verified webhooks & draft PRs",
      },
      {
        id: "workflow",
        label: "LangGraph + PostgreSQL",
        detail: "Checkpointed pause/resume",
      },
      {
        id: "sandbox",
        label: "Docker Sandbox",
        detail: "Non-root, no network, pytest",
      },
      {
        id: "dashboard",
        label: "Next.js + FastAPI SSE",
        detail: "Celery/Redis live progress",
      },
    ],
    keyDecisions: [
      "Pause-and-resume workflow on LangGraph with PostgreSQL checkpoints: approval before editing code or opening a PR, and up to 2 scoped self-repairs on test failure.",
      "Runs generated code in non-root Docker containers with no network, path and command allowlists, and pre-push secret scanning.",
      "Central LLM router with per-task token budgets, rate-limit handling and Pydantic outputs; targeted code search instead of sending whole repos.",
      "Least-privilege GitHub App with verified webhooks, short-lived in-memory tokens and idempotent draft-PR creation.",
    ],
    results: [
      "Automates issue reading, root-cause search, planning, code generation, pytest verification, diff review, and draft PR creation without ever auto-merging or deploying.",
      "Streams real-time progress and logs from FastAPI, Celery, and Redis to the Next.js dashboard over SSE.",
    ],
  },
  {
    slug: "multi-tenant-llm-gateway",
    title: "Multi-Tenant LLM API Gateway",
    subtitle: "Backend system design",
    summary:
      "Multi-tenant gateway for Groq and Gemini featuring JWT/API-key auth, RBAC, distributed Redis rate limiting, SHA-256 response caching, and Nginx load balancing on AWS EC2.",
    tags: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS EC2",
      "Nginx",
      "BullMQ",
      "React",
    ],
    cover: "/projects/multi-tenant-llm-gateway.svg",
    status: undefined,
    githubUrl: "",
    liveUrl: "",
    problem:
      "Serving multiple tenants over upstream LLM providers like Groq and Gemini requires strict tenant isolation, consistent distributed rate limiting under concurrency, response caching, and fault-tolerant routing.",
    architectureSummary:
      "Nginx on AWS EC2 fronts 3 Dockerized Node.js/Express TypeScript gateway services backed by MongoDB, BullMQ, and Redis for distributed rate limiting, SHA-256 caching, and circuit breaking before routing to Groq and Gemini.",
    architectureNodes: [
      {
        id: "edge",
        label: "Nginx on AWS EC2",
        detail: "Reverse proxy & load balancer",
      },
      {
        id: "gateway",
        label: "3x Dockerized Gateway",
        detail: "JWT/API-key auth & RBAC",
      },
      {
        id: "redis",
        label: "Redis + MongoDB + BullMQ",
        detail: "Rate limit, SHA-256 cache, CB",
      },
      {
        id: "upstream",
        label: "Groq & Gemini",
        detail: "Multi-provider LLM upstreams",
      },
    ],
    keyDecisions: [
      "Enforced JWT/API-key auth, RBAC, and tenant isolation across all layers.",
      "Implemented a distributed Redis rate limiter, SHA-256 response cache, and Redis circuit breaker.",
      "Deployed 3 Dockerized services behind Nginx on AWS EC2 with asynchronous BullMQ job handling.",
    ],
    results: [
      "65% fewer upstream LLM calls with sub-12ms SHA-256 cache hits.",
      "Zero rate-limit bypasses at 500 concurrent requests across 10 load tests.",
      "Load-tested to 340 req/s at p99 118ms latency with 87% Jest/Supertest coverage.",
    ],
  },
  {
    slug: "cryptopulse",
    title: "CryptoPulse",
    subtitle: "Real-time crypto analytics platform (MERN)",
    summary:
      "Top-100 crypto analytics dashboard with candlestick charts (SMA/RSI), 14 authenticated REST endpoints, tiered proxy caching, and verified-stats Groq market summaries.",
    tags: [
      "Node.js",
      "Express.js",
      "React",
      "MongoDB",
      "JWT",
      "node-cache",
      "CoinGecko API",
      "Groq API",
      "Tailwind CSS",
    ],
    cover: "/projects/cryptopulse.svg",
    status: undefined,
    githubUrl: "",
    liveUrl: "",
    problem:
      "Delivering real-time analytics across the top 100 cryptocurrencies without exposing third-party API keys or exhausting upstream rate limits requires authenticated backend proxying and tiered caching.",
    architectureSummary:
      "A React + Tailwind CSS client communicates with 14 JWT-authenticated Express.js REST endpoints backed by MongoDB and a tiered node-cache proxy with stale-while-revalidate fallback in front of CoinGecko API and Groq API.",
    architectureNodes: [
      {
        id: "client",
        label: "React + Tailwind UI",
        detail: "Candlesticks, SMA/RSI, 7 currencies",
      },
      {
        id: "api",
        label: "Express.js (14 REST APIs)",
        detail: "JWT + bcrypt, watchlists & alerts",
      },
      {
        id: "cache",
        label: "node-cache Proxy + MongoDB",
        detail: "60s market / 5m chart + SWR",
      },
      {
        id: "providers",
        label: "CoinGecko & Groq API",
        detail: "Market feeds & verified summaries",
      },
    ],
    keyDecisions: [
      "Built 14 REST endpoints with JWT auth and bcrypt, plus watchlists and one-shot price alerts.",
      "Implemented a backend proxy with tiered caching (60s market, 5m chart) and stale-while-revalidate fallback, keeping API keys off the client.",
      "Constrained Groq market summary prompts strictly to verified stats.",
    ],
    results: [
      "Covers the top 100 coins with live prices, candlestick charts (SMA/RSI), multi-coin comparison, 7 currencies, and a 45s refresh cadence.",
      "Keeps external API keys off the client while serving resilient cached market data.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
