export interface Wire {
  points: [number, number, number, number, number?, number?];
  note: number;
}

export const footerWires: Wire[] = [
  { points: [24, 188, 24, 38], note: 48 },
  { points: [24, 38, 151, 188], note: 52 },
  { points: [151, 188, 151, 38], note: 55 },
  { points: [212, 38, 212, 188], note: 50 },
  { points: [212, 38, 332, 38], note: 55 },
  { points: [212, 111, 309, 111], note: 57 },
  { points: [212, 188, 332, 188], note: 60 },
  { points: [390, 188, 390, 38], note: 52 },
  { points: [390, 38, 520, 188], note: 55 },
  { points: [520, 188, 520, 38], note: 59 },
  { points: [715, 57, 576, 112, 577, -7], note: 55 },
  { points: [576, 112, 715, 171, 577, 231], note: 62 },
  { points: [755, 38, 826, 116], note: 57 },
  { points: [897, 38, 826, 116], note: 60 },
  { points: [826, 116, 826, 188], note: 64 },
];

export function wirePath({ points: [x1, y1, x2, y2, cx, cy] }: Wire) {
  return cx === undefined || cy === undefined
    ? `M${x1} ${y1}L${x2} ${y2}`
    : `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`;
}
