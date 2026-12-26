"use client";

import React from "react";
import { Code2 } from "lucide-react";
import { profile } from "@/content/profile";
import { stackItems } from "@/content/stack";
import { TechIcon } from "@/lib/tech-icons";
import { useAnimationSettings } from "@/components/providers";
import { SectionHeading } from "@/components/section-heading";

export function TechStack() {
  const { animationsEnabled } = useAnimationSettings();
  const isPaused = !animationsEnabled;

  return (
    <section aria-labelledby="tech-stack-heading" className="mt-12">
      <SectionHeading
        id="tech-stack-heading"
        icon={<Code2 size={20} strokeWidth={1.75} />}
        title={profile.sections.techStack}
      />

      <div
        className="marquee-container marquee-mask mt-5 overflow-hidden py-1"
        data-paused={isPaused ? "true" : "false"}
      >
        {animationsEnabled ? (
          <div className="marquee-track gap-2.5">
            {[0, 1].map((loopIdx) => (
              <div
                key={loopIdx}
                aria-hidden={loopIdx === 1}
                className="flex shrink-0 items-center gap-2.5 pr-2.5"
              >
                {stackItems.map((item) => (
                  <span
                    key={`${loopIdx}-${item.name}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text)]"
                  >
                    <TechIcon nameOrKey={item.iconKey} size={14} />
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {stackItems.map((item) => (
              <span
                key={item.name}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[13px] font-medium text-[var(--text)]"
              >
                <TechIcon nameOrKey={item.iconKey} size={14} />
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
