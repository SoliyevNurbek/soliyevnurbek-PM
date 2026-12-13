"use client";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";

export function Skills() {
  const { t } = useSite();

  return (
    <section id="stack" className="container py-24 sm:py-32">
      <Reveal>
        <p className="eyebrow">{t.skills.eyebrow}</p>
        <h2 className="section-title mt-6 max-w-3xl">{t.skills.title}</h2>
      </Reveal>

      <div className="mt-16 divide-y divide-line border-y border-line">
        {t.skills.groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <div className="group grid gap-6 py-8 transition-colors duration-500 hover:bg-white/[0.015] md:grid-cols-[0.35fr_1fr] md:items-center">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-sm text-gold">0{i + 1}</span>
                <h3 className="font-display text-2xl text-ivory sm:text-3xl">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line px-4 py-2 text-sm text-ivory/80 transition-colors duration-300 hover:border-gold/50 hover:text-gold-2"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
