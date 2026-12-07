import React from "react";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { SECURITY_SERVICES } from "@/data/services";

export function generateStaticParams() {
  return SECURITY_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function SecurityServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SECURITY_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = SECURITY_SERVICES.filter((s) => s.slug !== slug);
  return (
    <ServiceDetailView
      service={service}
      related={related}
      parentTitle="Security Services"
      parentHref="/security-services"
    />
  );
}
