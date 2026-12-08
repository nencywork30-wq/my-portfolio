import gsap from "gsap";

export function createProjectScenes(root: HTMLElement, desktop: boolean) {
  const travel = desktop ? 1 : 0.6;
  for (const scene of root.querySelectorAll<HTMLElement>("[data-project-scene]")) {
    const visual = scene.querySelector("[data-project-visual]");
    const art = visual?.querySelector("[data-project-art]");
    const grid = visual?.querySelector("[data-project-ring]");
    const track = visual?.querySelector("[data-project-track]");
    const copy = scene.querySelector("[data-project-copy]");
    if (!visual || !art || !grid || !track || !copy) continue;

    const layers = art.querySelectorAll("[data-assemble]");
    const bars = art.querySelectorAll("[data-chart-bar]");
    const timeline = gsap.timeline({
      defaults: { ease: desktop ? "none" : "sine.inOut" },
      scrollTrigger: { trigger: visual, start: "top 94%", end: desktop ? "center 48%" : "center 40%", scrub: desktop ? 0.42 : 0.75 },
    });
    timeline
      .from(grid, { xPercent: -14 * travel, yPercent: 13 * travel, duration: 1 }, 0)
      .from(track, { scaleX: 0, duration: 1 }, 0)
      .from(art, { yPercent: 19 * travel, scale: desktop ? 0.88 : 0.95, opacity: desktop ? 0.28 : 0.68, duration: 0.8 }, 0)
      .from(copy, { y: 20 * travel, duration: 0.7 }, 0.3);
    if (layers.length) {
      timeline.from(layers, {
        xPercent: (index) => (index % 2 === 0 ? -23 : 23) * travel,
        yPercent: (index) => (index % 2 === 0 ? 16 : -17) * travel,
        rotation: (index) => (index % 2 === 0 ? -12 : 10) * travel,
        opacity: desktop ? 0.12 : 0.54, duration: 0.53, stagger: 0.11,
      }, 0.22);
    }
    if (bars.length) {
      timeline.from(bars, { scaleY: 0, stagger: 0.078, duration: 0.42 }, 0.21);
    }
  }
}
