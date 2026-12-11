import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, HeartHandshake, Layers, ShieldCheck } from "lucide-react";

import { AnimatedBrandIcon } from "@/components/AnimatedBrandIcon";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About A² Technologies — Client Projects & Internships" },
      {
        name: "description",
        content:
          "A² Technologies develops data, AI and automation projects for clients and runs internships on real project work.",
      },
      { property: "og:title", content: "Artificial Augment" },
      {
        property: "og:description",
        content: "We develop projects for clients and run internships on real work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

const loop = [
  { step: "01 · Understand", title: "The client's problem", body: "We start with what the client needs and why." },
  { step: "02 · Design", title: "The right solution", body: "We plan the data, tools and workflow the project calls for." },
  { step: "03 · Build", title: "Team and interns", body: "Our team develops the project, with interns contributing to real work." },
  { step: "04 · Deliver", title: "Working software", body: "We hand over a solution the client can use." },
];

const values = [
  { icon: ShieldCheck, title: "Honest communication", body: "We are clear about what we can build and how it is going." },
  { icon: Layers, title: "Depth over coverage", body: "We would rather build one thing properly than promise ten." },
  { icon: HeartHandshake, title: "Real responsibility", body: "Interns work on real tasks, with our team alongside them." },
  { icon: Compass, title: "Client first", body: "Every project starts from the problem the client needs solved." },
];

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Client projects. Real internships."
        title="Artificial Augment"
        description={
          <>
            <p>
              We are a technology company that develops data, AI and automation projects for our clients.
            </p>
            <p>
              We also run internships, giving interns the chance to work with our team on real projects.
            </p>
          </>
        }
      />

      {/* Hero statement */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow text-secondary">About us · Artificial Augment</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              We don&apos;t replace people with AI. We <span className="text-primary">augment</span> them.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              We develop client projects in data analytics, Python, AI/ML and Power Platform, and bring
              interns into that work so they gain real experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/internships">
                  Apply for an internship <ArrowRight aria-hidden className="ml-1 size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Talk to us</Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-border bg-accent-soft p-10 shadow-[var(--shadow-card)] lg:p-14">
            <AnimatedBrandIcon className="size-32 md:size-44" />
          </div>
        </div>
      </section>

      {/* The A² loop */}
      <section className="bg-primary/10 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">The A² loop</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            How a project moves from a client's problem to a working solution.
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {loop.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-1"
              >
                <p className="eyebrow text-primary">{item.step}</p>
                <h3 className="mt-3 font-display text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why A squared */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:gap-10 md:p-12">
          <p aria-hidden className="shrink-0 font-display text-6xl font-bold tracking-tight text-foreground md:text-7xl">
            A<sup className="text-primary">2</sup>
          </p>
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Why &ldquo;A squared&rdquo;?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Artificial × Augment. The arrow leaving the frame is a person stepping beyond what they
              could do alone, with AI multiplying their skill rather than taking its place.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Four things we do not compromise on</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <v.icon aria-hidden className="size-6 text-secondary" />
              <h3 className="mt-4 font-display text-base font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Teal CTA band */}
      <section className="bg-secondary py-14 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <h2 className="font-display text-2xl font-bold text-secondary-foreground sm:text-3xl">
            Work with us on your next project.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/internships">Apply for an internship</Link>
            </Button>
            <Button asChild variant="outline" className="border-secondary-foreground/40 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
