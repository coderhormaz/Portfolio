"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    /* Arriving from another page with a hash (e.g. /about → /#work):
       sync Lenis to the target section so it doesn't fight the native jump. */
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== "#") {
      const el = document.getElementById(initialHash.slice(1));
      if (el) {
        requestAnimationFrame(() =>
          lenis.scrollTo(el as HTMLElement, { immediate: true, offset: 0 })
        );
      }
    }

    const onClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.getElementById(id.slice(1));
      if (el) {
        e.preventDefault();
        // CSS scroll-margin-top already offsets anchors; keep Lenis in sync with it
        lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.5 });
      }
    };
    document.addEventListener("click", onClick);

    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("lenis:stop", stop);
    window.addEventListener("lenis:start", start);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      window.removeEventListener("lenis:stop", stop);
      window.removeEventListener("lenis:start", start);
      lenis.destroy();
    };
  }, []);
  return null;
}
