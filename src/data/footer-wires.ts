type Point = [number, number];
type Interval = [number, number];

export interface Wire {
  points: [number, number, number, number];
  note: number;
}

const rectangle = (left: number, top: number, right: number, bottom: number): Point[] =>
  [[left, top], [right, top], [right, bottom], [left, bottom]];

function n(offset: number): Point[][] {
  return [
    rectangle(offset, 25, offset + 31, 199),
    [[offset + 19, 25], [offset + 54, 25], [offset + 143, 199], [offset + 108, 199]],
    rectangle(offset + 127, 25, offset + 158, 199),
  ];
}

function c(): Point[] {
  const outer: Point[] = [];
  const inner: Point[] = [];
  for (let step = 0; step <= 20; step++) {
    const angle = (0.22 + step * 1.56 / 20) * Math.PI;
    outer.push([657 + Math.cos(angle) * 82, 112 + Math.sin(angle) * 89]);
    inner.unshift([657 + Math.cos(angle) * 50, 112 + Math.sin(angle) * 57]);
  }
  return [...outer, ...inner];
}

const glyphs: Point[][][] = [
  n(21),
  [
    rectangle(209, 25, 241, 199),
    rectangle(232, 25, 349, 57),
    rectangle(232, 96, 330, 126),
    rectangle(232, 167, 349, 199),
  ],
  n(381),
  [c()],
  [
    [[751, 25], [787, 25], [834, 92], [881, 25], [915, 25], [850, 124], [818, 124]],
    rectangle(818, 114, 850, 199),
  ],
];

const across: Point = [Math.cos(0.32), Math.sin(0.32)];
const along: Point = [across[1], -across[0]];
const project = ([x, y]: Point, direction: Point) => x * direction[0] + y * direction[1];
const notes = [48, 50, 52, 55, 57, 60, 62, 64, 67];

function scan(polygon: Point[], offset: number): Interval[] {
  const crossings: number[] = [];
  polygon.forEach((point, index) => {
    const next = polygon[(index + 1) % polygon.length];
    const start = project(point, across);
    const end = project(next, across);
    if ((start <= offset) === (end <= offset)) return;
    const ratio = (offset - start) / (end - start);
    crossings.push(project(point, along) * (1 - ratio) + project(next, along) * ratio);
  });
  crossings.sort((a, b) => a - b);
  const intervals: Interval[] = [];
  for (let index = 0; index + 1 < crossings.length; index += 2) {
    intervals.push([crossings[index], crossings[index + 1]]);
  }
  return intervals;
}

function merge(intervals: Interval[]) {
  const merged: Interval[] = [];
  for (const interval of intervals.sort((a, b) => a[0] - b[0])) {
    const previous = merged.at(-1);
    if (previous && interval[0] <= previous[1]) previous[1] = Math.max(previous[1], interval[1]);
    else merged.push(interval);
  }
  return merged;
}

export const footerWires: Wire[] = glyphs.flatMap((glyph, index) => {
  const offsets = glyph.flat().map((point) => project(point, across));
  const from = Math.ceil(Math.min(...offsets) / 7.6);
  const to = Math.floor(Math.max(...offsets) / 7.6);
  const wires: Wire[] = [];
  for (let string = from; string <= to; string++) {
    const offset = string * 7.6;
    for (const [start, end] of merge(glyph.flatMap((polygon) => scan(polygon, offset)))) {
      if (end - start < 4) continue;
      wires.push({
        points: [
          offset * across[0] + start * along[0],
          offset * across[1] + start * along[1],
          offset * across[0] + end * along[0],
          offset * across[1] + end * along[1],
        ],
        note: notes[(index + string - from) % notes.length],
      });
    }
  }
  return wires;
});

export function wirePath({ points: [x1, y1, x2, y2] }: Wire) {
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`;
}
