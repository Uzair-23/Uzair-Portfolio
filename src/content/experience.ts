export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  /** TODO: Add bullet points once provided by Uzair. */
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Jio",
    role: "Backend Intern",
    period: "December 2026 – present",
    bullets: [],
  },
];
