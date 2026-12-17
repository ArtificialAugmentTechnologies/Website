import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { ApproachSteps, ContactBand } from "@/components/EngagementSections";
import { getSolution, solutions } from "@/data/offerings";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    if (!getSolution(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData && getSolution(loaderData.slug);
    if (!s) return { meta: [{ title: "A² Technologies — Solution Not Found" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `A² Technologies — ${s.name}` },
        { name: "description", content: s.summary },
        { property: "og:title", content: `A² Technologies — ${s.name}` },
        { property: "og:description", content: s.summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: SolutionPage,
});

function SolutionPage() {
  const { slug } = Route.useLoaderData();
  const solution = getSolution(slug)!;
  const related = solutions.filter((s) => s.group === solution.group && s.slug !== solution.slug);

  return (
    <>
      <section className="surface-panel page-depth">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <Link to="/solutions" className="inline-flex items-center gap-1.5 text-sm text-surface-foreground/70 transition-colors hover:text-accent">
            <ArrowLeft aria-hidden className="size-4" /> All solutions
          </Link>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">
            <span className="animate-reveal flex size-20 shrink-0 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent shadow-[var(--shadow-lift)] md:size-24">
              <solution.icon aria-hidden className="size-10 md:size-12" strokeWidth={1.6} />
            </span>
            <div>
              <p className="animate-reveal eyebrow text-accent">{solution.group} solutions</p>
              <h1 className="animate-reveal-late type-h1 mt-3 max-w-3xl">{solution.name}</h1>
              <p className="animate-reveal-late type-body-lg mt-5 max-w-2xl text-surface-foreground/80">{solution.summary}</p>
            </div>
          </div>
          <div className="animate-reveal-late mt-9 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link to="/contact" search={{ type: "business" }}>Talk to us <ArrowRight aria-hidden /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8 lg:py-20">
        <Reveal variant="left">
          <h2 className="type-h2">What we deliver</h2>
          <span className="rule-accent mt-5" aria-hidden />
          <ul className="mt-8 space-y-4">
            {solution.deliver.map((d) => (
              <li key={d} className="flex gap-3 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-sm leading-relaxed md:text-base">{d}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal variant="right" delay={120} className="self-start rounded-2xl border border-accent/30 bg-accent-soft p-8">
          <h2 className="font-display text-xl font-bold text-primary">Built for small and medium businesses</h2>
          <p className="mt-3 text-sm leading-relaxed text-accent-foreground">
            We keep solutions simple and low-cost, and prove them on your real data with a quick proof of concept
            before you commit.
          </p>
        </Reveal>
      </section>

      {related.length > 0 && (
        <section className="bg-muted/50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-xl font-bold">More {solution.group} solutions</h2>
            <span className="rule-accent mt-4" aria-hidden />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/solutions/$slug"
                    params={{ slug: s.slug }}
                    className="card-lift group flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-primary">
                      <s.icon aria-hidden className="size-5" />
                    </span>
                    <span className="font-display font-semibold">{s.name}</span>
                    <ArrowRight aria-hidden className="ml-auto size-4 text-primary transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ApproachSteps />
      <ContactBand />
    </>
  );
}
