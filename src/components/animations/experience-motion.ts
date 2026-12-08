import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { createExperienceRibbon } from "./experience-ribbon";

export function createExperienceScene(root: HTMLElement, desktop: boolean) {
  const section = root.id === "experience" ? root : root.querySelector<HTMLElement>("#experience");
  const journey = section?.querySelector("[data-experience-journey]");
  const heading = journey?.querySelector<HTMLElement>("#experience-title");
  const canvas = journey?.querySelector<HTMLCanvasElement>("[data-experience-ribbon]");
  const fill = journey?.querySelector("[data-experience-progress]");
  const marker = journey?.querySelector<HTMLElement>("[data-experience-marker]");
  if (!section || !journey || !heading || !canvas || !fill || !marker) return;

  const cues = Array.from(journey.querySelectorAll("[data-experience-cue]"));
  const stripes = Array.from(journey.querySelectorAll("[data-experience-stripe]"));
  const wipeStart = 0.8;
  const stripeDuration = 0.415;
  const stripeDelay = 0.017;
  const sequenceDuration = wipeStart + stripeDuration + stripeDelay * (stripes.length - 1);
  const media = gsap.matchMedia(section);

  media.add({ fullStage: "(min-width: 1024px) and (min-height: 520px)", any: "all" }, (context) => {
    if (!desktop || !context.conditions?.fullStage) {
      gsap.from(heading, {
        y: 10, duration: 0.88, ease: "sine.out",
        scrollTrigger: { trigger: heading, start: "top 92%", once: true },
      });
      return;
    }
    section.setAttribute("data-experience-motion", "");
    // Give the longer wipe its own scroll distance while preserving the earlier pacing.
    gsap.set(journey, { minHeight: "415svh" });
    const ribbon = createExperienceRibbon(canvas);
    const split = SplitText.create(heading, { type: "words,chars", tag: "span" });
    const scene = { progress: 0 };
    const center = (split.chars.length - 1) / 2;

    const sequence = gsap.timeline({
      scrollTrigger: {
        trigger: journey,
        start: "top 4.5rem",
        end: "bottom bottom",
        scrub: 0.72,
        invalidateOnRefresh: true,
      },
    });

    sequence
      .to(scene, { progress: 0.78, duration: 1, ease: "none", onUpdate: () => ribbon?.render(scene.progress) }, 0)
      .fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: sequenceDuration, ease: "none" }, 0)
      .to(marker, { x: () => marker.parentElement?.clientWidth ?? 0, duration: sequenceDuration, ease: "none" }, 0)
      .to(split.chars, {
        x: (index) => (index - center) * Math.min(13, window.innerWidth * 0.023),
        y: (index) => Math.sin(index * 1.71) * Math.min(108, window.innerHeight * 0.16),
        z: (index) => Math.cos(index * 1.14) * 76,
        rotation: (index) => Math.sin(index * 1.91) * 19,
        opacity: 0,
        duration: 0.36,
        stagger: { amount: 0.1, from: "edges" },
        ease: "sine.inOut",
      }, 0.14);

    cues.forEach((cue, index) => {
      const direction = index % 2 === 0 ? -1 : 1;
      const start = 0.32 + index * 0.055;
      sequence
        .fromTo(cue, {
          xPercent: direction * 64, rotation: direction * 7, autoAlpha: 0,
        }, {
          xPercent: 0, rotation: 0, autoAlpha: 1,
          duration: 0.32, ease: "sine.inOut",
        }, start)
        .fromTo(cue, { y: 46 }, { y: 0, duration: 0.32, ease: "power2.out" }, start)
        .from(cue.querySelector("[data-experience-edge]"), {
          scaleX: 0, duration: 0.22, ease: "sine.out",
        }, start + 0.12);
    });

    stripes.forEach((stripe, index) => {
      const direction = index % 2 === 0 ? 1 : -1;
      const start = wipeStart + index * stripeDelay;
      const fadeDuration = stripeDuration / 2;
      sequence
        .fromTo(stripe, { xPercent: direction * -102 }, {
          xPercent: direction * 103, duration: stripeDuration, ease: "sine.inOut",
        }, start)
        .fromTo(stripe, { opacity: 0 }, { opacity: 0.58, duration: fadeDuration, ease: "sine.inOut" }, start)
        .to(stripe, { opacity: 0, duration: fadeDuration, ease: "sine.inOut" }, start + fadeDuration);
    });

    return () => {
      ribbon?.dispose();
      split.revert();
      section.removeAttribute("data-experience-motion");
    };
  });

  section.querySelectorAll("[data-experience-role]").forEach((role) => {
    gsap.from(role.querySelectorAll("[data-role-heading], [data-role-details]"), {
      y: desktop ? 11 : 8, opacity: desktop ? 0.8 : 1, duration: desktop ? 0.64 : 0.88, stagger: 0.07, ease: "sine.out",
      scrollTrigger: { trigger: role, start: "top 90%", once: true },
    });
  });

  return () => media.revert();
}
