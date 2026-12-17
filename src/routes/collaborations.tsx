import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/motion/Reveal";
import { collaborations } from "@/data/company-pages";

const description =
  "A² Technologies signs MoUs with colleges for AI programs, workshops and hackathons, and works with tech parks to bring AI to MSMEs.";

export const Route = createFileRoute("/collaborations")({
  head: () => ({
    meta: [
      { title: "A² Technologies — Collaborations" },
      { name: "description", content: description },
      { property: "og:title", content: "A² Technologies — Working with colleges and industry" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CollaborationsPage,
});

function CollaborationsPage() {
  return (
    <section className="px-[max(5vw,16px)] py-[clamp(48px,7vw,96px)]">
      <div className="mx-auto grid max-w-[1240px] items-start gap-[clamp(28px,5vw,64px)] md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Collaborations</p>
          <h1 className="type-h2 mt-3 max-w-[20ch]">Working with colleges and industry</h1>
          <p className="mt-3.5 max-w-[62ch] text-[17px] leading-relaxed text-muted-foreground">
            We sign MoUs with colleges to run AI awareness programs, workshops, hackathons and
            hiring assessments, and collaborate with tech parks to bring AI to MSMEs.
          </p>
          <p className="mt-6 text-[15.5px] text-muted-foreground">
            Our team has also served as chief guest at Mahendra Institute of Technology and as AI
            hackathon jury at KSR College of Engineering.
          </p>
        </div>
        <ul className="grid gap-3.5 sm:grid-cols-2">
          {collaborations.map((c, i) => (
            <Reveal
              as="li"
              key={c.name}
              variant="up"
              delay={i * 80}
              className="card-lift rounded-[14px] border border-border bg-card p-5"
            >
              <h2 className="font-display text-lg font-bold leading-tight">{c.name}</h2>
              <p className="mt-1 text-[14.5px] text-muted-foreground">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
