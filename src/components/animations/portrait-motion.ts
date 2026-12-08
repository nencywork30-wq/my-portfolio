import gsap from "gsap";

const planeOffsets = [
  { x: -13, y: 6, z: 65, pitch: -8, yaw: -22, roll: -10 },
  { x: 0, y: -7, z: 118, pitch: 10, yaw: 3, roll: -2 },
  { x: 12, y: 4, z: 48, pitch: -5, yaw: 22, roll: 11 },
];

export function createPortraitMotion(hero: HTMLElement, frame: Element, desktop: boolean) {
  const pivot = frame.querySelector("[data-portrait-pivot]");
  const hold = frame.querySelector<HTMLButtonElement>("[data-hold-portrait]");
  const toggle = hero.querySelector<HTMLButtonElement>("[data-inspect-portrait]");
  const stage = hero.querySelector<HTMLElement>("[data-portrait-stage]");
  const planes = frame.querySelectorAll("[data-portrait-plane]");
  if (!pivot || !hold || !toggle || !stage || planes.length !== planeOffsets.length) return;

  const events = new AbortController();
  const options = { signal: events.signal };
  const depth = gsap.timeline({ paused: true })
    .to(pivot, { scale: 0.98, duration: 0.17, ease: "power2.in" }, 0)
    .to(pivot, { scale: 1, duration: 0.6, ease: "power3.out" }, 0.17)
    .to(planes, {
      xPercent: (index) => planeOffsets[index].x,
      yPercent: (index) => planeOffsets[index].y,
      z: (index) => planeOffsets[index].z,
      rotationX: (index) => planeOffsets[index].pitch,
      rotationY: (index) => planeOffsets[index].yaw,
      rotationZ: (index) => planeOffsets[index].roll,
      force3D: true,
      duration: desktop ? 0.66 : 0.86,
      stagger: { each: 0.045, from: "center" },
      ease: desktop ? "power3.out" : "sine.out",
    }, 0.13)
    .to(frame.querySelectorAll("[data-plane-edge]"), { opacity: 0.85, duration: 0.32, ease: "power2.out" }, 0.19);

  const pitch = gsap.quickTo(pivot, "rotationX", { duration: 0.66, ease: "power3.out" });
  const yaw = gsap.quickTo(pivot, "rotationY", { duration: 0.66, ease: "power3.out" });
  const clamp = gsap.utils.clamp(-1, 1);
  let pointer: number | undefined;
  let key: string | undefined;
  let expanded = false;

  const update = () => {
    const holding = pointer !== undefined || key !== undefined;
    hold.toggleAttribute("data-holding", holding);
    if (holding || expanded) depth.timeScale(1).play();
    else depth.timeScale(desktop ? 1.45 : 1.15).reverse();
  };

  const pointerDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0 || pointer !== undefined) return;
    pointer = event.pointerId;
    hold.setPointerCapture(event.pointerId);
    update();
  };
  const pointerEnd = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;
    pointer = undefined;
    update();
  };
  const activateKey = (event: KeyboardEvent) => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (event.repeat || key !== undefined) return;
    key = event.key;
    update();
  };
  const releaseKey = (event: KeyboardEvent) => {
    if (event.key !== key) return;
    event.preventDefault();
    key = undefined;
    update();
  };
  const toggleLayers = () => {
    expanded = !expanded;
    toggle.setAttribute("aria-pressed", String(expanded));
    update();
  };
  const resetTilt = () => { pitch(0); yaw(0); };
  const followPointer = ({ clientX, clientY, pointerType }: PointerEvent) => {
    if (pointerType !== "mouse" && pointerType !== "pen") return;
    const bounds = stage.getBoundingClientRect();
    yaw(clamp((clientX - bounds.left) * 2 / bounds.width - 1) * 11);
    pitch(clamp((clientY - bounds.top) * 2 / bounds.height - 1) * -9);
  };
  const release = () => {
    const captured = pointer;
    pointer = undefined;
    key = undefined;
    if (captured !== undefined && hold.hasPointerCapture(captured)) hold.releasePointerCapture(captured);
    update();
    resetTilt();
  };
  const reset = () => {
    expanded = false;
    toggle.setAttribute("aria-pressed", "false");
    release();
    depth.pause(0);
  };

  hold.addEventListener("pointerdown", pointerDown, options);
  hold.addEventListener("lostpointercapture", pointerEnd, options);
  hold.addEventListener("keydown", activateKey, options);
  hold.addEventListener("blur", release, options);
  hold.addEventListener("contextmenu", (event) => event.preventDefault(), options);
  hold.addEventListener("click", (event) => { if (event.detail === 0) toggleLayers(); }, options);
  toggle.addEventListener("click", toggleLayers, options);
  stage.addEventListener("pointermove", followPointer, { ...options, passive: true });
  stage.addEventListener("pointerleave", resetTilt, options);
  window.addEventListener("pointerup", pointerEnd, options);
  window.addEventListener("pointercancel", pointerEnd, options);
  window.addEventListener("keyup", releaseKey, options);
  window.addEventListener("blur", release, options);
  window.addEventListener("keydown", (event) => { if (event.key === "Escape" && (pointer !== undefined || key !== undefined || expanded)) reset(); }, options);
  document.addEventListener("visibilitychange", () => { if (document.hidden) release(); }, options);

  return {
    reset,
    dispose() {
      events.abort();
      reset();
      depth.revert();
      pitch.tween.revert();
      yaw.tween.revert();
    },
  };
}
