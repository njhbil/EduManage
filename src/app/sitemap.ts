import type { MetadataRoute } from "next";
import { artikel } from "@/content/artikel";
import { materi } from "@/content/materi";
import { perangkat } from "@/content/perangkat";
import { mainNav, secondaryNav, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...[...mainNav, ...secondaryNav].map((n) => n.href),
    "/privasi",
    ...materi.map((m) => `/materi/${m.slug}`),
    ...artikel.map((a) => `/artikel/${a.slug}`),
    ...perangkat.map((p) => `/perangkat/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
