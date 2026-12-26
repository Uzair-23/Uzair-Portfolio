"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { profile } from "@/content/profile";
import { useAnimationSettings } from "@/components/providers";
import { SocialIcon } from "@/components/social-icons";

export function Hero() {
  const { animationsEnabled } = useAnimationSettings();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (animationsEnabled) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be blocked by browser policy; poster remains visible
        });
      }
    } else {
      video.pause();
    }
  }, [animationsEnabled]);

  return (
    <section id="top" aria-label="Introduction" className="pt-6 sm:pt-8">
      {/* Banner video */}
      <div className="relative aspect-[2.4/1] w-full overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)]">
        <video
          ref={videoRef}
          src={profile.banner.videoSrc}
          poster={profile.banner.posterSrc}
          autoPlay={animationsEnabled}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={profile.banner.alt}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Overlapping avatar + availability pill */}
      <div className="flex items-end justify-between gap-3 px-1">
        <div className="relative z-10 -mt-10 ml-3 h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] ring-4 ring-[var(--bg)] sm:-mt-12 sm:ml-4 sm:h-24 sm:w-24">
          <Image
            src={profile.avatar.src}
            alt={profile.avatar.alt}
            fill
            priority
            sizes="(max-width: 640px) 80px, 96px"
            className="object-cover"
          />
        </div>

        {/* Availability pill */}
        <div className="pb-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {animationsEnabled ? (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-75" />
              ) : null}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
            </span>
            <span className="whitespace-nowrap">{profile.availability}</span>
          </div>
        </div>
      </div>

      {/* Identity */}
      <div className="mt-5">
        <h1 className="font-serif-italic text-[32px] leading-[1.15] tracking-tight text-[var(--text)] sm:text-[36px]">
          {profile.name}
        </h1>

        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[15px] leading-relaxed text-[var(--muted)] sm:text-[16px]">
          <span>{profile.rolePrefix}</span>
          <span className="relative inline-flex items-center border border-[var(--accent)] bg-[var(--accent)]/10 px-2 py-0.5 font-medium text-[var(--text)]">
            <span
              aria-hidden="true"
              className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 border border-[var(--accent)] bg-[var(--bg)]"
            />
            <span
              aria-hidden="true"
              className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5 border border-[var(--accent)] bg-[var(--bg)]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 border border-[var(--accent)] bg-[var(--bg)]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 border border-[var(--accent)] bg-[var(--bg)]"
            />
            {profile.primaryRole}
          </span>
          <span>{profile.roleConnector}</span>
          <span className="font-semibold text-[var(--text)]">
            {profile.secondaryRole}
          </span>
        </p>
      </div>

      {/* About */}
      <div className="mt-6">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          {profile.aboutHeading}
        </h2>
        <div className="mt-2.5 space-y-3 text-[14px] leading-[1.7] text-[var(--muted)] sm:text-[15px]">
          {profile.aboutParagraphs.map((paragraph, pIndex) => (
            <p key={pIndex}>
              {paragraph.map((segment, sIndex) =>
                segment.highlight ? (
                  <span
                    key={sIndex}
                    className="font-medium text-[var(--text)] underline decoration-dashed decoration-[var(--muted)]/75 underline-offset-4"
                  >
                    {segment.text}
                  </span>
                ) : (
                  <React.Fragment key={sIndex}>{segment.text}</React.Fragment>
                )
              )}
            </p>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={profile.actions.contactHref}
          className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        >
          <span>{profile.actions.contactLabel}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </a>

        <a
          href={profile.actions.resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--muted)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <FileText size={15} aria-hidden="true" />
          <span>{profile.actions.resumeLabel}</span>
        </a>
      </div>

      {/* Social links */}
      <nav
        aria-label="Social links"
        className="mt-5 flex flex-wrap items-center gap-2"
      >
        {profile.socials.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target={social.external ? "_blank" : undefined}
            rel={social.external ? "noopener noreferrer" : undefined}
            aria-label={social.label}
            title={social.label}
            className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--bg)] px-3 text-[var(--muted)] transition-colors hover:border-[var(--accent)]/60 hover:from-[var(--accent)]/15 hover:to-[var(--surface)] hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <SocialIcon id={social.id} size={15} />
            <span className="text-xs font-medium">{social.label}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}
