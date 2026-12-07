import React from "react";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { MANPOWER_SERVICES } from "@/data/services";

export function generateStaticParams() {
  return MANPOWER_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ManpowerServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = MANPOWER_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = MANPOWER_SERVICES.filter((s) => s.slug !== slug);
  return (
    <ServiceDetailView
      service={service}
      related={related}
      parentTitle="Manpower Services"
      parentHref="/manpower-service"
    />
  );
}
