import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { createPortraitMotion } from "./portrait-motion";

export function createHeroIntro(root: HTMLElement, desktop: boolean) {
  const hero = root.querySelector<HTMLElement>("#home");
  const name = hero?.querySelector("[data-hero-name]");
  const stage = hero?.querySelector("[data-portrait-stage]");
  const frame = hero?.querySelector("[data-hero-float]");
  const replay = hero?.querySelector<HTMLButtonElement>("[data-replay-hero]");
  if (!hero || !name || !stage || !frame || !replay) return;
  const portrait = createPortraitMotion(hero, frame, desktop);
  if (!portrait) return;
  const shutters = frame.querySelectorAll("[data-hero-shutter]");
  gsap.set(shutters, { scaleY: 0 });

  let context: gsap.Context | undefined;
  let split: SplitText | undefined;
  const restore = () => {
    context?.revert();
    split?.revert();
  };

  const play = () => {
    restore();
    portrait.reset();
    context = gsap.context(() => {
      const nameSplit = SplitText.create(name, { type: "words,chars", tag: "span" });
      split = nameSplit;
      const items = hero.querySelectorAll("[data-hero-item]");
      const baseline = hero.querySelector("[data-hero-line]");
      gsap.timeline({ defaults: { ease: desktop ? "power4.out" : "sine.out" } })
        .from(stage, { opacity: desktop ? 0.4 : 1, duration: 0.6 }, 0)
        .from(nameSplit.chars, {
          yPercent: desktop ? 102 : 30, scale: desktop ? 0.88 : 0.97, opacity: desktop ? 0 : 0.82,
          ...(desktop ? { filter: "blur(8px)" } : {}),
          duration: desktop ? 0.95 : 0.88,
          stagger: { each: desktop ? 0.07 : 0.05, from: "center" },
        }, 0.08)
        .from(items, { y: desktop ? 16 : 6, opacity: desktop ? 0 : 1, duration: desktop ? 0.64 : 0.88, stagger: 0.085 }, 0.38)
        .from(frame, { yPercent: desktop ? 7 : 2, rotation: desktop ? -3 : 0, scale: 0.98, duration: 1.12 }, 0.29)
        .fromTo(shutters, { scaleY: desktop ? 1 : 0.78 }, {
          scaleY: 0, duration: desktop ? 0.96 : 1.02, stagger: 0.105, ease: desktop ? "power4.inOut" : "sine.inOut",
        }, 0.43)
        .from(baseline, { scaleX: 0, duration: 0.95, ease: "power3.inOut" }, 0.66)
        .call(() => nameSplit.revert(), [], desktop ? 1.38 : 1.5);
    }, hero);
  };

  hero.dataset.motionReady = "";
  replay.addEventListener("click", play);
  play();

  return () => {
    replay.removeEventListener("click", play);
    delete hero.dataset.motionReady;
    portrait.dispose();
    restore();
  };
}
