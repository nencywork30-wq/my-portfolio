import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

type TextUnits = "chars" | "words" | "lines";

function revealInViewport(target: HTMLElement, units: TextUnits, anchor = target) {
  let split: SplitText | undefined;
  let tween: gsap.core.Tween | undefined;

  const settle = () => {
    tween?.kill();
    split?.revert();
    tween = undefined;
    split = undefined;
  };

  const play = () => {
    settle();
    split = SplitText.create(target, { type: units === "chars" ? "words,chars" : units, tag: "span" });
    const parts = split[units];
    if (!parts.length) {
      settle();
      return;
    }

    tween = gsap.fromTo(parts, {
      filter: units === "chars" ? "blur(12px)" : "blur(8px)",
      opacity: 0.08,
      y: units === "lines" ? 13 : 8,
      willChange: "filter, opacity, transform",
    }, {
      filter: "blur(0px)",
      opacity: 1,
      y: 0,
      duration: 0.82,
      ease: "power2.out",
      stagger: units === "chars"
        ? { amount: Math.min((parts.length - 1) * 0.08, 1.05), from: "random" }
        : 0.08,
      onComplete: settle,
    });
  };

  const trigger = ScrollTrigger.create({
    trigger: anchor,
    start: units === "chars" ? "top 83%" : "top 91%",
    end: "bottom 12%",
    onEnter: play,
    onEnterBack: play,
    onLeave: settle,
    onLeaveBack: settle,
  });

  return () => {
    trigger.kill();
    settle();
  };
}

export function createSectionEntrances(root: HTMLElement) {
  const dispose: (() => void)[] = [];

  for (const intro of root.querySelectorAll<HTMLElement>("[data-section-intro]")) {
    const title = intro.querySelector<HTMLElement>("[data-section-title]");
    const label = intro.querySelector<HTMLElement>("[data-section-label]");
    const line = intro.querySelector("[data-heading-line]");
    if (!title || !label || !line) continue;

    dispose.push(revealInViewport(title, "chars", intro));
    gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: intro, start: "top 91%", once: true },
    })
      .from(label, { y: 10, opacity: 0, duration: 0.45 }, 0)
      .from(line, { scaleX: 0, duration: 0.65 }, 0);
  }

  for (const text of root.querySelectorAll<HTMLElement>("[data-viewport-text]")) {
    const mode = text.dataset.viewportText;
    if (mode === "chars" || mode === "words" || mode === "lines") {
      dispose.push(revealInViewport(text, mode));
    }
  }

  root.querySelectorAll("[data-section-body]").forEach((body) => {
    gsap.from(body, {
      opacity: 0.78, y: 12, duration: 0.67, ease: "power3.out",
      scrollTrigger: { trigger: body, start: "top 94%", once: true },
    });
  });

  return () => dispose.forEach((stop) => stop());
}
