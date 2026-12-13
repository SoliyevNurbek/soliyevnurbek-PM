"use client";

import { Bot, BrainCircuit, GraduationCap, Layers } from "lucide-react";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";

const icons = [BrainCircuit, Layers, Bot, GraduationCap];

export function Services() {
  const { t } = useSite();

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-2/70 to-transparent" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 className="section-title mt-6 max-w-3xl">{t.services.title}</h2>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {t.services.items.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="panel group h-full overflow-hidden p-8 transition-colors duration-500 hover:border-gold/40 sm:p-10">
                  <div className="absolute -right-16 -top-16 size-48 rounded-full bg-gold/0 blur-3xl transition-colors duration-700 group-hover:bg-gold/15" />
                  <div className="flex items-start justify-between">
                    <span className="flex size-14 items-center justify-center rounded-2xl border border-gold/30 bg-gold/[0.06] text-gold">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-display text-5xl text-white/[0.06]">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl text-ivory sm:text-3xl">{s.title}</h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-stone">{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24">
          <Reveal>
            <p className="eyebrow">{t.process.eyebrow}</p>
            <h3 className="mt-6 font-display text-3xl text-ivory sm:text-4xl">{t.process.title}</h3>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="relative border-t border-gold/30 pt-6">
                  <span className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-gold shadow-[0_0_20px_rgba(212,179,115,0.8)]" />
                  <p className="font-display text-sm text-gold">0{i + 1}</p>
                  <p className="mt-3 font-display text-2xl text-ivory">{s.title}</p>
                  <p className="mt-2 text-sm leading-6 text-stone">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
