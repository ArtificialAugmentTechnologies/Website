import type { TeamMember } from "@/data/team";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="card-lift flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className="flex size-14 shrink-0 items-center justify-center rounded-full border border-border bg-accent-soft font-display text-lg font-semibold text-accent-foreground"
        >
          {initials(member.name)}
        </span>
        <div>
          <h3 className="font-display text-base font-semibold leading-tight">{member.name}</h3>
          <p className="mt-1 text-sm font-medium text-secondary">{member.designation}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>

      {member.qualification || member.experience ? (
        <dl className="mt-4 space-y-1.5 text-xs text-muted-foreground">
          {member.qualification ? (
            <div className="flex gap-2">
              <dt className="font-semibold text-foreground">Background</dt>
              <dd>{member.qualification}</dd>
            </div>
          ) : null}
          {member.experience ? (
            <div className="flex gap-2">
              <dt className="font-semibold text-foreground">Experience</dt>
              <dd>{member.experience}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {member.skills.map((s) => (
          <li
            key={s}
            className="rounded-md bg-accent-soft px-2 py-1 text-[0.7rem] font-medium text-accent-foreground"
          >
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}

function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  const first = parts[0]?.charAt(0) ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.charAt(0) ?? "") : "";
  return (first + last).toUpperCase();
}
