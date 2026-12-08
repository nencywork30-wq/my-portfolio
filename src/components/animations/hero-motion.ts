import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { createPortraitMotion } from "./portrait-motion";

export function createHeroIntro(root: HTMLElement, autoplay: boolean) {
  const hero = root.querySelector<HTMLElement>("#home");
  const name = hero?.querySelector("[data-hero-name]");
  const stage = hero?.querySelector("[data-portrait-stage]");
  const frame = hero?.querySelector("[data-hero-float]");
  const replay = hero?.querySelector<HTMLButtonElement>("[data-replay-hero]");
  if (!hero || !name || !stage || !frame || !replay) return;
  const portrait = createPortraitMotion(hero, frame);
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
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(stage, { opacity: 0.4, duration: 0.6 }, 0)
        .from(nameSplit.chars, {
          yPercent: 102, scale: 0.88, filter: "blur(8px)", opacity: 0, duration: 0.95,
          stagger: { each: 0.07, from: "center" },
        }, 0.08)
        .from(items, { y: 16, opacity: 0, duration: 0.64, stagger: 0.085 }, 0.38)
        .from(frame, { yPercent: 7, rotation: -3, scale: 0.98, duration: 1.12 }, 0.29)
        .fromTo(shutters, { scaleY: 1 }, { scaleY: 0, duration: 0.96, stagger: 0.105, ease: "power4.inOut" }, 0.43)
        .from(baseline, { scaleX: 0, duration: 0.95, ease: "power3.inOut" }, 0.66)
        .call(() => nameSplit.revert(), [], 1.38);
    }, hero);
  };

  hero.dataset.motionReady = "";
  replay.addEventListener("click", play);
  if (autoplay) play();

  return () => {
    replay.removeEventListener("click", play);
    delete hero.dataset.motionReady;
    portrait.dispose();
    restore();
  };
}
