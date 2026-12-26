import React from "react";

interface SectionHeadingProps {
  id?: string;
  icon: React.ReactNode;
  title: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeading({
  id,
  icon,
  title,
  rightSlot,
}: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2
        id={id}
        className="flex items-center gap-2.5 text-[28px] leading-tight text-[var(--text)] font-serif-italic scroll-mt-8"
      >
        <span className="text-[var(--muted)]" aria-hidden="true">
          {icon}
        </span>
        <span>{title}</span>
      </h2>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
