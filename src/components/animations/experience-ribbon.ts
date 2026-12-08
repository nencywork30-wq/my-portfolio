type Point = { x: number; y: number; z: number };

const turns = 76;
const bands = 7;
const stride = bands + 1;
const mesh = Array.from({ length: (turns + 1) * stride }, (_, index): Point => {
  const angle = Math.floor(index / stride) / turns * Math.PI * 2;
  const across = (index % stride / bands - 0.5) * 0.92;
  const twist = angle / 2 + 0.22 * Math.sin(angle * 2);
  const ring = 1.12 + 0.15 * Math.cos(angle * 3) + across * Math.cos(twist);

  return {
    x: ring * Math.cos(angle),
    y: ring * Math.sin(angle) * 0.85,
    z: across * Math.sin(twist) + 0.12 * Math.sin(angle * 3),
  };
});

const faces = Array.from({ length: turns * bands }, (_, index) => {
  const band = index % bands;
  const start = Math.floor(index / bands) * stride + band;
  return { start, band };
});

export function createExperienceRibbon(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;

  let progress = 0;

  function draw() {
    if (!context) return;
    const { width, height } = canvas;
    const yaw = -0.35 + progress * Math.PI * 1.7;
    const pitch = 0.64 + Math.sin(progress * Math.PI * 2) * 0.55;
    const roll = -0.37 + progress * 1.75;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const cr = Math.cos(roll);
    const sr = Math.sin(roll);
    const scale = Math.min(width, height) * (0.29 + Math.sin(progress * Math.PI) * 0.04);

    const points = mesh.map(({ x, y, z }) => {
      const ax = x * cy + z * sy;
      const az = z * cy - x * sy;
      const by = y * cp - az * sp;
      const bz = y * sp + az * cp;
      const bx = ax * cr - by * sr;
      const ry = ax * sr + by * cr;
      const perspective = scale * 4.2 / (4.2 - bz);
      return { x: bx, y: ry, z: bz, px: width / 2 + bx * perspective, py: height / 2 + ry * perspective };
    });

    const layers = faces.map(({ start, band }) => {
      const a = points[start];
      const b = points[start + stride];
      const c = points[start + stride + 1];
      const d = points[start + 1];
      return { a, b, c, d, band, depth: (a.z + b.z + c.z + d.z) / 4 };
    }).sort((a, b) => a.depth - b.depth);

    context.clearRect(0, 0, width, height);
    context.lineWidth = Math.max(0.6, width / 1450);
    context.lineJoin = "round";

    for (const { a, b, c, d, band } of layers) {
      const ux = b.x - a.x;
      const uy = b.y - a.y;
      const uz = b.z - a.z;
      const vx = d.x - a.x;
      const vy = d.y - a.y;
      const vz = d.z - a.z;
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const length = Math.hypot(nx, ny, nz) || 1;
      const diffuse = Math.min(1, Math.abs((-nx * 0.46 - ny * 0.63 + nz * 0.62) / length));
      const polish = Math.pow(diffuse, 5) * 0.34;
      const edge = band === 0 || band === bands - 1 ? 0.09 : band % 2 * 0.022;
      const light = Math.min(1, 0.18 + diffuse * 0.48 + polish + edge);
      const color = "rgb(" + Math.round(46 + light * 206) + " " + Math.round(26 + light * 170) + " " + Math.round(23 + light * 145) + ")";

      context.beginPath();
      context.moveTo(a.px, a.py);
      context.lineTo(b.px, b.py);
      context.lineTo(c.px, c.py);
      context.lineTo(d.px, d.py);
      context.closePath();
      context.fillStyle = color;
      context.strokeStyle = color;
      context.fill();
      context.stroke();
    }
  }

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio, 1.5);
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    render(value: number) {
      if (progress === value) return;
      progress = value;
      draw();
    },
    dispose() {
      observer.disconnect();
    },
  };
}
