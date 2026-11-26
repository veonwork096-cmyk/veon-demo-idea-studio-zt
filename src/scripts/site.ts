// Small page behaviours: header state, mobile menu, direction switcher, bottom action bar.
// Everything works as plain anchors and visible content without this script.

const header = document.querySelector<HTMLElement>("[data-hdr]");
const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
const nav = document.querySelector<HTMLElement>("[data-nav]");

// Header hairline after scrolling.
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Mobile menu.
if (burger && nav) {
  const setOpen = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    if (open) nav.setAttribute("data-open", ""); else nav.removeAttribute("data-open");
  };
  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setOpen(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 64rem)").addEventListener("change", () => setOpen(false));
}

// Direction switcher: tabs-like list on wide screens, accordion on phones. One direction open at a time.
const dirs = Array.from(document.querySelectorAll<HTMLElement>("[data-dir]"));
const wide = window.matchMedia("(min-width: 64rem)");
const openDir = (target: HTMLElement | null, toggle = false) => {
  if (!target) return;
  const wasOpen = target.classList.contains("is-open");
  for (const d of dirs) {
    const open = d === target ? (toggle && !wide.matches ? !wasOpen : true) : false;
    d.classList.toggle("is-open", open);
    d.querySelector("button")?.setAttribute("aria-expanded", String(open));
  }
};
for (const d of dirs) {
  d.querySelector("button")?.addEventListener("click", () => openDir(d, true));
}
// Links from the hero scheme (#dir-…) open the matching direction.
const fromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id.startsWith("dir-")) return;
  openDir(document.getElementById(id)?.closest<HTMLElement>("[data-dir]") ?? null);
};
window.addEventListener("hashchange", fromHash);
fromHash();
document.querySelectorAll<HTMLAnchorElement>('a[href^="#dir-"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href")!.slice(1);
    openDir(document.getElementById(id)?.closest<HTMLElement>("[data-dir]") ?? null);
    // Wide screens: the open line sits next to the list, so show the whole block from its heading.
    if (wide.matches) {
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      document.getElementById("locations")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      document.getElementById(id)?.querySelector("button")?.focus({ preventScroll: true });
    }
  }),
);

// Bottom action bar on phones: shown once the first screen is passed.
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  const setHidden = (hidden: boolean) => { bar.classList.toggle("is-hidden", hidden); bar.inert = hidden; };
  setHidden(true);
  new IntersectionObserver(([e]) => {
    if (e) setHidden(e.isIntersecting);
  }, { threshold: 0.05 }).observe(hero);
}
