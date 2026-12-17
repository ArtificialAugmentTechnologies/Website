import { createFileRoute, notFound } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { ApproachSteps, ContactBand } from "@/components/EngagementSections";
import { getPartner } from "@/data/offerings";

export const Route = createFileRoute("/partners/$slug")({
  loader: ({ params }) => {
    if (!getPartner(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData && getPartner(loaderData.slug);
    if (!p) return { meta: [{ title: "A² Technologies — Partner Not Found" }, { name: "robots", content: "noindex" }] };
    const title = `A² Technologies × ${p.name} — ${p.headline}`;
    return {
      meta: [
        { title },
        { name: "description", content: p.intro },
        { property: "og:title", content: title },
        { property: "og:description", content: p.intro },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PartnerPage,
});

function PartnerPage() {
  const { slug } = Route.useLoaderData();
  const partner = getPartner(slug)!;
  const { poster } = partner;

  return (
    <>
      {/* Hero */}
      <section className="surface-panel page-depth">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-8">
          <div>
            <div className="animate-reveal flex items-center gap-4">
              <p className="eyebrow text-accent">Strategic partnership</p>
              <span className="h-px w-12 bg-accent" aria-hidden />
            </div>
            <p className="animate-reveal mt-6 flex flex-wrap items-center gap-4 font-display text-2xl font-bold sm:text-3xl">
              <span>
                A<sup className="text-accent">2</sup> Technologies
              </span>
              <span aria-label="and" className="flex size-9 items-center justify-center rounded-full border border-accent text-base text-accent">
                ×
              </span>
              <span className="tracking-wide">{partner.name}</span>
            </p>
            <h1 className="animate-reveal-late type-h1 mt-6">{partner.headline}</h1>
            <p className="animate-reveal-late type-body-lg mt-6 max-w-xl text-surface-foreground/80">{partner.intro}</p>
            <p className="animate-reveal-late mt-6 inline-flex items-center gap-2 rounded-full border border-surface-foreground/20 px-4 py-2 text-sm text-surface-foreground/80">
              <MapPin aria-hidden className="size-4 text-accent" /> {partner.location}
            </p>
          </div>
          <Tilt3D max={6} className="animate-reveal-late mx-auto w-full max-w-md rounded-2xl">
            <img
              src={poster.src}
              alt={poster.alt}
              width={poster.width}
              height={poster.height}
              fetchPriority="high"
              className="w-full rounded-2xl border border-surface-foreground/15 shadow-[var(--shadow-lift)]"
            />
          </Tilt3D>
        </div>
      </section>

      {/* Focus */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ol className="grid gap-8 md:grid-cols-3">
          {partner.focus.map((f, i) => (
            <Reveal as="li" key={f.title} variant="up" delay={i * 100} className="border-t-2 border-primary pt-5">
              <p className="font-mono text-xs font-semibold text-primary">0{i + 1}</p>
              <h2 className="mt-2 font-display text-xl font-bold">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{f.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* What this means for MSMEs */}
      <section className="bg-muted/50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">What this means for MSMEs</p>
          <h2 className="type-h2 mt-3 max-w-3xl">
            AI your business can <span className="text-primary">actually use</span>, and afford
          </h2>
          <span className="rule-accent mt-5" aria-hidden />
          <p className="type-body mt-5 max-w-2xl text-muted-foreground">
            From a single shop to a growing factory, we help MSMEs put AI to work on the problems that cost them time
            and money every day.
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partner.services.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                variant="flip"
                delay={i * 80}
                className="card-lift rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-foreground text-accent">
                  <s.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ApproachSteps title="From problem to everyday use" />
      <ContactBand
        title="Ready to bring AI to your business?"
        body={`Talk to A² Technologies × ${partner.name} at ${partner.location}.`}
      />
    </>
  );
}
