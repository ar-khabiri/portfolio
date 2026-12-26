import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abdelrhman Mohammad Portfolio",
    short_name: "Abdelrhman",
    description: "Full-Stack Developer | MERN Stack, TypeScript, Next.js.",

    start_url: "/",

    display: "standalone",

    background_color: "#12141d",

    theme_color: "#12141d",

    icons: [
      {
        src: "/favicon.ico",
        sizes: "1254x1254",
        type: "image/x-icon",
      },
    ],
  };
}
