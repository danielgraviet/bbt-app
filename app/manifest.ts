import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Barbell Therapy",
    short_name: "BBT",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f6",
    theme_color: "#f7f7f6",
    icons: [{ src: "/bbt.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
