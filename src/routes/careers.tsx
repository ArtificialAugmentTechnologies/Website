import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { company } from "@/data/company";
import { openRoles } from "@/data/company-pages";

const description =
  "Join A² Technologies as an AI engineering intern, freelance developer, corporate AI trainer or marketing and finance intern — or contact our team.";

export const Route = createFileRoute("/careers")({
  validateSearch: z.object({ type: z.enum(["business", "internship"]).optional() }),
  head: () => ({
    meta: [
      { title: "A² Technologies — Careers & Contact" },
      { name: "description", content: description },
      { property: "og:title", content: "Join the A² Technologies team" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CareersPage,
});

function CareersPage() {
  const { type } = Route.useSearch();

  return (
    <>
      {/* Join the team */}
      <section className="px-[max(5vw,16px)] py-[clamp(48px,7vw,96px)]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-[clamp(24px,4vw,56px)] md:grid-cols-2">
          <div>
            <p className="eyebrow">Careers</p>
            <h1 className="type-h2 mt-3 max-w-[20ch]">Join the team</h1>
            <p className="mt-3.5 max-w-[62ch] text-[17px] leading-relaxed text-muted-foreground">
              We are hiring interns, freelancers, corporate trainers and marketing and finance
              interns. People with AI knowledge are most welcome. Strong interns work on real client
              projects.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#contact">
                  Register your interest <ArrowRight aria-hidden />
                </a>
              </Button>
            </div>
          </div>
          <ul className="grid gap-2.5">
            {openRoles.map((r, i) => (
              <Reveal
                as="li"
                key={r.title}
                variant="up"
                delay={i * 80}
                className="card-lift flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-[22px] py-5"
              >
                <h2 className="font-display text-lg font-bold">{r.title}</h2>
                <span className="text-[15px] text-muted-foreground">{r.mode}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="surface-panel scroll-mt-24 px-[max(5vw,16px)] py-[clamp(48px,7vw,96px)]"
      >
        <div className="mx-auto grid max-w-[1240px] gap-[clamp(28px,5vw,64px)] md:grid-cols-2">
          <div>
            <p className="eyebrow text-accent">Contact us</p>
            <h2 className="type-h2 mt-3 max-w-[20ch]">
              Tell us the problem. We&apos;ll show you the AI.
            </h2>
            <p className="mt-3.5 max-w-[62ch] text-[17px] leading-relaxed text-surface-foreground/80">
              Businesses, colleges and students — reach out and we&apos;ll get back within one
              working day.
            </p>
            <dl className="mt-7 grid gap-[18px] text-[15.5px]">
              <div>
                <dt className="text-sm font-semibold text-accent">Phone</dt>
                <dd>
                  <a
                    href={`tel:${company.phone.replace(/\s/g, "")}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {company.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-accent">Email</dt>
                <dd>
                  <a
                    href={`mailto:${company.email}`}
                    className="break-all underline-offset-4 hover:underline"
                  >
                    {company.email}
                  </a>
                </dd>
              </div>
              {company.offices.map((o) => (
                <div key={o.label}>
                  <dt className="text-sm font-semibold text-accent">{o.label}</dt>
                  <dd>{o.lines.join(" ")}</dd>
                </div>
              ))}
              <div>
                <dt className="text-sm font-semibold text-accent">Office hours</dt>
                <dd>{company.hours}</dd>
              </div>
            </dl>
          </div>
          <ContactForm defaultType={type} />
        </div>
      </section>
    </>
  );
}
