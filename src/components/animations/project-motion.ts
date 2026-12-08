import gsap from "gsap";

export function createProjectScenes(root: HTMLElement) {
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
      defaults: { ease: "none" },
      scrollTrigger: { trigger: visual, start: "top 94%", end: "center 48%", scrub: 0.42 },
    });
    timeline
      .from(grid, { xPercent: -14, yPercent: 13, duration: 1 }, 0)
      .from(track, { scaleX: 0, duration: 1 }, 0)
      .from(art, { yPercent: 19, scale: 0.88, opacity: 0.28, duration: 0.8 }, 0)
      .from(copy, { y: 20, opacity: 0.5, duration: 0.7 }, 0.3);
    if (layers.length) {
      timeline.from(layers, {
        xPercent: (index) => index % 2 === 0 ? -23 : 23,
        yPercent: (index) => index % 2 === 0 ? 16 : -17,
        rotation: (index) => index % 2 === 0 ? -12 : 10,
        opacity: 0.12, duration: 0.53, stagger: 0.11,
      }, 0.22);
    }
    if (bars.length) {
      timeline.from(bars, { scaleY: 0, stagger: 0.078, duration: 0.42 }, 0.21);
    }
  }
}
