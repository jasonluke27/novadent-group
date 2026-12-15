import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/services","/practices", "/patient-information", "/contact",
    ...services.map((s) => `/services/${s.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
