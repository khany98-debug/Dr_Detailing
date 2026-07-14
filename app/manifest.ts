import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DR Detailing",
    short_name: "DR Detailing",
    description: "Premium mobile detailing in Stoke-on-Trent.",
    start_url: "/",
    display: "standalone",
    background_color: "#080806",
    theme_color: "#080806",
    icons: [
      {
        src: "/media/brand/dr-detailing-avatar.jpg",
        sizes: "320x320",
        type: "image/jpeg",
      },
    ],
  };
}
