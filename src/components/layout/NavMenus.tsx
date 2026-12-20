import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building,
  ChevronDown,
  GraduationCap,
  Handshake,
  Layers,
  School,
  Users,
} from "lucide-react";

import { partners, products, solutionGroups } from "@/data/offerings";
import { cn } from "@/lib/utils";

export type MenuKey = "solutions" | "products" | "partners" | "company";

/** Section paths each dropdown owns, used to mark the trigger as the current page. */
export const menuPaths: Record<MenuKey, string[]> = {
  solutions: ["/solutions"],
  products: ["/products"],
  partners: ["/partners"],
  company: ["/about", "/internships", "/team", "/services", "/collaborations"],
};

/** Company menu: who we are, what we do and who we work with. */
const companyLinks = [
  { to: "/about", label: "About", note: "Who we are and how we work", icon: Building },
  { to: "/services", label: "Services", note: "Six ways we put AI to work for you", icon: Layers },
  { to: "/collaborations", label: "Collaborations", note: "Colleges, tech parks and MoUs", icon: School },
  { to: "/internships", label: "Internships", note: "Work on real client projects", icon: GraduationCap },
  { to: "/team", label: "Team", note: "The people behind the projects", icon: Users },
] as const;

const itemClass =
  "group/item flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[0.8125rem] font-medium text-popover-foreground transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-2 focus-visible:outline-primary";
const iconClass =
  "flex shrink-0 text-primary transition-transform group-hover/item:scale-110";

/** Solutions menu: every solution, grouped, with a link to the overview page. */
export function SolutionsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="w-[min(42rem,calc(100vw-2rem))] space-y-3">
      {solutionGroups.map((group) => (
        <div key={group.label}>
          <p className="label-mono px-2 text-[0.62rem] text-primary">{group.label}</p>
          <ul className="mt-1 grid grid-cols-2 gap-x-2 lg:grid-cols-3">
            {group.solutions.map((s) => (
              <li key={s.slug}>
                <Link to="/solutions/$slug" params={{ slug: s.slug }} onClick={onNavigate} className={cn(itemClass, "whitespace-nowrap")}>
                  <span className={iconClass}><s.icon aria-hidden className="size-[1.05rem]" strokeWidth={1.75} /></span>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="flex justify-end border-t border-border pt-3">
        <Link to="/solutions" onClick={onNavigate} className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-primary hover:underline">
          View all solutions <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}

/** Products & Platforms menu. */
export function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <ul className="w-72 space-y-1">
      {products.map((p) => (
        <li key={p.slug}>
          <Link to="/products/$slug" params={{ slug: p.slug }} onClick={onNavigate} className={cn(itemClass, "items-start")}>
            <span className={iconClass}><p.icon aria-hidden className="size-[1.05rem]" strokeWidth={1.75} /></span>
            <span>
              <span className="block">{p.name}</span>
              <span className="mt-0.5 block text-[0.72rem] font-normal leading-snug text-muted-foreground">{p.tagline}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PartnersPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <ul className="w-60">
      {partners.map((p) => (
        <li key={p.slug}>
          <Link to="/partners/$slug" params={{ slug: p.slug }} onClick={onNavigate} className={cn(itemClass, "items-start")}>
            <span className={iconClass}><Handshake aria-hidden className="size-[1.05rem]" strokeWidth={1.75} /></span>
            <span>
              <span className="block font-display tracking-wide">{p.name}</span>
              <span className="mt-0.5 block text-[0.72rem] font-normal text-muted-foreground">{p.location}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CompanyPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <ul className="grid w-[min(30rem,calc(100vw-2rem))] grid-cols-2 gap-x-2 gap-y-1">
      {companyLinks.map((l) => (
        <li key={l.to}>
          <Link to={l.to} onClick={onNavigate} className={cn(itemClass, "items-start")}>
            <span className={iconClass}><l.icon aria-hidden className="size-[1.05rem]" strokeWidth={1.75} /></span>
            <span>
              <span className="block">{l.label}</span>
              <span className="mt-0.5 block text-[0.72rem] font-normal leading-snug text-muted-foreground">{l.note}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const mobileLink = "block rounded-md px-3 py-2.5 text-[0.95rem] text-muted-foreground hover:bg-muted hover:text-foreground";

const summaryClass =
  "flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground";

/** Collapsible section of the mobile menu for one dropdown. */
export function MobileMenuSection({ menu, label }: { menu: MenuKey; label: string }) {
  return (
    <li>
      <details className="group">
        <summary className={summaryClass}>
          {label} <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="pb-2 pl-3">
          {menu === "solutions" &&
            solutionGroups.map((group) => (
              <div key={group.label} className="mt-2">
                <p className="label-mono px-3 text-[0.68rem] text-primary">{group.label}</p>
                <ul>
                  {group.solutions.map((s) => (
                    <li key={s.slug}>
                      <Link to="/solutions/$slug" params={{ slug: s.slug }} className={mobileLink}>{s.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          {menu === "solutions" && (
            <Link to="/solutions" className={cn(mobileLink, "font-semibold text-primary")}>View all solutions</Link>
          )}
          {menu === "products" && (
            <ul>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} className={mobileLink}>{p.name}</Link>
                </li>
              ))}
            </ul>
          )}
          {menu === "partners" && (
            <ul>
              {partners.map((p) => (
                <li key={p.slug}>
                  <Link to="/partners/$slug" params={{ slug: p.slug }} className={mobileLink}>{p.name}</Link>
                </li>
              ))}
            </ul>
          )}
          {menu === "company" && (
            <ul>
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={mobileLink}>{l.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </details>
    </li>
  );
}
