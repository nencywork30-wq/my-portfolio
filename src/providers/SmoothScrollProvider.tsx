"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { createHeroIntro } from "@/components/animations/hero-motion";
import { createProjectScenes } from "@/components/animations/project-motion";
import { createSectionEntrances } from "@/components/animations/section-motion";
import { createFooterStrings } from "@/components/animations/footer-strings";

interface SmoothScrollProviderProps { children: ReactNode }

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia(element);
    const progress = element.querySelector("[data-progress]");

    if (progress) {
      media.add("all", () => {
        gsap.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      });
    }

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stopIntro = createHeroIntro(element);
      const stopEntrances = createSectionEntrances(element);
      const stopFooter = createFooterStrings(element);
      element.querySelectorAll("[data-reveal]").forEach((item) => {
        gsap.from(item, {
          y: 23, opacity: 0, duration: 0.72, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 96%", once: true },
        });
      });

      const rail = element.querySelector<HTMLElement>("[data-timeline]");
      const fill = rail?.querySelector("[data-timeline-fill]");
      const ball = rail?.querySelector("[data-timeline-ball]");
      if (rail && fill && ball) {
        gsap.set(ball, { autoAlpha: 1 });
        gsap.timeline({
          defaults: { duration: 1, ease: "none" },
          scrollTrigger: { trigger: rail, start: "top 60%", end: "bottom 60%", scrub: true, invalidateOnRefresh: true },
        })
          .from(fill, { scaleY: 0 }, 0)
          .to(ball, { y: () => rail.clientHeight }, 0);
      }

      const jobs = gsap.utils.toArray<HTMLElement>("[data-job]", element);
      jobs.forEach((job) => {
        gsap.from(job.querySelector("[data-job-card]"), {
          x: 22, opacity: 0, duration: 0.62, ease: "power3.out",
          scrollTrigger: { trigger: job, start: "top 93%", once: true },
        });
        ScrollTrigger.create({
          trigger: job,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: ({ isActive }) => job.toggleAttribute("data-current", isActive),
        });
      });

      element.querySelectorAll("[data-metric]").forEach((metric, index) => {
        gsap.from(metric, {
          y: 28, scale: 0.96, opacity: 0, duration: 0.65, delay: index * 0.08, ease: "power3.out",
          scrollTrigger: { trigger: metric, start: "top 94%", once: true },
        });
        gsap.fromTo(metric.querySelector("[data-metric-shape]"), { x: 14, rotation: -48 }, {
          x: -18, rotation: 42, ease: "none",
          scrollTrigger: { trigger: metric, start: "top bottom", end: "bottom 25%", scrub: 0.65 },
        });
      });

      element.querySelectorAll<HTMLElement>("[data-count]").forEach((counter) => {
        const span = counter.querySelector("[data-count-value]");
        const value = counter.dataset.count ?? "";
        const total = Number.parseInt(value, 10);
        if (!span || !Number.isFinite(total)) return;
        const state = { current: 0 };
        const suffix = value.slice(String(total).length);
        gsap.to(state, {
          current: total, duration: 0.85, ease: "power3.out",
          onUpdate: () => { span.textContent = `${Math.round(state.current)}${suffix}`; },
          scrollTrigger: { trigger: counter, start: "top 92%", once: true },
        });
      });

      element.querySelectorAll("[data-skill-card]").forEach((card) => {
        const badges = card.querySelector("[data-skill-list]")?.children;
        gsap.timeline({ scrollTrigger: { trigger: card, start: "top 96%", end: "center 66%", scrub: 0.3 } })
          .fromTo(card.querySelector("[data-skill-sweep]"), { scaleX: 0, opacity: 0.78 }, { scaleX: 1, opacity: 0, duration: 1, ease: "power2.out" }, 0)
          .from(card.querySelector("[data-skill-icon]"), { rotation: -72, opacity: 0.25, duration: 0.65, ease: "power3.out" }, 0.08)
          .from(badges ?? [], { y: 12, opacity: 0.24, duration: 0.45, stagger: 0.041, ease: "power3.out" }, 0.13);
      });
      createProjectScenes(element);

      const contact = element.querySelector("#contact");
      if (contact) {
        gsap.from(contact.querySelector("[data-contact-card]"), {
          y: 48, rotation: 3, scale: 0.96, opacity: 0, duration: 0.85, ease: "power4.out",
          scrollTrigger: { trigger: contact.querySelector("[data-contact-card]"), start: "top 92%", once: true },
        });
        gsap.fromTo(contact.querySelector("[data-contact-orbit]"), { yPercent: 20, xPercent: 10 }, {
          yPercent: -12, xPercent: -10, ease: "none",
          scrollTrigger: { trigger: contact, start: "top bottom", end: "bottom bottom", scrub: 0.75 },
        });
      }

      return () => {
        stopIntro?.();
        stopEntrances();
        stopFooter?.();
        jobs.forEach((job) => job.removeAttribute("data-current"));
        element.querySelectorAll<HTMLElement>("[data-count]").forEach((counter) => {
          const span = counter.querySelector("[data-count-value]");
          if (span) span.textContent = counter.dataset.count ?? "";
        });
      };
    });

    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: false, anchors: false });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      function navigate(event: MouseEvent) {
        if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !(event.target instanceof Element)) return;
        const link = event.target.closest<HTMLAnchorElement>("a[href^='#']");
        const hash = link?.getAttribute("href");
        if (!hash || hash.length < 2) return;
        const target = document.getElementById(hash.slice(1));
        if (!target) return;
        event.preventDefault();
        if (window.location.hash !== hash) window.history.pushState(null, "", hash);
        if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
        lenis.scrollTo(target);
      }
      document.addEventListener("click", navigate);
      const backdrop = element.querySelector("[data-hero-backdrop]");
      const hero = element.querySelector("#home");
      const masthead = hero?.querySelector("[data-hero-masthead]");
      if (backdrop && hero && masthead) {
        gsap.timeline({ defaults: { duration: 1, ease: "none" }, scrollTrigger: { trigger: hero, start: "top 4.5rem", end: "bottom top", scrub: 0.55 } })
          .to(backdrop, { yPercent: 13, scale: 1.07 }, 0)
          .to(masthead, { xPercent: -5, yPercent: -14 }, 0);
      }
      const projectTilt = gsap.utils.toArray<HTMLElement>("[data-project-visual]", element).map((visual) => {
        const art = visual.querySelector("[data-project-art]");
        if (!art) return;
        gsap.set(art, { transformPerspective: 850 });
        const tiltX = gsap.quickTo(art, "rotationX", { duration: 0.55, ease: "power3.out" });
        const tiltY = gsap.quickTo(art, "rotationY", { duration: 0.55, ease: "power3.out" });
        const tilt = ({ clientX, clientY }: PointerEvent) => {
          const { left, top, width, height } = visual.getBoundingClientRect();
          tiltX(((clientY - top) / height - 0.5) * -16);
          tiltY(((clientX - left) / width - 0.5) * 21);
        };
        const resetTilt = () => { tiltX(0); tiltY(0); };
        visual.addEventListener("pointermove", tilt);
        visual.addEventListener("pointerleave", resetTilt);
        return () => {
          visual.removeEventListener("pointermove", tilt);
          visual.removeEventListener("pointerleave", resetTilt);
        };
      });

      return () => {
        document.removeEventListener("click", navigate);
        projectTilt.forEach((dispose) => dispose?.());
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    let disposed = false;
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
    return () => { disposed = true; media.revert(); };
  }, []);

  return <div ref={root}>{children}</div>;
}
