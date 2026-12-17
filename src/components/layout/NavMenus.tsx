import { useState } from "react";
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

export type MenuKey = "applications" | "partners" | "company";

/** Section paths each dropdown owns, used to mark the trigger as the current page. */
export const menuPaths: Record<MenuKey, string[]> = {
  applications: ["/solutions", "/products"],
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

/** Applications mega menu: Solutions and Products & Platforms tabs. */
export function ApplicationsPanel({ onNavigate }: { onNavigate: () => void }) {
  const [tab, setTab] = useState<"solutions" | "products">("solutions");
  const tabs = [
    { key: "solutions", label: "Solutions" },
    { key: "products", label: "Products & Platforms" },
  ] as const;

  return (
    <div className="w-[min(42rem,calc(100vw-2rem))]">
      <div role="tablist" aria-label="Applications" className="flex gap-6 border-b border-border px-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`apps-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`apps-panel-${t.key}`}
            onClick={() => setTab(t.key)}
            onMouseEnter={() => setTab(t.key)}
            className={cn(
              "-mb-px border-b-2 pb-2.5 text-[0.8125rem] font-semibold transition-colors",
              tab === t.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "solutions" ? (
        <div role="tabpanel" id="apps-panel-solutions" aria-labelledby="apps-tab-solutions" className="mt-3.5 space-y-3">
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
      ) : (
        <ul role="tabpanel" id="apps-panel-products" aria-labelledby="apps-tab-products" className="mt-3.5 grid grid-cols-2 gap-x-2 gap-y-1 lg:grid-cols-3">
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
      )}
    </div>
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

/** Collapsible Applications, Partners and Company sections for the mobile menu. */
export function MobileMenuSections() {
  return (
    <>
      <li>
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            Applications <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <div className="pb-2 pl-3">
            {solutionGroups.map((group) => (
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
            <p className="label-mono mt-3 px-3 text-[0.68rem] text-primary">Products & Platforms</p>
            <ul>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} className={mobileLink}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </li>
      <li>
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            Partners <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="pb-2 pl-3">
            {partners.map((p) => (
              <li key={p.slug}>
                <Link to="/partners/$slug" params={{ slug: p.slug }} className={mobileLink}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </details>
      </li>
      <li>
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            Company <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="pb-2 pl-3">
            {companyLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={mobileLink}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </details>
      </li>
    </>
  );
}
