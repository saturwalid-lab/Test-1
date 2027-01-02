import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VELNORA Digital Technologies",
    short_name: "VELNORA",
    description: "Digital. Intelligent. Weitergedacht.",
    lang: "de",
    start_url: "/",
    display: "browser",
    background_color: "#F7F8FA",
    theme_color: "#101216",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
