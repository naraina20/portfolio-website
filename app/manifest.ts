import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Narayan Dewasi | AI Systems & Backend Engineer — BodhiXTech",
    short_name: "BodhiXTech",
    description:
      "Portfolio of Narayan Dewasi (bodhixtech.in), AI Systems, Backend & Full Stack Engineer in Pune, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#FAF7F2",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
