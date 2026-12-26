import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProjectBySlug, projects } from "@/content/projects";
import { TechIcon } from "@/lib/tech-icons";
import { SocialIcon } from "@/components/social-icons";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: project.title,
      description: project.subtitle,
      images: [{ url: project.cover, width: 640, height: 360 }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-[680px] px-4 pt-8 pb-24"
    >
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[6px]"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to projects</span>
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-serif-italic text-[32px] leading-tight text-[var(--text)] sm:text-[38px]">
            {project.title}
          </h1>
          {project.status ? (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                project.status === "working"
                  ? "border-[var(--success)]/35 bg-[var(--success)]/10 text-[var(--success)]"
                  : "border-[var(--building)]/35 bg-[var(--building)]/10 text-[var(--building)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  project.status === "working"
                    ? "bg-[var(--success)]"
                    : "bg-[var(--building)]"
                }`}
              />
              <span>
                {project.status === "working" ? "Working" : "Building"}
              </span>
            </span>
          ) : null}
        </div>

        <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)] sm:text-[16px]">
          {project.subtitle}
        </p>

        {hasLinks ? (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--muted)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <SocialIcon id="github" size={15} />
                <span>Source code</span>
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--accent)] px-3.5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live demo</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-[var(--border)] bg-[#f8f9fa]">
        <Image
          src={project.cover}
          alt={`${project.title} architecture diagram`}
          fill
          priority
          sizes="(max-width: 680px) 100vw, 648px"
          className="object-cover"
        />
      </div>

      <div className="mt-10 space-y-9">
        {/* Problem */}
        <section aria-labelledby="problem-heading">
          <h2
            id="problem-heading"
            className="font-serif-italic text-[24px] text-[var(--text)]"
          >
            Problem
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--muted)]">
            {project.problem}
          </p>
        </section>

        {/* Architecture */}
        <section aria-labelledby="architecture-heading">
          <h2
            id="architecture-heading"
            className="font-serif-italic text-[24px] text-[var(--text)]"
          >
            Architecture
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--muted)]">
            {project.architectureSummary}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.architectureNodes.map((node, index) => (
              <div
                key={node.id}
                className="flex items-start justify-between gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--surface)]/60 p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[11px] font-medium text-[var(--muted)] tabular-nums">
                      {index + 1}
                    </span>
                    <p className="truncate text-sm font-medium text-[var(--text)]">
                      {node.label}
                    </p>
                  </div>
                  <p className="mt-1 pl-7 text-xs text-[var(--muted)]">
                    {node.detail}
                  </p>
                </div>
                {index < project.architectureNodes.length - 1 ? (
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="mt-1 hidden shrink-0 text-[var(--muted)] sm:block"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* Key Decisions */}
        <section aria-labelledby="decisions-heading">
          <h2
            id="decisions-heading"
            className="font-serif-italic text-[24px] text-[var(--text)]"
          >
            Key Decisions
          </h2>
          <ul className="mt-2.5 space-y-2.5 text-[14.5px] leading-[1.65] text-[var(--muted)]">
            {project.keyDecisions.map((decision, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                />
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Results */}
        <section aria-labelledby="results-heading">
          <h2
            id="results-heading"
            className="font-serif-italic text-[24px] text-[var(--text)]"
          >
            Results
          </h2>
          <ul className="mt-2.5 space-y-2.5 text-[14.5px] leading-[1.65] text-[var(--muted)]">
            {project.results.map((result, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--success)]"
                />
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Stack */}
        <section aria-labelledby="stack-heading">
          <h2
            id="stack-heading"
            className="font-serif-italic text-[24px] text-[var(--text)]"
          >
            Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text)]"
              >
                <TechIcon nameOrKey={tag} size={13} />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Links */}
        {hasLinks ? (
          <section aria-labelledby="links-heading">
            <h2
              id="links-heading"
              className="font-serif-italic text-[24px] text-[var(--text)]"
            >
              Links
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--muted)]/60"
                >
                  <SocialIcon id="github" size={15} />
                  <span>GitHub Repository</span>
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--accent)] px-3.5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Live Deployment</span>
                </a>
              ) : null}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
