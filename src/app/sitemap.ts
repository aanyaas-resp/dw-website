import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { workShowcases } from "@/lib/workShowcases";

const base = "https://digitalworldbyt.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/work", "/privacy", "/terms"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.6,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${base}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const workRoutes = workShowcases.map((item) => ({
    url: `${base}/work/${item.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...serviceRoutes, ...workRoutes];
}
