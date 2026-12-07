"use client";

import React, { useMemo, useState } from "react";
import { Building2, MapPin, Search, ShieldCheck, Star } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { ALL_CLIENTS } from "@/data/clients";
import { SAMPLE_TESTIMONIALS } from "@/data/company";

export default function ClientsPage() {
  const [query, setQuery] = useState("");
  const [sectorFilter, setSectorFilter] = useState("All");
  const [cityFilter, setCityFilter] = useState("All");

  const sectors = useMemo(
    () => ["All", ...Array.from(new Set(ALL_CLIENTS.map((c) => c.sector)))],
    []
  );
  const topCities = useMemo(() => {
    const counts: Record<string, number> = {};
    ALL_CLIENTS.forEach((c) => {
      counts[c.location] = (counts[c.location] || 0) + 1;
    });
    return [
      "All",
      ...Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .map(([loc]) => loc),
    ];
  }, []);

  const filtered = useMemo(() => {
    return ALL_CLIENTS.filter((c) => {
      const matchQuery =
        !query ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.location.toLowerCase().includes(query.toLowerCase());
      const matchSector = sectorFilter === "All" || c.sector === sectorFilter;
      const matchCity = cityFilter === "All" || c.location === cityFilter;
      return matchQuery && matchSector && matchCity;
    });
  }, [query, sectorFilter, cityFilter]);

  return (
    <div>
      <PageBanner
        title="Our Esteemed Clients (190+)"
        subtitle="Trusted by leading industrial plants, foundries, textile mills, hospitals, banks, and universities."
        breadcrumb={[{ label: "Clients" }]}
      />

      {/* Search & Filter Directory */}
      <section className="py-10 bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="rounded-lg bg-white p-5 shadow-md border border-slate-200">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="md:col-span-5 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search client name or MIDC / city (e.g. Kirloskar, Kagal, Hospital)..."
                  className="w-full rounded border border-slate-300 pl-9 pr-3 py-2 text-sm focus:border-[#21a9e1] focus:outline-none"
                />
              </div>

              <div className="md:col-span-4">
                <select
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#21a9e1] focus:outline-none"
                >
                  {sectors.map((s) => (
                    <option key={s} value={s}>
                      {s === "All" ? "All Sectors (Industrial, Hospital, Education...)" : s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#21a9e1] focus:outline-none"
                >
                  {topCities.map((c) => (
                    <option key={c} value={c}>
                      {c === "All" ? "All Locations" : c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>
                Showing <strong className="text-[#0e1c5c]">{filtered.length}</strong> of{" "}
                <strong>{ALL_CLIENTS.length}</strong> verified client installations
              </span>
              {(query || sectorFilter !== "All" || cityFilter !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSectorFilter("All");
                    setCityFilter("All");
                  }}
                  className="font-semibold text-[#0174be] hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Clients Grid */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((client) => (
              <div
                key={client.id}
                className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-2xs hover:border-[#21a9e1] transition"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#0e1c5c] text-xs font-extrabold text-white">
                  {client.id}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-[#0e1c5c] leading-snug">{client.name}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0174be]">
                      <MapPin className="h-3 w-3" /> {client.location}
                    </span>
                    <span>•</span>
                    <span>{client.sector}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Representative Testimonials */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mid-title mb-6">
            <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
              Client Appreciation & Feedback (Representative Samples)
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-[#f7f7f7] p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded bg-[#0e1c5c] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    <ShieldCheck className="h-3 w-3 text-sky-300" /> {item.sector}
                  </span>
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm italic text-slate-700 leading-relaxed">“{item.quote}”</p>
                <div className="mt-4 border-t border-slate-200 pt-3">
                  <div className="text-xs font-extrabold text-[#0e1c5c]">{item.author}</div>
                  <div className="text-[11px] text-slate-500">
                    {item.role} • {item.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
