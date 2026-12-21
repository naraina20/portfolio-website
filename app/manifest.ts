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
        src: "/favicon.png",
        sizes: "576x576",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48 96x96 144x144 256x256",
        type: "image/x-icon",
      },
    ],
  };
}
