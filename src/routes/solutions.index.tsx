import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ApproachSteps, ContactBand } from "@/components/EngagementSections";
import { solutionGroups } from "@/data/offerings";

const description =
  "AI, data and cloud solutions from A² Technologies: practical, affordable technology for small and medium businesses.";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title: "A² Technologies — Solutions" },
      { name: "description", content: description },
      { property: "og:title", content: "Solutions — A² Technologies" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Applications · Solutions"
        title="AI, data and cloud that your business can actually use"
        description="We start with your business problem and pick the simplest, lowest-cost way to solve it."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {solutionGroups.map((group) => (
          <section key={group.label} className="mb-16 last:mb-0" aria-labelledby={`group-${group.label}`}>
            <p id={`group-${group.label}`} className="eyebrow">{group.label}</p>
            <span className="rule-accent mt-4" aria-hidden />
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.solutions.map((s, i) => (
                <Reveal as="li" key={s.slug} variant="up" delay={i * 70}>
                  <article className="card-lift group relative flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-accent-soft text-primary">
                      <s.icon aria-hidden className="size-6" />
                    </span>
                    <h2 className="mt-5 font-display text-lg font-semibold">
                      <Link to="/solutions/$slug" params={{ slug: s.slug }} className="after:absolute after:inset-0">
                        {s.name}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Learn more <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </article>
                </Reveal>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <ApproachSteps />
      <ContactBand />
    </>
  );
}
