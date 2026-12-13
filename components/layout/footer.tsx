"use client";

import { useSite } from "@/components/providers/site-provider";
import { GithubIcon, InstagramIcon, LinkedinIcon, TelegramIcon } from "@/components/shared/icons";
import { SafeLink } from "@/components/shared/safe-link";
import { profile } from "@/data/content";

export function Footer() {
  const { t } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container py-14">
        <p className="select-none text-center font-display text-[17vw] leading-none text-white/[0.035] lg:text-[13rem]" aria-hidden="true">
          Soliyev
        </p>
        <div className="mt-10 flex flex-col items-center justify-between gap-6 text-sm text-stone-2 md:flex-row">
          <p>
            © {year} Nurbek Soliyev (Soliyev Nurbek). {t.footer.rights}
          </p>
          <div className="flex items-center gap-2">
            {[
              { href: profile.github, Icon: GithubIcon, label: "GitHub" },
              { href: profile.telegram, Icon: TelegramIcon, label: "Telegram" },
              { href: profile.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
              { href: profile.instagram, Icon: InstagramIcon, label: "Instagram" }
            ].map(({ href, Icon, label }) => (
              <SafeLink
                key={label}
                href={href}
                className="flex size-10 items-center justify-center rounded-full border border-line text-stone transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="sr-only">{label}</span>
              </SafeLink>
            ))}
          </div>
          <p>{t.footer.built} · soliyevnurbek.uz</p>
        </div>
      </div>
    </footer>
  );
}
