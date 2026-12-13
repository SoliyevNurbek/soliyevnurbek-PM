"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { useSite } from "@/components/providers/site-provider";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useSite();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-28 sm:pt-32">
      {/* ambient light */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-10%] size-[46rem] rounded-full bg-gold/[0.08] blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(244,239,228,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,228,.5) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage: "radial-gradient(ellipse at 60% 30%, black 10%, transparent 70%)"
          }}
        />
      </div>

      <div className="container grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
        <motion.div style={{ y: textY }} className="pb-16 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2 pr-4 text-xs text-stone"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {t.hero.status}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.25 }}
            className="eyebrow mb-6"
          >
            {t.hero.kicker}
          </motion.p>

          <h1 className="font-display text-[2.9rem] leading-[1.02] text-ivory sm:text-7xl lg:text-[5.6rem]">
            <span className="sr-only">Nurbek Soliyev — </span>
            {[t.hero.titleA, t.hero.titleB, t.hero.titleC].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={i === 1 ? "block italic text-gold-gradient" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.35 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.8 }}
            className="mt-8 max-w-xl text-base leading-8 text-stone sm:text-lg"
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.95 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#work" className="btn-gold">
              {t.hero.primary}
              <ArrowDownRight className="size-4" />
            </a>
            <a href="#contact" className="btn-ghost">
              {t.hero.secondary}
              <ArrowUpRight className="size-4" />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8"
          >
            {t.hero.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl text-gold-2 sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-xs leading-5 text-stone-2 sm:text-[0.8rem]">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease, delay: 0.3 }}
          className="relative order-first mx-auto w-full max-w-[19rem] self-end sm:max-w-[24rem] lg:order-none lg:max-w-[30rem]"
        >
          <div className="absolute inset-x-[6%] bottom-0 top-[14%] rounded-t-[999px] border border-gold/30 bg-gradient-to-b from-gold/25 via-gold/[0.07] to-transparent" />
          <div className="absolute inset-x-[12%] bottom-0 top-[20%] rounded-t-[999px] border border-gold/15" />
          <div className="absolute left-1/2 top-[22%] size-72 -translate-x-1/2 rounded-full bg-gold/30 blur-[90px]" />

          <motion.div style={{ y: photoY }} className="relative">
            <Image
              src="/nurbek-soliyev.webp"
              alt="Nurbek Soliyev — AI & Full-Stack Developer"
              width={1000}
              height={1498}
              priority
              sizes="(min-width: 1024px) 30rem, 90vw"
              className="relative z-10 h-auto w-full [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:[mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
            className="absolute bottom-[18%] left-[-4%] z-20 rounded-2xl border border-line bg-ink/70 px-4 py-3 backdrop-blur-xl sm:left-[-10%]"
          >
            <p className="text-[0.62rem] uppercase tracking-[0.25em] text-gold">Nurbek Soliyev</p>
            <p className="mt-1 font-display text-base text-ivory">{t.hero.role}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease, delay: 1.25 }}
            className="absolute right-[-2%] top-[34%] z-20 flex items-center gap-2 rounded-full border border-line bg-ink/70 px-4 py-2 text-xs text-ivory backdrop-blur-xl sm:right-[-6%]"
          >
            <MapPin className="size-3.5 text-gold" />
            {t.hero.location}
          </motion.div>
        </motion.div>
      </div>

      <div className="hairline" />
    </section>
  );
}
