"use client";

import Image from "next/image";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";

const stack = [
  "Python", "Next.js", "Laravel", "Django", "FastAPI", "React", "TypeScript", "PostgreSQL",
  "Docker", "PyTorch", "OpenCV", "LLM", "Telegram Mini App", "Redis", "Node.js", "Tailwind"
];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-12">
        {[...stack, ...stack].map((s, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-2xl italic text-stone-2 sm:text-3xl">
            {s}
            <span className="text-gold/60 not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const { t } = useSite();

  return (
    <section id="about" className="container py-24 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 className="section-title mt-6">{t.about.title}</h2>
          <div className="mt-10 flex items-center gap-5">
            <div className="relative size-20 overflow-hidden rounded-full border border-gold/40">
              <Image src="/avatar.jpg" alt="Nurbek Soliyev" fill sizes="80px" className="object-cover" />
            </div>
            <div>
              <p className="font-display text-xl text-ivory">Nurbek Soliyev</p>
              <p className="text-sm text-stone">{t.hero.role}</p>
            </div>
          </div>
        </Reveal>

        <div>
          {t.about.body.map((p, i) => (
            <Reveal key={i} delay={0.08 * i}>
              <p className={i === 0 ? "text-xl leading-9 text-ivory/90 sm:text-2xl sm:leading-10" : "mt-6 text-base leading-8 text-stone"}>
                {p}
              </p>
            </Reveal>
          ))}

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {t.about.facts.map((f, i) => (
              <Reveal key={f.label} delay={0.1 + i * 0.08}>
                <div className="panel h-full p-6">
                  <p className="text-[0.65rem] uppercase tracking-[0.25em] text-gold">{f.label}</p>
                  <p className="mt-4 font-display text-xl leading-snug text-ivory">{f.value}</p>
                  <p className="mt-2 text-sm text-stone">{f.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
