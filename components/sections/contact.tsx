"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";

import { useSite } from "@/components/providers/site-provider";
import { GithubIcon, InstagramIcon, LinkedinIcon, TelegramIcon, UpworkIcon } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/reveal";
import { SafeLink } from "@/components/shared/safe-link";
import { profile } from "@/data/content";

export function Contact() {
  const { t } = useSite();

  const channels = [
    { label: "Telegram", value: "@SoliyevNurbek", href: profile.telegram, Icon: TelegramIcon },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phone}`, Icon: Phone },
    { label: "GitHub", value: "SoliyevNurbek", href: profile.github, Icon: GithubIcon },
    { label: "GitHub", value: "itcoder4243-sketch", href: profile.github2, Icon: GithubIcon },
    { label: "LinkedIn", value: "Nurbek Soliyev", href: profile.linkedin, Icon: LinkedinIcon },
    { label: "Instagram", value: "@nurbek_42_43", href: profile.instagram, Icon: InstagramIcon },
    { label: "Upwork", value: "Nurbek Soliyev", href: profile.upwork, Icon: UpworkIcon }
  ];

  return (
    <section id="contact" className="container py-24 sm:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.25rem] border border-gold/25 px-6 py-16 sm:px-14 sm:py-24">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_50%_0%,rgba(212,179,115,0.18),transparent_70%)]" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-ink-2/60" />

          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">{t.contact.eyebrow}</p>
            <h2 className="mt-6 font-display text-4xl leading-tight text-ivory sm:text-6xl">{t.contact.title}</h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-stone">{t.contact.lead}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <SafeLink href={profile.telegram} className="btn-gold">
                <TelegramIcon className="size-4" />
                {t.contact.write}
              </SafeLink>
              <SafeLink href={`mailto:${profile.email}`} className="btn-ghost">
                <Mail className="size-4" />
                {t.contact.email}
              </SafeLink>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ label, value, href, Icon }) => (
              <SafeLink
                key={href}
                href={href}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-ink/60 p-4 transition-colors duration-500 hover:border-gold/40"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line text-gold">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.62rem] uppercase tracking-[0.22em] text-stone-2">{label}</span>
                  <span className="block break-all text-[0.82rem] leading-5 text-ivory">{value}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-stone-2 transition-colors group-hover:text-gold" />
              </SafeLink>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
