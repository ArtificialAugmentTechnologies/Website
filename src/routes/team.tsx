import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/layout/PageHeader";
import { TeamCard } from "@/components/cards/TeamCard";
import { team } from "@/data/team";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "A² Technologies — Our Team" },
      {
        name: "description",
        content:
          "Meet the A² Technologies team: leadership, mentors and interns delivering AI and software projects for clients.",
      },
      { property: "og:title", content: "The A² Technologies team" },
      {
        property: "og:description",
        content: "Leadership, mentors and interns delivering AI and software projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our team"
        title="The people behind the projects"
        description="Meet the leadership, mentors and interns who deliver our client projects."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <TeamCard key={m.slug} member={m} />
          ))}
        </div>
      </div>
    </>
  );
}
