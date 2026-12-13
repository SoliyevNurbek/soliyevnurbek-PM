import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nurbek Soliyev — AI & Full-Stack Developer",
    short_name: "Nurbek Soliyev",
    description: "Portfolio of Nurbek Soliyev, AI, SaaS and full-stack developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#070708",
    theme_color: "#070708",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ]
  };
}
