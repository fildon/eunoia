import type { MetadataRoute } from "next";

// Fetched by the browser without cookies, so proxy.ts must let it past the
// auth gate.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Eunoia",
    short_name: "Eunoia",
    description: "A daily mood tracker",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fafaf9",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
