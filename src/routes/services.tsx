import { createFileRoute } from "@tanstack/react-router";

import { ContactBand } from "@/components/EngagementSections";
import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/data/company-pages";

const description =
  "Product development, AI for MSMEs, process automation, software support, the Industry AI Program and IoT development from A² Technologies.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "A² Technologies — Services" },
      { name: "description", content: description },
      { property: "og:title", content: "Six ways A² Technologies puts AI to work for you" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="px-[max(5vw,16px)] py-[clamp(48px,7vw,96px)]">
        <div className="mx-auto max-w-[1240px]">
          <p className="eyebrow">Services</p>
          <h1 className="type-h2 mt-3 max-w-[20ch]">Six ways we put AI to work for you</h1>
          <p className="mt-3.5 max-w-[62ch] text-[17px] leading-relaxed text-muted-foreground">
            From a single automated report to a full product, we start with your business problem
            and pick the simplest, lowest-cost way to solve it.
          </p>
          <ul className="mt-10 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal
                as="li"
                key={s.name}
                variant="up"
                delay={i * 70}
                className="card-lift rounded-2xl border border-border bg-card p-[26px]"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-surface text-surface-foreground">
                  <s.icon aria-hidden className="size-[26px]" strokeWidth={1.8} />
                </span>
                <h2 className="mb-2 mt-4 font-display text-[22px] font-bold leading-tight">
                  {s.name}
                </h2>
                <p className="text-[15.5px] text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
