"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { createHeroIntro } from "@/components/animations/hero-motion";
import { createProjectScenes } from "@/components/animations/project-motion";
import { createSectionEntrances } from "@/components/animations/section-motion";
import { createExperienceScene } from "@/components/animations/experience-motion";

const desktopMotion = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const motionPreferences = { motion: "(prefers-reduced-motion: no-preference)", desktop: desktopMotion };

function createScrollScenes(element: HTMLElement, desktop: boolean) {
  const revealEase = desktop ? "power3.out" : "sine.out";
  const stopEntrances = createSectionEntrances(element, desktop);
  const stopExperience = createExperienceScene(element, desktop);
  element.querySelectorAll("[data-reveal]").forEach((item) => {
    gsap.from(item, {
      y: desktop ? 23 : 9, opacity: desktop ? 0 : 1, duration: desktop ? 0.72 : 0.9, ease: revealEase,
      scrollTrigger: { trigger: item, start: "top 96%", once: true },
    });
  });

  element.querySelectorAll("[data-metric]").forEach((metric, index) => {
    gsap.from(metric, {
      y: desktop ? 28 : 10, scale: desktop ? 0.96 : 0.99, opacity: desktop ? 0 : 1,
      duration: desktop ? 0.65 : 0.9, delay: index * 0.08, ease: revealEase,
      scrollTrigger: { trigger: metric, start: "top 94%", once: true },
    });
    gsap.fromTo(metric.querySelector("[data-metric-shape]"), { x: 14, rotation: -48 }, {
      x: -18, rotation: 42, ease: "none",
      scrollTrigger: { trigger: metric, start: "top bottom", end: "bottom 25%", scrub: desktop ? 0.65 : 0.85 },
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
      current: total, duration: desktop ? 0.85 : 1.1, ease: revealEase,
      onUpdate: () => { span.textContent = `${Math.round(state.current)}${suffix}`; },
      scrollTrigger: { trigger: counter, start: "top 92%", once: true },
    });
  });

  element.querySelectorAll("[data-skill-card]").forEach((card) => {
    const badges = card.querySelector("[data-skill-list]")?.children;
    gsap.timeline({ scrollTrigger: { trigger: card, start: "top 96%", end: desktop ? "center 66%" : "center 52%", scrub: desktop ? 0.3 : 0.68 } })
      .fromTo(card.querySelector("[data-skill-sweep]"), { scaleX: 0, opacity: desktop ? 0.78 : 0.5 }, { scaleX: 1, opacity: 0, duration: 1, ease: desktop ? "power2.out" : "sine.inOut" }, 0)
      .from(card.querySelector("[data-skill-icon]"), { rotation: desktop ? -72 : -24, opacity: desktop ? 0.25 : 0.65, duration: 0.65, ease: revealEase }, 0.08)
      .from(badges ?? [], { y: desktop ? 12 : 7, duration: 0.45, stagger: 0.041, ease: revealEase }, 0.13);
  });
  createProjectScenes(element, desktop);

  const contact = element.matches("#contact") ? element : element.querySelector("#contact");
  if (contact) {
    gsap.from(contact.querySelector("[data-contact-card]"), {
      y: desktop ? 48 : 12, rotation: desktop ? 3 : 0, scale: desktop ? 0.96 : 1, opacity: desktop ? 0 : 1,
      duration: desktop ? 0.85 : 1, ease: desktop ? "power4.out" : revealEase,
      scrollTrigger: { trigger: contact.querySelector("[data-contact-card]"), start: "top 92%", once: true },
    });
    gsap.fromTo(contact.querySelector("[data-contact-orbit]"), { yPercent: 20, xPercent: 10 }, {
      yPercent: -12, xPercent: -10, ease: "none",
      scrollTrigger: { trigger: contact, start: "top bottom", end: "bottom bottom", scrub: 0.75 },
    });
  }

  return () => {
    stopEntrances();
    stopExperience?.();
    element.querySelectorAll<HTMLElement>("[data-count]").forEach((counter) => {
      const span = counter.querySelector("[data-count-value]");
      if (span) span.textContent = counter.dataset.count ?? "";
    });
  };
}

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

    media.add(motionPreferences, ({ conditions }) => {
      if (conditions?.motion) return createHeroIntro(element, conditions.desktop);
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const footer = element.querySelector("[data-footer-panel]");
      let active = true;
      let footerContext: gsap.Context | undefined;
      let stopFooter: (() => void) | undefined;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void import("@/components/animations/footer-strings")
          .then(({ createFooterStrings }) => {
            if (!active) return;
            footerContext = gsap.context(() => {
              stopFooter = createFooterStrings(element);
            }, element);
          })
          .catch(() => { /* The static footer stays usable if the animation fails to load. */ });
      }, { rootMargin: "480px" });
      if (footer) observer.observe(footer);
      return () => {
        active = false;
        observer.disconnect();
        stopFooter?.();
        footerContext?.revert();
      };
    });

    media.add(motionPreferences, (context) => {
      if (!context.conditions?.motion) return;
      if (context.conditions.desktop) return createScrollScenes(element, true);

      const cleanups: (() => void)[] = [];
      let active = true;
      const observer = new IntersectionObserver((entries) => {
        if (!active) return;
        for (const entry of entries) {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
          const section = entry.target;
          observer.unobserve(section);
          let dispose: (() => void) | undefined;
          const scene = gsap.context(() => { dispose = createScrollScenes(section, false); }, section);
          cleanups.push(() => {
            dispose?.();
            scene.revert();
          });
        }
      }, { rootMargin: "360px 0px" });
      element.querySelectorAll("main > section:not(#home)").forEach(section => observer.observe(section));

      return () => {
        active = false;
        observer.disconnect();
        cleanups.forEach(dispose => dispose());
      };
    });

    media.add(`${desktopMotion} and (prefers-reduced-motion: no-preference)`, () => {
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
