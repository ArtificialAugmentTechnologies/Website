import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { collaborations, mouAnnouncements, type MouAnnouncement } from "@/data/company-pages";
import { cn } from "@/lib/utils";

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
    <>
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

      <section
        aria-labelledby="mou-announcements"
        className="border-t border-border bg-muted/50 px-[max(5vw,16px)] py-[clamp(48px,7vw,96px)]"
      >
        <div className="mx-auto max-w-[1240px]">
          <p className="eyebrow">Latest MoUs</p>
          <h2 id="mou-announcements" className="type-h2 mt-3">
            Recent college partnerships
          </h2>
          <div className="mt-[clamp(28px,4vw,48px)] divide-y divide-border">
            {mouAnnouncements.map((mou, i) => (
              <MouArticle key={mou.postUrl} mou={mou} posterRight={i % 2 === 0} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** One MoU. Posters alternate sides from tablet width up, starting on the right; on phones they come first. */
function MouArticle({ mou, posterRight }: { mou: MouAnnouncement; posterRight: boolean }) {
  const { poster } = mou;
  return (
    <article
      className={cn(
        "grid items-center gap-[clamp(28px,5vw,64px)] py-[clamp(32px,5vw,56px)] first:pt-0 last:pb-0",
        poster && (posterRight ? "md:grid-cols-[1.15fr_0.85fr]" : "md:grid-cols-[0.85fr_1.15fr]"),
      )}
    >
      {poster && (
        <Reveal variant="up" className={cn(posterRight && "md:order-last")}>
          <img
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            loading="lazy"
            className="mx-auto w-full max-w-md rounded-2xl border border-border shadow-[var(--shadow-lift)]"
          />
        </Reveal>
      )}
      <div className={cn(!poster && "max-w-[900px]")}>
        <h3 className="max-w-[28ch] font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-tight tracking-[-0.02em]">
          {mou.title}
        </h3>
        <p className="mt-4 font-mono text-sm text-muted-foreground">
          <time dateTime={mou.date}>{mou.dateLabel}</time> · {mou.place}
        </p>
        <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-muted-foreground">
          {mou.summary}
        </p>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {mou.signatories.map((p) => (
            <li key={p.name} className="border-l-2 border-primary pl-3">
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground">{p.role}</p>
            </li>
          ))}
        </ul>

        <h4 className="mt-8 text-base font-semibold">What this partnership brings</h4>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          {mou.benefits.map((b, i) => (
            <li key={b.title} className="rounded-[14px] border border-border bg-card p-4">
              <span className="font-mono text-sm font-semibold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-1 font-semibold leading-snug">{b.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{b.body}</p>
            </li>
          ))}
        </ol>

        <a
          href={mou.postUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-7 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
        >
          Read the announcement on LinkedIn <ArrowUpRight aria-hidden className="size-4" />
          <span className="sr-only">: {mou.partner}</span>
        </a>
      </div>
    </article>
  );
}
