import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { Providers } from "@/app/providers";
import { content, defaultLocale, profile, SITE_URL } from "@/data/content";
import { projects } from "@/data/projects";

import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"]
});

const t = content[defaultLocale];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: t.meta.title,
    template: "%s | Nurbek Soliyev"
  },
  description: t.meta.description,
  applicationName: "Nurbek Soliyev Portfolio",
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Nurbek Soliyev",
    "Soliyev Nurbek",
    "soliyevnurbek",
    "Нурбек Солиев",
    "Nurbek Soliyev portfolio",
    "AI dasturchi",
    "Full-Stack dasturchi",
    "dasturchi O'zbekiston",
    "Jizzax dasturchi",
    "SaaS developer Uzbekistan",
    "Telegram bot dasturchi",
    "Next.js developer",
    "Python developer",
    "Laravel developer",
    "kodx.uz",
    "Sellora AI"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Nurbek Soliyev",
    title: t.meta.title,
    description: t.meta.description,
    locale: "uz_UZ",
    alternateLocale: ["en_US", "ru_RU"],
    firstName: "Nurbek",
    lastName: "Soliyev",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Nurbek Soliyev — AI & Full-Stack Developer" }]
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: t.meta.description,
    images: ["/og.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
  },
  category: "technology"
};

export const viewport: Viewport = {
  themeColor: "#070708",
  colorScheme: "dark"
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      alternateName: [profile.altName, "Нурбек Солиев", "SoliyevNurbek"],
      url: SITE_URL,
      image: `${SITE_URL}/nurbek-soliyev.jpg`,
      jobTitle: "AI & Full-Stack Developer",
      description: t.meta.description,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      address: { "@type": "PostalAddress", addressLocality: "Jizzax", addressCountry: "UZ" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Samarqand davlat universiteti" },
      knowsAbout: ["Artificial Intelligence", "Machine Learning", "Computer Vision", "SaaS", "Next.js", "Python", "Laravel", "Telegram bots"],
      sameAs: [profile.github, profile.github2, profile.telegram, profile.instagram, profile.linkedin, profile.upwork]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Nurbek Soliyev",
      inLanguage: ["uz", "en", "ru"],
      publisher: { "@id": `${SITE_URL}/#person` }
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: t.meta.title,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      hasPart: projects
        .filter((p) => p.featured)
        .map((p) => ({
          "@type": "SoftwareSourceCode",
          name: p.name,
          description: p.text.en.summary,
          codeRepository: p.repo,
          programmingLanguage: p.stack.slice(0, 3),
          author: { "@id": `${SITE_URL}/#person` }
        }))
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={defaultLocale} className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
