import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";

import { CompanyPanel, PartnersPanel, ProductsPanel, SolutionsPanel, menuPaths, type MenuKey } from "@/components/layout/NavMenus";
import { cn } from "@/lib/utils";
import { returnToHomeTop } from "@/lib/home-link";

export type NavItem = { readonly to: string; readonly label: string } | { readonly menu: MenuKey; readonly label: string };
type Box = { left: number; width: number } | null;

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const matches = (pathname: string, to: string) => (to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`));
const isActive = (pathname: string, item: NavItem) =>
  "menu" in item ? menuPaths[item.menu].some((p) => matches(pathname, p)) : matches(pathname, item.to);

const panels: Record<MenuKey, (props: { onNavigate: () => void }) => React.ReactNode> = {
  solutions: SolutionsPanel,
  products: ProductsPanel,
  partners: PartnersPanel,
  company: CompanyPanel,
};

/**
 * Desktop navigation with two sliding indicators:
 * - a flat box that glides to whichever link the pointer (or keyboard focus) is on,
 * - an orange tab line on the navbar's bottom edge under the current page, sliding when you navigate.
 * Items with a `menu` open a dropdown panel on hover, click or keyboard.
 */
export function NavLinks({ links }: { links: readonly NavItem[] }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const closeTimer = useRef<number | undefined>(undefined);
  const [hoverBox, setHoverBox] = useState<Box>(null);
  const [activeBox, setActiveBox] = useState<Box>(null);
  const [ready, setReady] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);

  const measure = useCallback((index: number): Box => {
    const list = listRef.current;
    const el = itemRefs.current[index];
    if (!list || !el) return null;
    const a = list.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return { left: b.left - a.left, width: b.width };
  }, []);

  const activeIndex = links.findIndex((l) => isActive(pathname, l));

  // Place the current-page bar, and keep it right when fonts load or the window resizes.
  useIsoLayoutEffect(() => {
    const update = () => setActiveBox(activeIndex >= 0 ? measure(activeIndex) : null);
    update();
    const raf = requestAnimationFrame(() => setReady(true)); // no slide-in on first paint
    window.addEventListener("resize", update);
    void document.fonts?.ready.then(update);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", update); };
  }, [activeIndex, measure]);

  // Close any dropdown on navigation, outside click or Escape.
  useEffect(() => setOpenMenu(null), [pathname]);
  useEffect(() => {
    if (!openMenu) return;
    const onPointer = (e: PointerEvent) => { if (!listRef.current?.contains(e.target as Node)) setOpenMenu(null); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const index = links.findIndex((l) => "menu" in l && l.menu === openMenu);
      setOpenMenu(null);
      itemRefs.current[index]?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [openMenu, links]);

  const openWithIntent = (menu: MenuKey) => { window.clearTimeout(closeTimer.current); setOpenMenu(menu); };
  const closeWithIntent = () => { window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160); };

  const linkClass = "navigation-link px-3 py-3 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground";

  return (
    <ul
      ref={listRef}
      className={cn("navigation-links relative ml-auto hidden items-center gap-0.5 self-stretch xl:flex", ready && "is-ready")}
      onMouseLeave={() => setHoverBox(null)}
    >
      <span
        aria-hidden
        className={cn("nav-hover-pill", hoverBox && "is-visible")}
        style={hoverBox ? { transform: `translateX(${hoverBox.left}px)`, width: hoverBox.width } : undefined}
      />
      <span
        aria-hidden
        className={cn("nav-active-bar", activeBox && "is-visible")}
        style={activeBox ? { transform: `translateX(${activeBox.left + 12}px)`, width: Math.max(activeBox.width - 24, 0) } : undefined}
      />
      {links.map((link, i) => {
        const track = { onMouseEnter: () => setHoverBox(measure(i)), onFocus: () => setHoverBox(measure(i)), onBlur: () => setHoverBox(null) };
        if ("menu" in link) {
          const open = openMenu === link.menu;
          const Panel = panels[link.menu];
          const panelId = `nav-menu-${link.menu}`;
          return (
            <li key={link.menu} className="relative z-[1]" onMouseEnter={() => openWithIntent(link.menu)} onMouseLeave={closeWithIntent}>
              <button
                ref={(el) => { itemRefs.current[i] = el; }}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenMenu(open ? null : link.menu)}
                {...track}
                className={cn(linkClass, "nav-trigger", (open || i === activeIndex) && "text-foreground", i === activeIndex && "is-current")}
              >
                {link.label}
                <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} />
              </button>
              <div
                id={panelId}
                hidden={!open}
                className="nav-dropdown absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
              >
                <div className="nav-dropdown-panel rounded-xl border border-border bg-popover px-4 pb-3 pt-4 text-popover-foreground shadow-[var(--shadow-lift)]">
                  <Panel onNavigate={() => setOpenMenu(null)} />
                </div>
              </div>
            </li>
          );
        }
        return (
          <li key={link.to} className="relative z-[1]">
            <Link
              ref={(el) => { itemRefs.current[i] = el; }}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              onClick={link.to === "/" ? (e) => returnToHomeTop(e, pathname) : undefined}
              {...track}
              className={linkClass}
              activeProps={{ className: "text-foreground", "aria-current": "page" }}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
