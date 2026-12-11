import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/layout/PageHeader";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Terms & Conditions | A² Technologies" },
      {
        name: "description",
        content:
          "Terms and conditions covering internships, client projects, confidentiality and conduct at A² Technologies.",
      },
      { property: "og:title", content: "Terms & Conditions — A² Technologies" },
      { property: "og:description", content: "Internships, client projects, confidentiality and conduct." },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: TermsPage,
});

const sections = [
  {
    heading: "Internship applications",
    body: "Submitting an application does not guarantee an internship. We review each application and confirm any offer in writing.",
  },
  {
    heading: "Internship terms",
    body: "The duration, responsibilities and other terms of an internship are set out in the written offer. An internship is not a guarantee of employment.",
  },
  {
    heading: "Client projects",
    body: "The scope, timelines, fees and ownership of project work are agreed in writing with each client before work begins.",
  },
  {
    heading: "Confidentiality",
    body: "Interns may work with client information. They must keep it confidential and use it only for the work assigned to them.",
  },
  {
    heading: "Code of conduct",
    body: "Interns are expected to treat colleagues and clients with respect, submit their own work and use company systems only for assigned work.",
  },
  {
    heading: "Website content",
    body: "The content of this website belongs to A² Technologies and may not be copied or redistributed without permission.",
  },
];

function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms and conditions"
        description="Last updated 11 December 2026. These terms apply to internship applicants, interns, clients and visitors to this website."
      />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <ol className="space-y-10">
          {sections.map((s, i) => (
            <li key={s.heading}>
              <h2 className="font-display text-lg font-bold">
                <span className="text-accent">{i + 1}.</span> {s.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
