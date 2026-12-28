import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { CLYKUR_FOUNDING_TEAM } from "@/lib/site-founding-team";
import { LEGAL_ENTITY } from "@/lib/legal-entity";
import { storySurfaceCardClass } from "@/components/layout/story-page-shell";
import { cn } from "@/lib/utils";

export function FoundingTeamSection() {
  const founder = CLYKUR_FOUNDING_TEAM[0];
  if (!founder) return null;

  return (
    <section
      aria-labelledby="founder-profile-heading"
      className={cn(storySurfaceCardClass, "overflow-hidden")}
    >
      <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 bg-secondary/70 p-6 md:p-9 lg:col-span-5">
          <div className="group relative overflow-hidden rounded-2xl bg-surface-muted ring-1 ring-foreground/[0.06]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={founder.imageSrc}
                alt="Founder and Proprietor of CLYKUR"
                fill
                priority
                quality={90}
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                style={{
                  objectPosition: founder.imagePosition ?? "center 22%",
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                Leadership
              </p>
              <h2
                id="founder-profile-heading"
                className="mt-1 font-poppins text-xl font-medium tracking-[-0.02em] text-foreground"
              >
                {founder.role}
              </h2>
            </div>
            <Link
              href={founder.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/[0.1] bg-surface-base text-foreground/55 transition-colors hover:border-brand/35 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 focus-visible:ring-offset-2"
            >
              <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} />
              <span className="sr-only">Founder on LinkedIn</span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 bg-surface-base p-6 md:p-9 lg:col-span-7">
          <div>
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
              Direct engineering
            </p>
            <p className="text-[15px] leading-[1.7] text-foreground/[0.66]">
              You work directly with the founder throughout discovery,
              engineering and delivery. CLYKUR is a one-person, founder-led
              Indian sole proprietorship focused on practical software
              engineering, clear communication, and clean handoffs.
            </p>
          </div>

          <dl className="divide-y divide-foreground/[0.08] border-y border-foreground/[0.08]">
            <div className="py-4">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                Legal structure
              </dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-foreground/[0.72]">
                {LEGAL_ENTITY.businessStructure} (one-person, founder-led)
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                Delivery model
              </dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-foreground/[0.72]">
                {LEGAL_ENTITY.deliveryModel} engineering with direct founder
                access across every stage.
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                Technical capabilities
              </dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-foreground/[0.72]">
                Custom software, web and mobile apps (Next.js, React,
                TypeScript, Node.js, Python, PostgreSQL, Supabase), SaaS builds,
                UI/UX design, and practical AI integrations (OpenAI,
                Anthropic/Claude, Gemini).
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                Business registration
              </dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-foreground/[0.72]">
                MSME Udyam:{" "}
                <a
                  href={LEGAL_ENTITY.udyamVerificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand hover:underline"
                >
                  {LEGAL_ENTITY.udyamRegistrationNumber}
                </a>{" "}
                ({LEGAL_ENTITY.enterpriseType}, {LEGAL_ENTITY.majorActivity}).{" "}
                {LEGAL_ENTITY.gstStatus}
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                Location &amp; coverage
              </dt>
              <dd className="mt-1.5 text-[14px] leading-relaxed text-foreground/[0.72]">
                Based in {LEGAL_ENTITY.jurisdiction}. Serving India and
                international businesses across all countries outside India.
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold">
            <Link
              href="/process"
              className="inline-flex items-center gap-1 text-brand hover:underline"
            >
              How CLYKUR works
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-foreground/75 hover:text-brand hover:underline"
            >
              Engineering Showcase
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link
              href="/compliance"
              className="inline-flex items-center gap-1 text-foreground/75 hover:text-brand hover:underline"
            >
              Compliance &amp; Udyam
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
