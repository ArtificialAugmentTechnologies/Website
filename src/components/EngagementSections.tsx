import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { approach } from "@/data/offerings";

/** The four-step way every project runs: Discover → Prototype → Deploy → Support. */
export function ApproachSteps({ title = "How a project runs with us" }: { title?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <h2 className="type-h2">{title}</h2>
      <span className="rule-accent mt-5" aria-hidden />
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {approach.map((step, i) => (
          <Reveal as="li" key={step.title} variant="up" delay={i * 90} className="relative border-t-2 border-border pt-6">
            <span className="absolute -top-[0.95rem] left-0 flex size-7 items-center justify-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
              {i + 1}
            </span>
            <h3 className="font-display text-lg font-semibold">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** Closing call to action used on solution, product and partner pages. */
export function ContactBand({
  title = "Tell us the problem. We'll show you the AI.",
  body = "Share what slows your business down and we'll suggest the simplest way to solve it.",
  action = "Talk to us",
}: { title?: string; body?: string; action?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      <Reveal variant="zoom">
        <div className="surface-panel relative overflow-hidden rounded-2xl px-6 py-12 sm:px-12 md:flex md:items-center md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-surface-foreground/75 md:text-base">{body}</p>
          </div>
          <Button asChild variant="gold" size="lg" className="mt-7 shrink-0 md:mt-0">
            <Link to="/contact" search={{ type: "business" }}>
              {action} <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
