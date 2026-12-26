"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Folder, LayoutGrid, List } from "lucide-react";
import { profile } from "@/content/profile";
import { projects, type ProjectItem } from "@/content/projects";
import { TechIcon } from "@/lib/tech-icons";
import { SectionHeading } from "@/components/section-heading";

type ViewMode = "grid" | "list";

const MAX_VISIBLE_ICONS = 3;

function StatusBadge({ status }: { status?: ProjectItem["status"] }) {
  if (!status) return null;
  const isWorking = status === "working";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
        isWorking
          ? "border-[var(--success)]/35 bg-[var(--success)]/10 text-[var(--success)]"
          : "border-[var(--building)]/35 bg-[var(--building)]/10 text-[var(--building)]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          isWorking ? "bg-[var(--success)]" : "bg-[var(--building)]"
        }`}
      />
      <span>{isWorking ? "Working" : "Building"}</span>
    </span>
  );
}

function TechAvatarStack({ tags }: { tags: string[] }) {
  const visible = tags.slice(0, MAX_VISIBLE_ICONS);
  const remaining = tags.length - visible.length;

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center -space-x-1.5">
        {visible.map((tag) => (
          <span
            key={tag}
            title={tag}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]"
          >
            <TechIcon nameOrKey={tag} size={12} />
          </span>
        ))}
      </div>
      {remaining > 0 ? (
        <span className="text-xs text-[var(--muted)] tabular-nums">
          +{remaining} more
        </span>
      ) : null}
    </div>
  );
}

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mt-12 scroll-mt-8"
    >
      <SectionHeading
        id="projects-heading"
        icon={<Folder size={20} strokeWidth={1.75} />}
        title={profile.sections.projects}
        rightSlot={
          <div
            role="group"
            aria-label="Project layout view"
            className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              aria-label="List view"
              title="List view"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                viewMode === "list"
                  ? "bg-[var(--bg)] text-[var(--text)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              <List size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              title="Grid view"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-[6px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                viewMode === "grid"
                  ? "bg-[var(--bg)] text-[var(--text)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              <LayoutGrid size={14} aria-hidden="true" />
            </button>
          </div>
        }
      />

      <div
        className={`mt-5 grid gap-4 ${
          viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className={`group flex overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)]/55 transition-colors hover:border-[var(--muted)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              viewMode === "list"
                ? "flex-col sm:flex-row sm:items-stretch"
                : "flex-col"
            }`}
          >
            <div
              className={`relative overflow-hidden border-[var(--border)] bg-[#f8f9fa] ${
                viewMode === "list"
                  ? "aspect-[16/9] w-full border-b sm:w-52 sm:shrink-0 sm:border-r sm:border-b-0"
                  : "aspect-[16/9] w-full border-b"
              }`}
            >
              <Image
                src={project.cover}
                alt={`${project.title} architecture cover`}
                fill
                loading="lazy"
                sizes={
                  viewMode === "list"
                    ? "(max-width: 640px) 100vw, 208px"
                    : "(max-width: 640px) 100vw, 330px"
                }
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif-italic text-[21px] leading-snug text-[var(--text)]">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]"
                  />
                </div>
                <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--muted)]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <TechAvatarStack tags={project.tags} />
                <StatusBadge status={project.status} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
