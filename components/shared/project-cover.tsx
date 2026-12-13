import Image from "next/image";

import { projectIcons } from "@/components/shared/icons";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Generated "product shot" for a project: tinted stage + browser frame + icon. */
export function ProjectCover({ project, index, className }: { project: Project; index: number; className?: string }) {
  const Icon = projectIcons[project.icon];
  const [c1, c2] = project.tint;

  if (project.cover && project.device === "phone") {
    return (
      <div className={cn("relative isolate overflow-hidden rounded-[1.4rem] border border-line bg-ink-2", className)}>
        <Image
          src={project.cover}
          alt={`${project.name} — Nurbek Soliyev`}
          fill
          sizes="(min-width: 1024px) 40rem, 90vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-6 top-5 font-display text-sm text-ivory/70">{String(index + 1).padStart(2, "0")}</span>
        <span className="absolute right-6 top-5 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/70">{project.year}</span>
      </div>
    );
  }

  return (
    <div
      className={cn("relative isolate overflow-hidden rounded-[1.4rem] border border-line", className)}
      style={{ background: `radial-gradient(120% 90% at 80% 0%, ${c1}38, transparent 55%), linear-gradient(160deg, ${c2}, #0b0b0d 75%)` }}
    >
      <div
        className="absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage: `linear-gradient(${c1}40 1px, transparent 1px), linear-gradient(90deg, ${c1}40 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse at 70% 20%, black, transparent 75%)"
        }}
      />

      <span className="absolute left-6 top-5 font-display text-sm text-ivory/50">{String(index + 1).padStart(2, "0")}</span>
      <span className="absolute right-6 top-5 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/50">{project.year}</span>

      {/* browser frame */}
      <div className="absolute inset-x-[9%] bottom-0 top-[18%] overflow-hidden rounded-t-xl border border-white/10 bg-[#0d0d10]/85 shadow-[0_-20px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur transition-transform duration-700 group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="ml-3 h-4 flex-1 rounded-full bg-white/[0.04] px-3 text-[0.6rem] leading-4 text-white/30">
            {project.live ? project.live.replace("https://", "") : `github.com/${project.repo.split("github.com/")[1]}`}
          </span>
        </div>

        {project.cover ? (
          <Image
            src={project.cover}
            alt={`${project.name} — Nurbek Soliyev`}
            width={1200}
            height={750}
            sizes="(min-width: 1024px) 40rem, 90vw"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="relative flex h-full flex-col gap-4 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span
                className="flex size-11 items-center justify-center rounded-xl border border-white/10"
                style={{ background: `linear-gradient(135deg, ${c1}55, ${c1}10)`, color: c1 }}
              >
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg leading-tight text-ivory sm:text-xl">{project.name}</p>
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/35">{project.stack.slice(0, 3).join(" · ")}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[0.82, 0.56, 0.68].map((w, i) => (
                <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
                  <div className="h-1.5 w-8 rounded-full bg-white/10" />
                  <div className="mt-2.5 h-3 rounded-full" style={{ width: `${w * 100}%`, background: `${c1}${i === 0 ? "aa" : "55"}` }} />
                </div>
              ))}
            </div>
            <div className="relative flex-1 overflow-hidden rounded-lg border border-white/5 bg-white/[0.02]">
              <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id={`g-${project.slug}`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={c1} stopOpacity="0.45" />
                    <stop offset="100%" stopColor={c1} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 80 C40 70 60 40 100 48 S160 20 200 30 S260 10 300 14 L300 100 L0 100Z" fill={`url(#g-${project.slug})`} />
                <path d="M0 80 C40 70 60 40 100 48 S160 20 200 30 S260 10 300 14" fill="none" stroke={c1} strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
