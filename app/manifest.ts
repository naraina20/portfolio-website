import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Narayan Dewasi | GenAI Full Stack Developer — BodhiXTech",
    short_name: "BodhiXTech",
    description:
      "Portfolio of Narayan Dewasi (bodhixtech.in), GenAI Full Stack Developer in Pune, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#FAF7F2",
    icons: [
      {
        src: "/favicon-bodhixtech.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
      {
        src: "/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
