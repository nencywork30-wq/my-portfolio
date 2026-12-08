import gsap from "gsap";
import { footerWires, wirePath, type Wire } from "@/data/footer-wires";

function vibratingPath({ points: [x1, y1, x2, y2, cx, cy] }: Wire, amplitude: number, phase: number) {
  const midX = cx ?? (x1 + x2) / 2;
  const midY = cy ?? (y1 + y2) / 2;
  let path = `M${x1} ${y1}`;
  for (let index = 1; index < 24; index++) {
    const t = index / 24;
    const u = 1 - t;
    const dx = u * (midX - x1) + t * (x2 - midX);
    const dy = u * (midY - y1) + t * (y2 - midY);
    const length = Math.hypot(dx, dy) || 1;
    const wave = amplitude * Math.sin(t * Math.PI) * Math.sin(t * 15 + phase);
    const x = u * u * x1 + 2 * u * t * midX + t * t * x2 - dy * wave / length;
    const y = u * u * y1 + 2 * u * t * midY + t * t * y2 + dx * wave / length;
    path += `L${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${path}L${x2} ${y2}`;
}

function createSound() {
  let context: AudioContext | undefined;
  let volume: GainNode | undefined;
  let lastNote = 0;

  return {
    async enable() {
      context ??= new AudioContext();
      await context.resume();
      if (!volume) {
        volume = context.createGain();
        volume.gain.value = 0.32;
        volume.connect(context.destination);
      }
    },
    pluck(note: number) {
      if (!volume || !context || context.state !== "running") return;
      const now = context.currentTime;
      if (now - lastNote < 0.038) return;
      lastNote = now;
      const voice = context.createOscillator();
      const envelope = context.createGain();
      voice.type = "triangle";
      voice.frequency.value = 440 * Math.pow(2, (note - 69) / 12);
      envelope.gain.setValueAtTime(0.0001, now);
      envelope.gain.exponentialRampToValueAtTime(0.15, now + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.53);
      voice.connect(envelope).connect(volume);
      voice.start(now);
      voice.stop(now + 0.54);
      voice.onended = () => { voice.disconnect(); envelope.disconnect(); };
    },
    close() {
      if (context && context.state !== "closed") void context.close().catch(() => undefined);
    },
  };
}

export function createFooterStrings(root: HTMLElement) {
  const panel = root.querySelector<HTMLElement>("[data-footer-panel]");
  const instrument = panel?.querySelector<HTMLButtonElement>("[data-footer-instrument]");
  const soundToggle = panel?.querySelector<HTMLButtonElement>("[data-footer-sound]");
  const haze = panel?.querySelector("[data-footer-haze]");
  if (!panel || !instrument || !soundToggle || !haze) return;

  const paths = Array.from(instrument.querySelectorAll<SVGPathElement>("[data-footer-wire]"));
  const wires = paths.map((path, index) => {
    const wire = footerWires[index];
    return { path, wire, phase: 0, amplitude: 0, rest: wirePath(wire) };
  });

  for (const { path } of wires) {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
  }
  gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 88%", once: true } })
    .from(instrument, { y: 28, opacity: 0.45, duration: 0.8, ease: "power3.out" }, 0)
    .to(paths, { strokeDashoffset: 0, duration: 0.9, stagger: 0.035, ease: "power3.out", clearProps: "strokeDasharray,strokeDashoffset" }, 0)
    .from(haze, { scale: 0.82, opacity: 0, duration: 1.3, ease: "power2.out" }, 0.13);

  const events = new AbortController();
  const options = { signal: events.signal };
  const sound = createSound();
  let muted = true;
  let disposed = false;
  let lastWire: { index: number; at: number } | undefined;
  let glow: gsap.core.Tween | undefined;
  let shimmer: gsap.core.Tween | undefined;
  let strum: gsap.core.Timeline | undefined;

  const pulse = (intensity: number) => {
    glow?.kill();
    shimmer?.kill();
    glow = gsap.fromTo(haze, { opacity: intensity, scale: 1.025 }, { opacity: 0.37, scale: 1, duration: 1.05, ease: "power2.out" });
    shimmer = gsap.fromTo(instrument, { "--footer-wire-light": intensity }, { "--footer-wire-light": 0.25, duration: 0.78, ease: "power2.out" });
  };

  const pluck = (index: number, strength: number) => {
    const state = wires[index];
    if (!state) return;
    gsap.killTweensOf(state);
    state.phase = 0;
    state.amplitude = strength;
    state.path.setAttribute("d", vibratingPath(state.wire, strength, 0));

    gsap.to(state, {
      amplitude: 0, duration: 0.92, ease: "power3.out",
      onUpdate: () => state.path.setAttribute("d", vibratingPath(state.wire, state.amplitude, state.phase)),
      onComplete: () => state.path.setAttribute("d", state.rest),
    });
    gsap.to(state, { phase: 33, duration: 0.92, ease: "none" });
    if (!muted) sound.pluck(state.wire.note);
  };

  const wireIndex = (target: EventTarget | null) => target instanceof Element && target.hasAttribute("data-wire-hit")
    ? Number(target.getAttribute("data-wire-hit"))
    : -1;

  instrument.addEventListener("pointerover", (event) => {
    if (event.pointerType === "touch") return;
    const index = wireIndex(event.target);
    if (index < 0) return;
    const now = performance.now();
    if (lastWire?.index === index && now - lastWire.at < 130) return;
    lastWire = { index, at: now };
    pluck(index, 7);
    pulse(0.62);
  }, options);
  instrument.addEventListener("click", (event) => {
    const index = wireIndex(event.target);
    pulse(0.93);
    if (index >= 0 && event.detail > 0) {
      pluck(index, 15);
      return;
    }
    strum?.kill();
    strum = gsap.timeline();
    [1, 4, 8, 10, 13].forEach((wire, beat) => strum?.call(() => pluck(wire, 15), [], beat * 0.073));
  }, options);
  soundToggle.addEventListener("click", async () => {
    if (muted) {
      try {
        await sound.enable();
      } catch {
        return;
      }
    }
    if (disposed) return;
    muted = !muted;
    soundToggle.setAttribute("aria-pressed", String(!muted));
  }, options);

  panel.dataset.footerReady = "";
  instrument.disabled = false;

  return () => {
    disposed = true;
    events.abort();
    glow?.revert();
    shimmer?.revert();
    instrument.style.removeProperty("--footer-wire-light");
    strum?.kill();
    wires.forEach((wire) => {
      gsap.killTweensOf(wire);
      wire.path.setAttribute("d", wire.rest);
    });
    sound.close();
    instrument.disabled = true;
    soundToggle.setAttribute("aria-pressed", "false");
    delete panel.dataset.footerReady;
  };
}
