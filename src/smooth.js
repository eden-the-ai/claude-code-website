// Global smooth scroll (Lenis) + GSAP ScrollTrigger sync.
//
// Lenis owns smooth scrolling site-wide; GSAP ScrollTrigger drives the
// scroll-linked animations. They're synced with the documented pattern:
// lenis.on('scroll', ScrollTrigger.update) + driving Lenis from gsap.ticker.
// prefers-reduced-motion disables the hijack entirely (native scroll).

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll to a number (px), an element, or a selector. Falls back to native
// scrolling when Lenis is inactive (reduced motion / SSR).
export function scrollTo(target, opts = {}) {
  if (lenis) { lenis.scrollTo(target, opts); return; }
  if (typeof window === 'undefined') return;
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: opts.immediate ? 'auto' : 'smooth' });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (el) el.scrollIntoView({ behavior: opts.immediate ? 'auto' : 'smooth' });
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced()) return;
    lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenis = null; };
  }, []);
}
