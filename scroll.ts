import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function registerLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function scrollToTarget(target: string | HTMLElement | number): void {
  if (typeof window === "undefined") return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const element =
    typeof target === "number"
      ? null
      : typeof target === "string"
        ? document.querySelector<HTMLElement>(target)
        : target;

  if (lenisInstance && !prefersReduced) {
    const scrollTarget = typeof target === "string" ? element ?? target : target;
    lenisInstance.scrollTo(scrollTarget, {
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: prefersReduced ? "auto" : "smooth" });
    return;
  }

  if (element) {
    element.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  }
}
