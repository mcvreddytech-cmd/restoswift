export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs once, the first time enough of the element is on screen. */
export function onFirstView(el: Element, run: () => void, threshold = 0.4): void {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        run();
      }
    },
    { threshold },
  );
  io.observe(el);
}

/** Toggles a class while the element is on screen, so looping motion stops when nobody can see it. */
export function trackVisibility(el: Element, className = 'in-view'): void {
  new IntersectionObserver((entries) => {
    for (const e of entries) el.classList.toggle(className, e.isIntersecting);
  }).observe(el);
}
