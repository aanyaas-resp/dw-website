import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/service/ServiceDetail";
import { getService, services } from "@/lib/services";

// Only the listed service slugs exist; anything else returns a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: `${service.title} | Digital World`, description: service.intro };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return <ServiceDetail data={service} basePath={`/services/${slug}`} />;
}
