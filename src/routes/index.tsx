import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import heroImg from "@/assets/images/office-a2.jpg";
import projectsImg from "@/assets/images/project-dashboards.jpg";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { TeamCard } from "@/components/cards/TeamCard";
import { team } from "@/data/team";
import { highlights, whyChooseUs, workAreas } from "@/data/company";
import { Reveal } from "@/components/motion/Reveal";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { TechLogoOrbit } from "@/components/motion/TechLogoOrbit";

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
      {/* Hero */}
      <section className="surface-panel dynamic-hero tech-orbit-hero relative overflow-hidden">
        <img src={heroImg} alt="" width={1600} height={1008} fetchPriority="high" className="hero-backdrop" />
        <div className="hero-scrim" aria-hidden="true" />
        <TechLogoOrbit />
        <div className="relative mx-auto max-w-[90rem]">
          <div className="hero-copy relative z-10 flex flex-col justify-center px-5 py-14 sm:px-10 lg:px-16 lg:py-16 xl:px-24">
            <div className="animate-reveal flex items-center gap-4">
              <span className="h-px w-12 bg-accent" aria-hidden />
              <p className="eyebrow text-accent">Bengaluru</p>
            </div>
            <h1 className="animate-reveal-late type-h1 mt-7 max-w-3xl">
              A<sup className="relative -top-[0.55em] ml-[0.02em] text-[0.55em] font-extrabold leading-none text-accent">2</sup>{" "}
              <span className="font-normal">Technologies.</span>
            </h1>
            <p className="animate-reveal-late type-body-lg mt-7 max-w-xl text-surface-foreground/90">
              We develop data, AI and automation projects for our clients, and offer internships where
              you work on real projects with our team.
            </p>
            <div className="animate-reveal-late mt-9 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg">
                <Link to="/contact">Start a project <ArrowRight aria-hidden /></Link>
              </Button>
              <Button asChild variant="onDark" size="lg">
                <Link to="/internships">Apply for an internship</Link>
              </Button>
            </div>
            <dl className="animate-reveal-late mt-12 grid grid-cols-2 gap-6 border-t border-surface-foreground/10 pt-8 sm:grid-cols-3">
              {highlights.map((s) => (
                <div key={s.label} className="group">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-mono text-2xl font-semibold text-surface-foreground transition-colors group-hover:text-accent">{s.value}</span>
                    <span className="label-mono mt-1 block text-[0.68rem] text-surface-foreground/70">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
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
            description="Professionals across data, AI, analytics, Power Platform and Copilot development."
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
