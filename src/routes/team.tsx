import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/layout/PageHeader";
import { TeamCard } from "@/components/cards/TeamCard";
import { team } from "@/data/team";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team | A² Technologies" },
      {
        name: "description",
        content:
          "Meet the A² Technologies team working across data, AI, analytics, Power Platform and Copilot development.",
      },
      { property: "og:title", content: "The A² Technologies team" },
      {
        property: "og:description",
        content: "Meet our team across data, AI, Power Platform, analytics and Copilot development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  const byDepartment = team.flatMap((member) =>
    member.departments.map((dept) => ({ ...member, dept }))
  );
  const departments = Array.from(new Set(byDepartment.map((m) => m.dept)));

  return (
    <>
      <PageHeader
        eyebrow="Our team"
        title="The people behind the projects"
        description="Meet our five industry professionals across data, AI, analytics, Power Platform and Copilot development."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {departments.map((dept) => (
          <section key={dept} className="mb-16 last:mb-0">
            <h2 className="font-display text-xl font-bold">{dept}</h2>
            <span className="rule-accent mt-4" aria-hidden />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {byDepartment
                .filter((m) => m.dept === dept)
                .map((m) => (
                  <TeamCard key={`${m.slug}-${dept}`} member={m} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
