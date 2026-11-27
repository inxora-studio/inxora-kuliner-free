"use client";

import { useEffect } from "react";

const revealTargets = [
  ".section-heading",
  ".menu-card",
  ".story-visual",
  ".story-copy",
  ".gallery-photo",
  ".featured-review",
  ".supporting-reviews > figure",
  ".visit-copy",
  ".visit-photo",
  ".footer-lead",
  ".footer-details",
  ".footer-brand-row",
].join(",");

export function MotionEnhancements() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;
    let dispose = () => {};

    function configure() {
      dispose();
      if (
        preference.matches ||
        connection?.saveData ||
        !("IntersectionObserver" in window)
      )
        return;

      const compact =
        window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth < 620;
      const pending = new Set<HTMLElement>();
      const animations = new Map<HTMLElement, Animation>();
      document.documentElement.dataset.motion = "on";

      function reveal(element: HTMLElement, animate: boolean) {
        if (!pending.delete(element)) return;
        observer.unobserve(element);
        element.removeAttribute("data-reveal");

        if (
          animate &&
          !document.hidden &&
          typeof element.animate === "function"
        ) {
          const siblings = element.matches(".menu-card, .gallery-photo")
            ? Array.from(element.parentElement?.children ?? []).indexOf(element)
            : 0;
          const animation = element.animate(
            [
              { opacity: 0, transform: `translateY(${compact ? 8 : 14}px)` },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: compact ? 320 : 460,
              delay: compact ? 0 : (siblings % 3) * 35,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          );
          animations.set(element, animation);
          animation.onfinish = animation.oncancel = () =>
            animations.delete(element);
        }
        if (!pending.size) observer.disconnect();
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) reveal(entry.target as HTMLElement, true);
          }
        },
        { threshold: 0.04 },
      );

      function revealDestination() {
        if (!window.location.hash) return;
        let destination: HTMLElement | null;
        try {
          destination = document.getElementById(
            decodeURIComponent(window.location.hash.slice(1)),
          );
        } catch {
          return;
        }
        if (!destination) return;
        for (const element of pending) {
          if (destination.contains(element) || element.contains(destination))
            reveal(element, false);
        }
        for (const [element, animation] of animations) {
          if (destination.contains(element) || element.contains(destination))
            animation.cancel();
        }
      }

      function revealFocus(event: FocusEvent) {
        if (!(event.target instanceof HTMLElement)) return;
        const element = event.target.closest<HTMLElement>(
          '[data-reveal="pending"]',
        );
        if (element) reveal(element, false);
        for (const [target, animation] of animations) {
          if (target.contains(event.target)) animation.cancel();
        }
      }

      const targets = [
        ...document.querySelectorAll<HTMLElement>(revealTargets),
      ].filter(
        (element) => element.getBoundingClientRect().top >= window.innerHeight,
      );
      for (const element of targets) {
        pending.add(element);
        element.dataset.reveal = "pending";
        observer.observe(element);
      }
      revealDestination();
      if (document.activeElement instanceof HTMLElement) {
        const active = document.activeElement.closest<HTMLElement>(
          '[data-reveal="pending"]',
        );
        if (active) reveal(active, false);
      }
      if (!pending.size) observer.disconnect();
      document.addEventListener("focusin", revealFocus);
      window.addEventListener("hashchange", revealDestination);

      dispose = () => {
        observer.disconnect();
        for (const element of pending) element.removeAttribute("data-reveal");
        pending.clear();
        for (const animation of animations.values()) animation.cancel();
        animations.clear();
        document.removeEventListener("focusin", revealFocus);
        window.removeEventListener("hashchange", revealDestination);
        delete document.documentElement.dataset.motion;
      };
    }

    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      dispose();
    };
  }, []);

  return null;
}
