import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import a2LogoLoader from "@/assets/images/A2-logo-loader-v2.gif";
import { BrandLogo } from "@/components/BrandLogo";
import { company } from "@/data/company";
import { partners, products } from "@/data/offerings";

const companyLinks = [
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/collaborations", label: "Collaborations" },
  { to: "/internships", label: "Internships" },
  { to: "/team", label: "Team" },
  { to: "/careers", label: "Careers & contact" },
  { to: "/faq", label: "FAQ" },
] as const;

const headingClass = "text-base font-semibold tracking-normal text-surface-foreground";

/** Site footer: company summary, link columns, contact details and a copyright bar. */
export function Footer() {
  return (
    <footer className="site-footer mt-24">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-10 px-4 py-14 text-sm sm:px-6 lg:grid-cols-[1.35fr_0.9fr_0.9fr_1.7fr] lg:gap-x-12 lg:px-8">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <img
              src={a2LogoLoader}
              alt=""
              width={600}
              height={600}
              loading="lazy"
              className="size-10 shrink-0 rounded-lg object-cover"
            />
            <BrandLogo className="text-base text-surface-foreground" />
          </div>
          <p className="mt-4 max-w-sm leading-relaxed">{company.description}</p>
          <ul className="mt-5 flex gap-5">
            {company.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link font-medium"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className={headingClass}>Company</h2>
          <ul className="mt-4 space-y-2.5">
            {companyLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="footer-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Products</h2>
          <ul className="mt-4 space-y-2.5">
            {products.map((p) => (
              <li key={p.slug}>
                <Link to="/products/$slug" params={{ slug: p.slug }} className="footer-link">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className={`mt-8 ${headingClass}`}>Partners</h2>
          <ul className="mt-4 space-y-2.5">
            {partners.map((p) => (
              <li key={p.slug}>
                <Link to="/partners/$slug" params={{ slug: p.slug }} className="footer-link">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className={headingClass}>Contact</h2>
          <address className="mt-4 space-y-4 not-italic leading-relaxed">
            {company.offices.map((o) => (
              <p key={o.label} className="flex gap-2.5">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                <span>
                  <span className="font-medium text-surface-foreground">{o.label}</span>
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </p>
            ))}
            <p className="flex gap-2.5">
              <Phone aria-hidden className="mt-1 size-4 shrink-0" />
              <span>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="footer-link">
                  {company.phone}
                </a>
                <span className="block">{company.hours}</span>
              </span>
            </p>
            <p className="flex gap-2.5">
              <Mail aria-hidden className="mt-1 size-4 shrink-0" />
              <a href={`mailto:${company.email}`} className="footer-link min-w-0 wrap-anywhere">
                {company.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-(--nav-line)">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          {/* Keeps the links clear of the floating motion button until the margins are wide enough. */}
          <div className="flex gap-6 sm:pr-14 min-[1400px]:pr-0">
            <Link to="/privacy" className="footer-link">
              Privacy policy
            </Link>
            <Link to="/terms" className="footer-link">
              Terms &amp; conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
