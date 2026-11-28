import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Atlas Supply Co.",
    short_name: "Atlas Supply",
    description: "Lightweight, repairable outdoor gear since 1974.",
    start_url: "/",
    display: "standalone",
    background_color: "#f1ede3",
    theme_color: "#2f4a3a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
