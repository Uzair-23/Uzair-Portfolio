"use client";

import React, { useState } from "react";
import { Check, Copy, FileText, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/components/section-heading";
import { SocialIcon } from "@/components/social-icons";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-12 scroll-mt-8 border-t border-[var(--border)] pt-10 pb-28 sm:pb-32"
    >
      <SectionHeading
        id="contact-heading"
        icon={<Mail size={20} strokeWidth={1.75} />}
        title={profile.sections.contact}
      />

      <p className="mt-3 text-[14px] leading-relaxed text-[var(--muted)] sm:text-[15px]">
        {profile.sections.contactSubtitle}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--muted)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Mail size={14} aria-hidden="true" className="text-[var(--muted)]" />
          <span>{profile.email}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy email address"
          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--muted)]/60 hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {copied ? (
            <>
              <Check
                size={13}
                aria-hidden="true"
                className="text-[var(--success)]"
              />
              <span className="text-[var(--text)]">Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>

        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${profile.email} to clipboard` : ""}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {profile.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              title={social.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--bg)] text-[var(--muted)] transition-colors hover:border-[var(--accent)]/60 hover:from-[var(--accent)]/15 hover:to-[var(--surface)] hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <SocialIcon id={social.id} size={15} />
            </a>
          ))}
        </div>

        <a
          href={profile.actions.resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] underline decoration-dashed decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[6px]"
        >
          <FileText size={14} aria-hidden="true" />
          <span>{profile.actions.resumeLabel}</span>
        </a>
      </div>
    </footer>
  );
}
