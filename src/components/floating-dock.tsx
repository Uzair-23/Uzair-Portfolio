"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import {
  Briefcase,
  FileText,
  Folder,
  Home,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { profile } from "@/content/profile";
import { useAnimationSettings, useMounted } from "@/components/providers";

interface DockItem {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  icon: React.ReactNode;
  sectionId?: string;
}

export function FloatingDock() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const { animationsEnabled } = useAnimationSettings();
  const [activeSection, setActiveSection] = useState<string>("top");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["top", "projects", "experience", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isDark = !mounted || resolvedTheme === "dark";

  const items: DockItem[] = [
    {
      id: "home",
      label: "Home",
      href: "/#top",
      sectionId: "top",
      icon: <Home size={16} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      id: "projects",
      label: "Projects",
      href: "/#projects",
      sectionId: "projects",
      icon: <Folder size={16} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      id: "experience",
      label: "Experience",
      href: "/#experience",
      sectionId: "experience",
      icon: <Briefcase size={16} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      id: "resume",
      label: "Resume",
      href: profile.actions.resumeHref,
      external: true,
      icon: <FileText size={16} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      id: "contact",
      label: "Contact",
      href: "/#contact",
      sectionId: "contact",
      icon: <Mail size={16} strokeWidth={1.75} aria-hidden="true" />,
    },
  ];

  const isItemActive = (item: DockItem) => {
    if (pathname.startsWith("/projects/") && item.id === "projects") {
      return true;
    }
    if (pathname === "/" && item.sectionId) {
      return activeSection === item.sectionId;
    }
    return false;
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[calc(1rem+env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick navigation dock"
    >
      <nav
        aria-label="Floating dock"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-2 py-1.5 backdrop-blur-md"
      >
        {items.map((item) => {
          const active = isItemActive(item);
          const hovered = hoveredId === item.id;
          const scale = animationsEnabled && hovered ? 1.16 : 1;

          const sharedClassName = `group relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
            active
              ? "bg-[var(--bg)] text-[var(--text)] ring-1 ring-[var(--border)]"
              : "text-[var(--muted)] hover:bg-[var(--bg)]/70 hover:text-[var(--text)]"
          }`;

          const inner = (
            <motion.span
              animate={{ scale }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="inline-flex items-center justify-center"
            >
              {item.icon}
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-[var(--text)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {item.label}
              </span>
            </motion.span>
          );

          if (item.external && item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={sharedClassName}
              >
                {inner}
              </a>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href ?? "/"}
              aria-label={item.label}
              aria-current={active ? "location" : undefined}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={sharedClassName}
            >
              {inner}
            </Link>
          );
        })}

        <span
          aria-hidden="true"
          className="mx-0.5 h-5 w-px bg-[var(--border)]"
        />

        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          onMouseEnter={() => setHoveredId("theme")}
          onMouseLeave={() => setHoveredId(null)}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--bg)]/70 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <motion.span
            animate={{
              scale: animationsEnabled && hoveredId === "theme" ? 1.16 : 1,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="inline-flex items-center justify-center"
          >
            {isDark ? (
              <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-[var(--text)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {isDark ? "Light mode" : "Dark mode"}
            </span>
          </motion.span>
        </button>
      </nav>
    </div>
  );
}
