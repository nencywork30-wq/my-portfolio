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

export function createSectionEntrances(root: HTMLElement, desktop: boolean) {
  const dispose: (() => void)[] = [];
  const revealEase = desktop ? "power3.out" : "sine.out";

  for (const intro of root.querySelectorAll<HTMLElement>("[data-section-intro]")) {
    const title = intro.querySelector<HTMLElement>("[data-section-title]");
    const label = intro.querySelector<HTMLElement>("[data-section-label]");
    const line = intro.querySelector("[data-heading-line]");
    if (!title || !label || !line) continue;

    if (desktop) {
      dispose.push(revealInViewport(title, "chars", intro));
    } else {
      gsap.from(title, {
        yPercent: 10, duration: 0.82, ease: revealEase,
        scrollTrigger: { trigger: intro, start: "top 90%", once: true },
      });
    }
    gsap.timeline({
      defaults: { ease: revealEase },
      scrollTrigger: { trigger: intro, start: "top 91%", once: true },
    })
      .from(label, { y: desktop ? 10 : 6, opacity: desktop ? 0 : 1, duration: desktop ? 0.45 : 0.68 }, 0)
      .from(line, { scaleX: 0, duration: desktop ? 0.65 : 0.88 }, 0);
  }

  for (const text of root.querySelectorAll<HTMLElement>("[data-viewport-text]")) {
    const mode = text.dataset.viewportText;
    if (mode === "chars" || mode === "words" || mode === "lines") {
      if (desktop) {
        dispose.push(revealInViewport(text, mode));
      } else {
        gsap.from(text, {
          y: 6, duration: 0.78, ease: revealEase,
          scrollTrigger: { trigger: text, start: "top 93%", once: true },
        });
      }
    }
  }

  root.querySelectorAll("[data-section-body]").forEach((body) => {
    gsap.from(body, {
      opacity: desktop ? 0.78 : 1, y: desktop ? 12 : 8, duration: desktop ? 0.67 : 0.92, ease: revealEase,
      scrollTrigger: { trigger: body, start: "top 94%", once: true },
    });
  });

  return () => dispose.forEach((stop) => stop());
}
