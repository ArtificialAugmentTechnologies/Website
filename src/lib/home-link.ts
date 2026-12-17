import type { MouseEvent } from "react";

/** Fired when a Home link is clicked while already on the homepage, so the hero animation restarts. */
export const HOME_REPLAY_EVENT = "a2:home-replay";

/**
 * Click handler for links to "/". The router ignores a link to the page you are already on,
 * so on the homepage this scrolls back to the hero and replays its animation instead.
 */
export function returnToHomeTop(event: MouseEvent, pathname: string) {
  if (pathname !== "/") return;
  // Leave modified clicks (new tab, new window) to the browser.
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
    return;
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  window.dispatchEvent(new Event(HOME_REPLAY_EVENT));
}
