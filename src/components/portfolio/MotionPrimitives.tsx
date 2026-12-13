"use client";

import { useEffect, useRef } from "react";

/**
 * Single shared IntersectionObserver for all [data-reveal] elements.
 * Allows Server Components to participate in GPU-only reveal transitions
 * without shipping client JS per section.
 */
export function RevealObserver() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (elements.length === 0) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      for (const el of elements) {
        el.classList.add("is-visible");
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay;
            if (delay) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}

/**
 * 1px monochrome top reading progress hairline driven purely via GPU scaleX().
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-px bg-white/[0.06] pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-white/60"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/**
 * Subtle monochrome architectural crosshair that tracks pointer coordinates
 * on fine-pointer desktops via GPU translate3d() with zero React re-renders.
 */
export function HeroCrosshair() {
  const hLineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const section = document.getElementById("home");
    if (!section) return;

    let rafId = 0;
    let clientX = 0;
    let clientY = 0;

    const render = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const x = Math.round(clientX - rect.left);
      const y = Math.round(clientY - rect.top);
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      if (hLineRef.current) {
        hLineRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
        hLineRef.current.style.opacity = "1";
      }
      if (vLineRef.current) {
        vLineRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
        vLineRef.current.style.opacity = "1";
      }
      if (coordsRef.current) {
        coordsRef.current.textContent = `X:${String(x).padStart(4, "0")} Y:${String(y).padStart(4, "0")}`;
      }
    };

    const onMove = (e: PointerEvent) => {
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onLeave = () => {
      if (hLineRef.current) hLineRef.current.style.opacity = "0";
      if (vLineRef.current) vLineRef.current.style.opacity = "0";
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden hidden lg:block"
    >
      <div
        ref={hLineRef}
        className="absolute top-0 left-0 right-0 h-px bg-white/[0.045] opacity-0 transition-opacity duration-300"
      />
      <div
        ref={vLineRef}
        className="absolute top-0 bottom-0 left-0 w-px bg-white/[0.045] opacity-0 transition-opacity duration-300"
      />
      <span
        ref={coordsRef}
        className="absolute bottom-6 right-16 font-mono text-[10px] tracking-widest text-white/30 tabular-nums select-none"
      >
        X:0000 Y:0000
      </span>
    </div>
  );
}
