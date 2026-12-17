import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import projectsImg from "@/assets/images/project-dashboards.jpg";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { TeamCard } from "@/components/cards/TeamCard";
import { team } from "@/data/team";
import { keyFigures, whyChooseUs, workAreas } from "@/data/company";
import { partners, products } from "@/data/offerings";
import { AugmentEquation } from "@/components/home/AugmentEquation";
import { Reveal } from "@/components/motion/Reveal";
import { Tilt3D } from "@/components/motion/Tilt3D";

const description =
  "A² Technologies develops data, AI and automation projects for clients and offers internships on real project work.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A² Technologies — Client Projects & Internships" },
      { name: "description", content: description },
      { property: "og:title", content: "A² Technologies — Client Projects & Internships" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featuredTeam = team.filter((m) => m.featured).slice(0, 4);

  return (
    <>
      {/* Hero: intro copy, then the "six capabilities = augmented business" animation. */}
      <section className="home-hero relative overflow-hidden text-surface-foreground">
        <div className="relative mx-auto max-w-[90rem] px-5 pb-14 pt-14 sm:px-10 lg:px-16 lg:pt-16 xl:px-24">
          <div className="relative z-10 flex flex-col justify-center">
            <p className="animate-reveal mb-4 font-mono text-[13px] font-medium text-accent">Artificial Augment</p>
            <h1 className="animate-reveal-late max-w-[20ch] font-display text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              Human expertise × Artificial intelligence{" "}
              <em className="block not-italic text-accent">= Augmented business.</em>
            </h1>
            <p className="animate-reveal-late mt-3.5 max-w-[62ch] text-[17px] leading-relaxed text-surface-foreground/80">
              We don&apos;t replace your people — we augment them. Six capabilities, one outcome: a
              business that runs faster, leaner and smarter, at a cost an MSME can afford.
            </p>
          </div>

          <AugmentEquation />

          <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-surface-foreground/80">
            <span className="font-display text-[22px] font-extrabold text-surface-foreground">
              A × A = A<sup className="text-[0.55em] text-accent">2</sup>
            </span>
            <span>
              Artificial intelligence, multiplied by Augmented people. That&apos;s the A² in our name.
            </span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link to="/careers" search={{ type: "business" }} hash="contact">
                Augment my business <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="lg">
              <Link to="/services">Explore the six capabilities</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Key figures */}
      <section aria-label="Key figures" className="bg-primary py-7 text-primary-foreground">
        <dl className="mx-auto grid max-w-[90rem] grid-cols-2 gap-5 px-5 sm:px-10 md:grid-cols-4 lg:px-16 xl:px-24">
          {keyFigures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="text-[15px]">{f.label}</dt>
              <dd className="font-display text-[clamp(30px,4vw,44px)] font-extrabold leading-none">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <Tilt3D max={10} className="rounded-lg">
              <img
                src={projectsImg}
                alt="Illustration of business dashboards and charts"
                loading="lazy"
                width={1024}
                height={640}
                className="w-full rounded-lg border border-border object-cover shadow-[var(--shadow-lift)]"
              />
            </Tilt3D>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <SectionHeading
              eyebrow="About us"
              title="A project company that brings interns into the work"
              description="We build technology projects for our clients. Interns join our team and gain experience by contributing to that work."
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-secondary">
                  For clients
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Tell us the problem and we develop a solution that fits how your team works.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-secondary">
                  For interns
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Work with experienced professionals on real projects and build your portfolio.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="mt-8">
              <Link to="/about">
                Read more about us <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-muted/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we do"
            title="Projects we develop for clients"
            description="Our internships are open in the same four areas."
            action={
              <Button asChild variant="outline">
                <Link to="/internships">
                  View internships <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Button>
            }
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workAreas.map((area, i) => (
              <Reveal
                as="li"
                key={area.slug}
                variant="flip"
                delay={i * 90}
                className="card-lift rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
              >
                <h3 className="font-display text-base font-semibold">{area.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Products & Platforms"
          title="Ready-made products you can start using now"
          action={
            <Button asChild variant="outline">
              <Link to="/solutions">
                Explore solutions <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
          }
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} variant="up" delay={i * 90}>
              <article className="card-lift group relative flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <p.icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  <Link to="/products/$slug" params={{ slug: p.slug }} className="after:absolute after:inset-0">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {p.video ? "Watch the demo" : "Learn more"} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Partners */}
      <section className="bg-muted/50 py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="eyebrow">Partners</p>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Enabling AI for every MSME</h2>
          </div>
          <ul className="flex flex-wrap gap-3">
            {partners.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/partners/$slug"
                  params={{ slug: p.slug }}
                  className="card-lift group inline-flex items-center gap-4 rounded-xl border border-border bg-card px-6 py-4 shadow-[var(--shadow-card)]"
                >
                  <span className="font-display text-xl font-bold tracking-wide">{p.name}</span>
                  <span className="text-xs text-muted-foreground">{p.location}</span>
                  <ArrowRight aria-hidden className="size-4 text-primary transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why A² Technologies"
          title="Built around real work"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((f, i) => (
            <Reveal
              as="li"
              key={f.title}
              variant="up"
              delay={i * 80}
              className="card-lift rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <CheckCircle2 aria-hidden className="size-6 text-accent" />
              <h3 className="mt-4 font-display text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Team */}
      <section className="bg-muted/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our team"
            title="The people behind the projects"
            description="Leadership, mentors and interns who deliver our client projects."
            action={
              <Button asChild variant="outline">
                <Link to="/team">
                  Meet the team <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Button>
            }
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTeam.map((m, i) => (
              <Reveal key={m.slug} variant="zoom" delay={i * 90}>
                <TeamCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-20 sm:px-6 lg:px-8">
        <Reveal variant="zoom">
          <Tilt3D max={5} className="rounded-2xl border border-accent/30 bg-accent-soft px-6 py-14 text-center sm:px-12">
          <h2 className="mx-auto max-w-2xl text-2xl font-bold text-primary sm:text-3xl md:text-[2.2rem]">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-accent-foreground md:text-base">
            Have a project in mind, or want to intern with us? Get in touch.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/contact">Start a project</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-accent-foreground/40 bg-transparent text-accent-foreground hover:bg-primary/10 hover:text-accent-foreground">
              <Link to="/internships">Apply for an internship</Link>
            </Button>
          </div>
          </Tilt3D>
        </Reveal>
      </section>
    </>
  );
}
