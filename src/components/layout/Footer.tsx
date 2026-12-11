import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import a2LogoLoader from "@/assets/images/A2-logo-loader-v2.gif";
import { BrandLogo } from "@/components/BrandLogo";
import { company, workAreas } from "@/data/company";

const quickLinks = [
  { to: "/about", label: "About us" },
  { to: "/internships", label: "Internships" },
  { to: "/team", label: "Team" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="surface-panel mt-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg sm:size-10">
              <img
                src={a2LogoLoader}
                alt=""
                aria-hidden="true"
                width={600}
                height={600}
                loading="lazy"
                className="size-full object-cover"
              />
            </span>
            <BrandLogo className="text-base" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-surface-foreground/70">
            {company.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {company.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-md border border-surface-foreground/20 px-3 py-1.5 text-xs font-medium text-surface-foreground/80 transition-colors hover:border-accent hover:text-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-display text-sm font-semibold tracking-wide text-accent">Quick links</h2>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-surface-foreground/75 transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-accent">What we do</h2>
          <ul className="mt-4 space-y-2.5">
            {workAreas.map((area) => (
              <li key={area.slug} className="text-sm text-surface-foreground/75">
                {area.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-accent">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-surface-foreground/75">
            <p className="flex gap-2.5">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>
                {company.address.line1}
                <br />
                {company.address.line2}
              </span>
            </p>
            <p className="flex gap-2.5">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                {company.phone}
              </a>
            </p>
            <p className="flex gap-2.5">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              <a href={`mailto:${company.email}`} className="hover:text-accent">
                {company.email}
              </a>
            </p>
            <p className="text-surface-foreground/60">{company.hours}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-surface-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-surface-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-accent">
              Privacy policy
            </Link>
            <Link to="/terms" className="hover:text-accent">
              Terms &amp; conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
