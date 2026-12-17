import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { ContactBand } from "@/components/EngagementSections";
import { getProduct, products } from "@/data/offerings";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    if (!getProduct(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData && getProduct(loaderData.slug);
    if (!p) return { meta: [{ title: "A² Technologies — Product Not Found" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `A² Technologies — ${p.name}` },
        { name: "description", content: p.summary },
        { property: "og:title", content: `A² Technologies — ${p.name}` },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const product = getProduct(slug)!;
  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      {/* Hero */}
      <section className="surface-panel page-depth">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6 md:py-24">
          <p className="animate-reveal eyebrow text-accent">Products & Platforms</p>
          <span className="animate-reveal mt-7 flex size-20 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent shadow-[var(--shadow-lift)]">
            <product.icon aria-hidden className="size-10" strokeWidth={1.6} />
          </span>
          <h1 className="animate-reveal-late type-h1 mt-6">{product.name}</h1>
          <p className="animate-reveal-late type-body-lg mt-4 text-surface-foreground/80">{product.tagline}</p>
          <div className="animate-reveal-late mt-9">
            <Button asChild variant="gold" size="lg">
              <Link to="/contact" search={{ type: "business" }}>
                Request a walkthrough <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Demo video */}
      {product.video && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
          <Reveal variant="zoom">
            <p className="eyebrow text-center">See it in action</p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-foreground/5 p-2 shadow-[var(--shadow-lift)] sm:p-3">
              <video
                className="aspect-video w-full rounded-xl bg-black"
                src={`${product.video.src}#t=1.3`}
                title={product.video.title}
                aria-label={product.video.title}
                controls
                playsInline
                preload="metadata"
              />
            </div>
          </Reveal>
        </section>
      )}

      {/* Overview and features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <Reveal variant="left">
            <h2 className="type-h2">Built around how your business runs</h2>
            <span className="rule-accent mt-5" aria-hidden />
            <p className="type-body mt-5 text-muted-foreground">{product.summary}</p>
          </Reveal>
          {product.features.length > 0 && (
            <ul className="grid gap-5 sm:grid-cols-2">
              {product.features.map((f, i) => (
                <Reveal
                  as="li"
                  key={f.title}
                  variant="flip"
                  delay={i * 80}
                  className="card-lift rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
                >
                  <CheckCircle2 aria-hidden className="size-6 text-primary" />
                  <h3 className="mt-4 font-display text-base font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Other products */}
      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold">More products</h2>
          <span className="rule-accent mt-4" aria-hidden />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="card-lift group flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-primary">
                    <p.icon aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display font-semibold">{p.name}</span>
                    <span className="block text-sm text-muted-foreground">{p.tagline}</span>
                  </span>
                  <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-16">
        <ContactBand title={`Want to see ${product.name} with your own data?`} body="Book a walkthrough and we'll show you how it fits your business." action="Request a walkthrough" />
      </div>
    </>
  );
}
