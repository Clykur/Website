"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";
import {
  getCaseStudyIndustries,
  getCaseStudyServiceFilters,
  getFeaturedCaseStudies,
} from "@/lib/case-studies";
import { storySurfaceCardClass } from "@/components/layout/story-page-shell";
import { cn } from "@/lib/utils";

type CaseStudiesHubProps = {
  studies: CaseStudy[];
};

export function CaseStudiesHub({ studies }: CaseStudiesHubProps) {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState<string>("All");
  const [service, setService] = useState<string>("All");

  const industries = useMemo(() => ["All", ...getCaseStudyIndustries()], []);
  const services = useMemo(
    () => [
      { slug: "All", label: "All services" },
      ...getCaseStudyServiceFilters(),
    ],
    [],
  );

  const featured = useMemo(() => getFeaturedCaseStudies(), []);
  const featuredSlugs = useMemo(
    () => new Set(featured.map((s) => s.slug)),
    [featured],
  );

  const isDefaultView =
    query.trim() === "" && industry === "All" && service === "All";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studies.filter((s) => {
      if (industry !== "All" && s.industry !== industry) return false;
      if (service !== "All" && !s.serviceSlugs.includes(service)) return false;
      if (!q) return true;
      const haystack = [
        s.title,
        s.client,
        s.industry,
        s.challenge,
        s.results,
        ...s.services,
        ...s.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [studies, query, industry, service]);

  // Strictly prevent showing featured entries a second time in the lower grid.
  const remainingStudies = useMemo(() => {
    if (!isDefaultView) return filtered;
    return filtered.filter((s) => !featuredSlugs.has(s.slug));
  }, [filtered, featuredSlugs, isDefaultView]);

  const clearFilters = () => {
    setQuery("");
    setIndustry("All");
    setService("All");
  };

  return (
    <div className="space-y-12 md:space-y-14">
      {/* Unified search & filter panel */}
      <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
        <div className="space-y-5 bg-secondary/60 p-5 md:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <label htmlFor="case-study-search" className="sr-only">
                Search case studies
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40"
                aria-hidden
              />
              <input
                id="case-study-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, industry, or technology…"
                className="h-11 w-full rounded-xl border border-foreground/[0.12] bg-surface-base pl-10 pr-4 text-[14px] text-foreground placeholder:text-foreground/[0.38] outline-none transition-[border-color,box-shadow] focus:border-brand/50 focus:ring-2 focus:ring-brand/[0.16]"
              />
            </div>

            {!isDefaultView ? (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-foreground/[0.12] bg-surface-base px-4 text-[12.5px] font-semibold text-foreground/75 transition-colors hover:border-brand/40 hover:text-brand"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
                Clear filters
              </button>
            ) : null}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <fieldset className="min-w-0">
              <legend className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/[0.45]">
                Industry
              </legend>
              <div className="flex flex-wrap gap-2">
                {industries.map((ind) => {
                  const active = industry === ind;
                  return (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setIndustry(ind)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex min-h-[36px] items-center rounded-lg border px-3 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                        active
                          ? "border-brand/45 bg-brand/[0.08] text-brand"
                          : "border-foreground/[0.11] bg-surface-base text-foreground/70 hover:border-foreground/25 hover:text-foreground",
                      )}
                    >
                      {ind}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="min-w-0">
              <legend className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/[0.45]">
                Service
              </legend>
              <div className="flex flex-wrap gap-2">
                {services.map((svc) => {
                  const active = service === svc.slug;
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      onClick={() => setService(svc.slug)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex min-h-[36px] items-center rounded-lg border px-3 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                        active
                          ? "border-brand/45 bg-brand/[0.08] text-brand"
                          : "border-foreground/[0.11] bg-surface-base text-foreground/70 hover:border-foreground/25 hover:text-foreground",
                      )}
                    >
                      {svc.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        </div>
      </div>

      {/* Featured (default unfiltered view only, never duplicated below) */}
      {isDefaultView && featured.length > 0 ? (
        <section aria-labelledby="featured-case-studies">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="featured-case-studies"
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]"
            >
              Featured studies
            </h2>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/[0.4]">
              {String(featured.length).padStart(2, "0")} highlighted
            </span>
          </div>
          <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
            <ul className="grid grid-cols-1 gap-px bg-foreground/[0.07] md:grid-cols-2">
              {featured.map((study) => (
                <li key={study.slug} className="bg-surface-base">
                  <CaseStudyCard study={study} featured />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Remaining (or filtered) unique studies */}
      <section aria-labelledby="all-case-studies-heading">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2
            id="all-case-studies-heading"
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]"
          >
            {isDefaultView ? "More technical studies" : "Matching studies"}
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/[0.4]">
            {remainingStudies.length}{" "}
            {remainingStudies.length === 1 ? "study" : "studies"}
          </span>
        </div>

        {remainingStudies.length > 0 ? (
          <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
            <ul className="grid grid-cols-1 gap-px bg-foreground/[0.07] md:grid-cols-2">
              {remainingStudies.map((study) => (
                <li key={study.slug} className="bg-surface-base">
                  <CaseStudyCard study={study} />
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-foreground/15 bg-secondary/40 px-6 py-12 text-center">
            <p className="text-[14.5px] text-foreground/60">
              No case studies match your filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex min-h-[38px] items-center rounded-lg border border-foreground/[0.15] bg-surface-base px-4 text-[12.5px] font-semibold text-foreground/75 transition-colors hover:border-brand/40 hover:text-brand"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function CaseStudyCard({
  study,
  featured,
}: {
  study: CaseStudy;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group flex h-full flex-col justify-between p-6 transition-colors duration-200 hover:bg-secondary/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/30 md:p-8"
    >
      <div>
        {featured && study.featuredImage ? (
          <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-foreground/[0.07] bg-secondary">
            <Image
              src={study.featuredImage}
              alt={study.featuredImageAlt ?? study.title}
              fill
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 560px"
              loading="lazy"
            />
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
            {study.industry}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/[0.45]">
            {study.client}
          </span>
        </div>

        <h3 className="mt-3 font-poppins text-[17.5px] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand md:text-[19px]">
          {study.title}
        </h3>

        <p className="mt-2.5 text-[14px] leading-[1.68] text-foreground/[0.6]">
          {study.challenge}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {study.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-foreground/[0.08] bg-secondary/70 px-2 py-0.5 font-mono text-[10px] text-foreground/[0.62]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-foreground/[0.07] pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/[0.42]">
          {study.datePublished}
        </span>
        <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-foreground/75 transition-colors group-hover:text-brand">
          Read study
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
