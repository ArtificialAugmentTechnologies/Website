import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { z } from "zod";

import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { company } from "@/data/company";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ type: z.enum(["business", "internship"]).optional() }),
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "A² Technologies — Contact Us" },
      {
        name: "description",
        content:
          "Contact A² Technologies in Bengaluru or Salem about a client project or an internship.",
      },
      { property: "og:title", content: "Contact A² Technologies" },
      {
        property: "og:description",
        content: "Phone, email, office address and online enquiry form.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { type } = Route.useSearch();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us"
        description="Businesses looking for AI or automation, and college students looking for an internship: reach us by phone, email or the form below."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <div className="space-y-4">
          {company.offices.map((o) => (
            <ContactItem key={o.label} icon={MapPin} title={o.label}>
              {o.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </ContactItem>
          ))}
          <ContactItem icon={Phone} title="Phone">
            <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="hover:text-foreground">
              {company.phone}
            </a>
          </ContactItem>
          <ContactItem icon={Mail} title="Email">
            <a href={`mailto:${company.email}`} className="hover:text-foreground">
              {company.email}
            </a>
          </ContactItem>
          <ContactItem icon={Clock} title="Office hours">
            {company.hours}
          </ContactItem>
        </div>

        <ContactForm defaultType={type} />
      </section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
      <div>
        <h2 className="font-display text-sm font-semibold">{title}</h2>
        <p className="mt-1 text-sm not-italic leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}
