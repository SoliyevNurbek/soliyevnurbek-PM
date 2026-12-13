"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { GithubIcon, projectIcons } from "@/components/shared/icons";
import { ProjectCover } from "@/components/shared/project-cover";
import { Reveal } from "@/components/shared/reveal";
import { SafeLink } from "@/components/shared/safe-link";
import { profile } from "@/data/content";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Work() {
  const { t, locale } = useSite();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="container py-24 sm:py-32">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <Reveal>
          <p className="eyebrow">{t.work.eyebrow}</p>
          <h2 className="section-title mt-6 max-w-3xl">{t.work.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-base leading-8 text-stone lg:text-right">{t.work.lead}</p>
        </Reveal>
      </div>

      <div className="mt-20 space-y-24 sm:space-y-32">
        {featured.map((p, i) => {
          const tx = p.text[locale];
          const flip = i % 2 === 1;
          return (
            <article key={p.slug} className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal direction={flip ? "left" : "right"} className={cn(flip && "lg:order-2")}>
                <SafeLink href={p.live ?? p.repo} className="block" >
                  <motion.div whileHover={{ scale: 1.015 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                    <ProjectCover project={p} index={i} className="aspect-[16/11]" />
                  </motion.div>
                </SafeLink>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="text-[0.7rem] uppercase tracking-[0.28em] text-gold">{tx.kind}</p>
                <h3 className="mt-4 font-display text-4xl text-ivory sm:text-5xl">{p.name}</h3>
                <p className="mt-5 text-base leading-8 text-stone">{tx.summary}</p>
                <ul className="mt-6 space-y-3">
                  {tx.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm leading-6 text-ivory/85">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <SafeLink href={p.repo} className="btn-ghost !py-3">
                    <GithubIcon className="size-4" />
                    {t.work.repo}
                  </SafeLink>
                  {p.live && (
                    <SafeLink href={p.live} className="btn-gold !py-3">
                      {t.work.live}
                      <ArrowUpRight className="size-4" />
                    </SafeLink>
                  )}
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>

      {/* more */}
      <div className="mt-32">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-line pb-8 sm:flex-row sm:items-end">
          <h3 className="font-display text-3xl text-ivory sm:text-4xl">{t.work.more}</h3>
          <SafeLink href={profile.github} className="inline-flex items-center gap-2 text-sm text-gold transition-colors hover:text-gold-2">
            {t.work.allRepos}
            <ArrowUpRight className="size-4" />
          </SafeLink>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p, i) => {
            const Icon = projectIcons[p.icon];
            const tx = p.text[locale];
            return (
              <Reveal key={p.slug} delay={(i % 3) * 0.06} className="bg-ink">
                <SafeLink
                  href={p.live ?? p.repo}
                  className="group relative flex h-full flex-col bg-ink p-7 transition-colors duration-500 hover:bg-ink-2"
                >
                  {p.cover && (
                    <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-xl border border-line bg-ink-2">
                      <Image
                        src={p.cover}
                        alt={`${p.name} — Nurbek Soliyev`}
                        fill
                        sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between">
                    <span
                      className="flex size-11 items-center justify-center rounded-xl border border-line"
                      style={{ color: p.tint[0], background: `${p.tint[0]}12` }}
                    >
                      <Icon className="size-5" />
                    </span>
                    <ArrowUpRight className="size-5 text-stone-2 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </div>
                  <p className="mt-6 text-[0.65rem] uppercase tracking-[0.25em] text-stone-2">{tx.kind}</p>
                  <h4 className="mt-2 font-display text-2xl text-ivory">{p.name}</h4>
                  <p className="mt-3 flex-1 text-sm leading-6 text-stone">{tx.summary}</p>
                  <p className="mt-5 text-xs text-stone-2">{p.stack.join(" · ")}</p>
                </SafeLink>
              </Reveal>
            );
          })}
          <div className="relative overflow-hidden bg-ink sm:col-span-2">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_100%_100%,rgba(212,179,115,0.16),transparent_70%)]" />
            <div className="relative flex h-full flex-col justify-between gap-8 p-7 sm:p-9">
              <p className="font-display text-3xl leading-tight text-ivory sm:text-4xl">
                85+ <span className="italic text-gold-gradient">repository</span>
                <br />
                GitHub
              </p>
              <div className="flex flex-wrap gap-3">
                <SafeLink href={profile.github} className="btn-gold !py-3">
                  <GithubIcon className="size-4" />
                  SoliyevNurbek
                </SafeLink>
                <SafeLink href={profile.github2} className="btn-ghost !py-3">
                  <GithubIcon className="size-4" />
                  itcoder4243-sketch
                </SafeLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
