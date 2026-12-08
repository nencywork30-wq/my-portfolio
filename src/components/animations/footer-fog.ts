import gsap from "gsap";

const smooth = (value: number) => value * value * (3 - 2 * value);
const blend = (from: number, to: number, amount: number) => from + (to - from) * amount;

function grain(x: number, y: number) {
  const hash = Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  return ((Math.imul(hash ^ (hash >>> 13), 1274126177) >>> 16) & 65535) / 65535;
}

function noise(x: number, y: number) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const u = smooth(x - i);
  const v = smooth(y - j);
  return blend(
    blend(grain(i, j), grain(i + 1, j), u),
    blend(grain(i, j + 1), grain(i + 1, j + 1), u),
    v,
  );
}

function mistTexture(tint: [number, number, number], seed: number) {
  const texture = document.createElement("canvas");
  texture.width = 160;
  texture.height = 112;
  const context = texture.getContext("2d");
  if (!context) return texture;
  const pixels = context.createImageData(texture.width, texture.height);

  for (let y = 0; y < texture.height; y++) {
    for (let x = 0; x < texture.width; x++) {
      const u = x / texture.width;
      const v = y / texture.height;
      const envelope = Math.max(0, 1 - Math.hypot((u - 0.5) * 2, (v - 0.5) * 2));
      const field =
        noise(u * 6 + seed, v * 4 + seed) * 0.61 +
        noise(u * 13 + seed, v * 11) * 0.27 +
        noise(u * 26, v * 24 + seed) * 0.12;
      const index = (y * texture.width + x) * 4;
      pixels.data[index] = tint[0];
      pixels.data[index + 1] = tint[1];
      pixels.data[index + 2] = tint[2];
      pixels.data[index + 3] = Math.max(0, field - 0.28) * envelope * 190;
    }
  }
  context.putImageData(pixels, 0, 0);
  return texture;
}

export function createFooterFog(canvas: HTMLCanvasElement, readLevel: () => number) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const wisps = [
    { texture: mistTexture([218, 140, 102], 17), x: 0.17, y: 0.64, size: 0.81, rotation: -0.32 },
    { texture: mistTexture([182, 132, 117], 39), x: 0.47, y: 0.46, size: 0.76, rotation: 0.25 },
    { texture: mistTexture([246, 198, 166], 91), x: 0.76, y: 0.66, size: 0.66, rotation: -0.18 },
  ];
  let visible = false;
  let lastFrame = 0;
  let elapsed = 0;
  let impulse = 0;
  let impact = 0.5;
  let audio = 0;

  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.min(640, Math.round(bounds.width * 0.66)));
    canvas.height = Math.max(1, Math.round(bounds.height * canvas.width / (bounds.width || 1)));
  };

  const draw = (time: number) => {
    const step = time - lastFrame;
    if (step < 1 / 30) return;
    lastFrame = time;
    const delta = Math.min(step, 0.055);
    impulse *= Math.exp(-delta * 2.2);
    audio = blend(audio, readLevel(), 0.19);
    elapsed += delta * (1 + impulse * 1.3 + audio * 2.1);
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);

    wisps.forEach(({ texture, x, y, size, rotation }, index) => {
      const wave = elapsed * (0.28 - index * 0.04) + index * 2;
      const drift = Math.sin(wave) * 0.14;
      const lift = Math.cos(wave * 0.83) * 0.17 - impulse * 0.17;
      const breadth = width * size * (1 + 0.18 * impulse + 0.22 * audio);
      const depth = height * (1.86 + audio * 0.24);
      const position = x + drift + (impact - 0.5) * impulse * 0.22;

      context.save();
      context.globalAlpha = Math.min(1, 0.65 + impulse * 0.3 + audio * 0.4);
      context.translate(width * position, height * (y + lift));
      context.rotate(rotation + Math.sin(wave) * 0.12);
      context.drawImage(texture, -breadth / 2, -depth / 2, breadth, depth);
      context.restore();
    });
  };
  const sync = () => {
    gsap.ticker.remove(draw);
    if (visible && !document.hidden) {
      lastFrame = 0;
      gsap.ticker.add(draw);
    }
  };
  const resizeObserver = new ResizeObserver(resize);
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  resize();
  resizeObserver.observe(canvas);
  intersection.observe(canvas);
  document.addEventListener("visibilitychange", sync);

  return {
    pulse(strength: number, position: number) {
      impulse = Math.max(impulse, strength);
      impact = position;
    },
    dispose() {
      gsap.ticker.remove(draw);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", sync);
      context.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}
