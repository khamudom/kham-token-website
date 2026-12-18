/* kham.udom portfolio, runs on @charm-ux/core, the open-source design system I contribute to */
import "../charm";

import { initTokenPanel } from "../lib/tokens";
import { initVideoFacades } from "../lib/effects";

initTokenPanel();
document.addEventListener("astro:page-load", initVideoFacades);

// Keep the current theme and skip the first-load fade during a route swap.
document.addEventListener("astro:before-swap", (event) => {
  const root = document.documentElement;
  const next = event.newDocument.documentElement;
  next.style.cssText = root.style.cssText;
  next.dataset.theme = root.dataset.theme;
  next.toggleAttribute("data-anchor-load", Boolean(event.to.hash));
  next.setAttribute("data-route-swap", "");
});

// On Home the brand is a local anchor. Keep the page visible as it slides in.
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element) || !event.target.closest('.brand[href="#top"]')) return;
  if (!(event instanceof MouseEvent) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelector(".horizon-inner")?.animate(
    [{ transform: "translateY(1rem)" }, { transform: "translateY(0)" }],
    { duration: 440, easing: "cubic-bezier(0.35, 0, 0.2, 1)" },
  );
});
