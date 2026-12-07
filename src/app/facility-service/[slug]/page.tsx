import React from "react";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { FACILITY_SERVICES } from "@/data/services";

export function generateStaticParams() {
  return FACILITY_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function FacilityServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = FACILITY_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = FACILITY_SERVICES.filter((s) => s.slug !== slug);
  return (
    <ServiceDetailView
      service={service}
      related={related}
      parentTitle="Facility Service"
      parentHref="/facility-service"
    />
  );
}
