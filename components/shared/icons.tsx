import {
  Bot,
  Calculator,
  CalendarCheck,
  ClipboardCheck,
  Code,
  Eye,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  ScanSearch,
  School,
  ShieldCheck,
  Star,
  Users,
  Vote,
  type LucideIcon
} from "lucide-react";
import type { SVGProps } from "react";

import type { ProjectIcon } from "@/data/projects";

export const projectIcons: Record<ProjectIcon, LucideIcon> = {
  code: Code,
  graduation: GraduationCap,
  bot: Bot,
  shield: ShieldCheck,
  clipboard: ClipboardCheck,
  eye: Eye,
  home: House,
  heart: HeartPulse,
  scan: ScanSearch,
  users: Users,
  vote: Vote,
  calculator: Calculator,
  calendar: CalendarCheck,
  star: Star,
  bank: Landmark,
  school: School
};

type P = SVGProps<SVGSVGElement>;

export const GithubIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

export const TelegramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M21.94 4.3 18.7 19.6c-.24 1.08-.88 1.35-1.79.84l-4.94-3.64-2.38 2.3c-.26.26-.48.48-.99.48l.35-5.03 9.15-8.27c.4-.35-.09-.55-.62-.2L6.17 13.2 1.3 11.68c-1.06-.33-1.08-1.06.22-1.57L20.55 2.8c.88-.33 1.65.2 1.39 1.5Z" />
  </svg>
);

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkedinIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.06c.53-.95 1.84-1.95 3.78-1.95 4.04 0 4.78 2.55 4.78 5.86v5.59h-4v-4.96c0-1.18-.02-2.7-1.7-2.7-1.7 0-1.95 1.28-1.95 2.61v5.05h-4v-11Z" />
  </svg>
);

export const UpworkIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M18.56 13.2c-1.03 0-2-.44-2.88-1.15l.21-1.01.01-.04c.19-1.07.8-2.88 2.66-2.88a2.54 2.54 0 0 1 0 5.08Zm0-7.63c-2.38 0-4.22 1.55-4.97 4.1a17.6 17.6 0 0 1-2.3-4.83H9.4v6.2a2.2 2.2 0 1 1-4.4 0v-6.2H3.1v6.2a4.1 4.1 0 1 0 8.2 0v-1.04c.43.9.97 1.8 1.6 2.6l-1.36 6.37h1.93l.98-4.62c.86.55 1.85.9 3.1.9a4.44 4.44 0 0 0 0-8.88Z" />
  </svg>
);
