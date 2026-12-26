import React from "react";
import { Briefcase } from "lucide-react";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mt-12 scroll-mt-8"
    >
      <SectionHeading
        id="experience-heading"
        icon={<Briefcase size={20} strokeWidth={1.75} />}
        title={profile.sections.experience}
      />

      <div className="mt-5 ml-2.5 border-l border-[var(--border)] pl-5">
        {experience.map((item) => (
          <div key={`${item.company}-${item.role}`} className="relative py-1">
            <span
              aria-hidden="true"
              className="absolute top-2.5 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div>
                <h3 className="text-[15px] font-semibold text-[var(--text)]">
                  {item.role}
                </h3>
                <p className="text-sm text-[var(--muted)]">{item.company}</p>
              </div>
              <p className="text-xs text-[var(--muted)] tabular-nums">
                {item.period}
              </p>
            </div>

            {item.bullets.length > 0 ? (
              <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-[var(--muted)]">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--muted)]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
