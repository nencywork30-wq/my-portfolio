import gsap from "gsap";
import { footerWires, wirePath, type Wire } from "@/data/footer-wires";
import { createFooterFog } from "./footer-fog";

function vibratingPath({ points: [x1, y1, x2, y2] }: Wire, amplitude: number, phase: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  let path = `M${x1} ${y1}`;
  for (let index = 1; index < 24; index++) {
    const t = index / 24;
    const wave = amplitude * Math.sin(t * Math.PI) * Math.sin(t * 15 + phase);
    const x = x1 + t * dx - dy * wave / length;
    const y = y1 + t * dy + dx * wave / length;
    path += `L${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${path}L${x2} ${y2}`;
}

function createSound() {
  let context: AudioContext | undefined;
  let volume: GainNode | undefined;
  let tone: BiquadFilterNode | undefined;
  let analyser: AnalyserNode | undefined;
  let samples: Float32Array<ArrayBuffer> | undefined;
  let lastNote = -1;

  return {
    async enable() {
      context ??= new AudioContext();
      await context.resume();
      if (!volume || !tone || !analyser) {
        volume = context.createGain();
        volume.gain.value = 0;
        tone = context.createBiquadFilter();
        tone.type = "lowpass";
        tone.frequency.value = 1850;
        analyser = context.createAnalyser();
        analyser.fftSize = 256;
        samples = new Float32Array(analyser.fftSize);
        tone.connect(volume).connect(analyser).connect(context.destination);
      }
      volume.gain.setTargetAtTime(0.32, context.currentTime, 0.045);
    },
    mute() {
      if (context && volume) volume.gain.setTargetAtTime(0, context.currentTime, 0.025);
    },
    level() {
      if (!analyser || !samples) return 0;
      analyser.getFloatTimeDomainData(samples);
      let total = 0;
      for (const sample of samples) total += sample * sample;
      return Math.min(1, Math.sqrt(total / samples.length) * 18);
    },
    pluck(note: number) {
      if (!tone || !context || context.state !== "running") return;
      const now = context.currentTime;
      if (now - lastNote < 0.038) return;
      lastNote = now;
      const voice = context.createOscillator();
      const overtone = context.createOscillator();
      const overtoneGain = context.createGain();
      const envelope = context.createGain();
      voice.type = "triangle";
      voice.frequency.value = 440 * Math.pow(2, (note - 69) / 12);
      overtone.frequency.value = voice.frequency.value * 2.003;
      overtoneGain.gain.value = 0.15;
      envelope.gain.setValueAtTime(0.0001, now);
      envelope.gain.exponentialRampToValueAtTime(0.15, now + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.53);
      voice.connect(envelope).connect(tone);
      overtone.connect(overtoneGain).connect(envelope);
      voice.start(now);
      overtone.start(now);
      voice.stop(now + 0.54);
      overtone.stop(now + 0.54);
      voice.onended = () => { voice.disconnect(); overtone.disconnect(); overtoneGain.disconnect(); envelope.disconnect(); };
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
  const stage = panel?.querySelector("[data-footer-stage]");
  const canvas = panel?.querySelector<HTMLCanvasElement>("[data-footer-fog]");
  if (!panel || !instrument || !soundToggle || !haze || !stage) return;

  const paths = Array.from(instrument.querySelectorAll<SVGPathElement>("[data-footer-wire]"));
  const wires = paths.map((path, index) => {
    const wire = footerWires[index];
    return { path, wire, phase: 0, amplitude: 0, rest: wirePath(wire), length: path.getTotalLength() };
  });

  gsap.timeline({ scrollTrigger: { trigger: stage, start: "top 89%", once: true } })
    .from(instrument, { y: 28, opacity: 0.45, duration: 0.8, ease: "power3.out" }, 0)
    .fromTo(paths, {
      strokeDasharray: (index: number) => wires[index].length,
      strokeDashoffset: (index: number) => wires[index].length,
    }, {
      strokeDashoffset: 0, duration: 0.72, stagger: { amount: 0.65 }, ease: "power3.out",
      clearProps: "strokeDasharray,strokeDashoffset",
    }, 0)
    .from(haze, { scale: 0.82, opacity: 0, duration: 1.3, ease: "power2.out" }, 0.13);
  panel.querySelectorAll("[data-footer-detail]").forEach((detail) => {
    gsap.from(detail, {
      y: 15, opacity: 0, duration: 0.66, ease: "power3.out",
      scrollTrigger: { trigger: detail, start: "top 93%", once: true },
    });
  });

  const events = new AbortController();
  const options = { signal: events.signal };
  const sound = createSound();
  const fog = canvas ? createFooterFog(canvas, () => sound.level()) : undefined;
  let muted = true;
  let enabling = false;
  let disposed = false;
  let lastWire: { index: number; at: number } | undefined;
  let glow: gsap.core.Tween | undefined;
  let shimmer: gsap.core.Tween | undefined;
  let strum: gsap.core.Timeline | undefined;

  const pulse = (intensity: number, position = 0.5) => {
    glow?.kill();
    shimmer?.kill();
    glow = gsap.fromTo(haze, { opacity: 0.08 + intensity * 0.12, scale: 1.025 }, { opacity: 0.08, scale: 1, duration: 1.05, ease: "power2.out", overwrite: "auto" });
    shimmer = gsap.fromTo(instrument, { "--footer-wire-light": intensity }, { "--footer-wire-light": 0.25, duration: 0.78, ease: "power2.out" });
    fog?.pulse(intensity, position);
  };

  const pluck = (index: number, strength: number) => {
    const state = wires[index];
    if (!state) return;
    gsap.killTweensOf(state);
    state.phase = 0;
    state.amplitude = Math.min(strength, state.length * 0.21);
    state.path.setAttribute("d", vibratingPath(state.wire, state.amplitude, 0));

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
  const wirePosition = (index: number) => {
    const wire = footerWires[index];
    return wire ? (wire.points[0] + wire.points[2]) / 1842 : 0.5;
  };

  instrument.addEventListener("pointerover", (event) => {
    if (event.pointerType === "touch") return;
    const index = wireIndex(event.target);
    if (index < 0) return;
    const now = performance.now();
    if (lastWire?.index === index && now - lastWire.at < 130) return;
    lastWire = { index, at: now };
    pluck(index, 7);
    pulse(0.62, wirePosition(index));
  }, options);
  instrument.addEventListener("click", (event) => {
    const index = wireIndex(event.target);
    pulse(0.93, wirePosition(index));
    if (index >= 0 && event.detail > 0) {
      pluck(index, 15);
      return;
    }
    strum?.kill();
    strum = gsap.timeline();
    [0.11, 0.29, 0.5, 0.68, 0.89].forEach((position, beat) => {
      const index = Math.floor((wires.length - 1) * position);
      strum?.call(() => pluck(index, 15), [], beat * 0.073);
    });
  }, options);
  soundToggle.addEventListener("click", async () => {
    if (enabling) return;
    if (muted) {
      enabling = true;
      try {
        await sound.enable();
      } catch {
        return;
      } finally {
        enabling = false;
      }
    } else {
      sound.mute();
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
    fog?.dispose();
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
