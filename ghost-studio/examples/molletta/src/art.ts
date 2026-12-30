import type { GarmentId } from "./model";

/** Drawn with absolute M, L, C, Q and Z only, so every point can be moved by the wind. */
export type Shape = { d: string; fill?: string; stroke?: string; width?: number };
export type Garment = { id: GarmentId; name: string; one: string; end: "a" | "o" | "i"; w: number; h: number; pegs: number[]; shapes: Shape[] };

export const INK = "#1A1C4A";

export const GARMENTS: Garment[] = [
  { id: "tee", name: "Maglietta", one: "la maglietta", end: "a", w: 104, h: 104, pegs: [30, 74], shapes: [
    { d: "M28 0 L40 0 Q52 13 64 0 L76 0 L104 20 L92 43 L80 36 L80 104 L24 104 L24 36 L12 43 L0 20 Z", fill: "#F0512D" },
    { d: "M24 56 L80 56 L80 68 L24 68 Z", fill: "#FFFFFF" },
    { d: "M24 76 L80 76 L80 82 L24 82 Z", fill: "#FFFFFF" },
  ] },
  { id: "jeans", name: "Jeans", one: "i jeans", end: "i", w: 72, h: 142, pegs: [10, 62], shapes: [
    { d: "M4 0 L68 0 L72 142 L43 142 L36 48 L29 142 L0 142 Z", fill: "#3553C8" },
    { d: "M4 0 L68 0 L68.4 11 L3.6 11 Z", fill: "#24399A" },
    { d: "M8 13 Q10 29 24 29 M64 13 Q62 29 48 29 M36 11 L36 46", stroke: "#FFC74A", width: 2 },
    { d: "M0.6 131 L29.8 131 M42.2 131 L71.4 131", stroke: "#FFC74A", width: 2 },
  ] },
  { id: "socks", name: "Calzini", one: "i calzini", end: "i", w: 74, h: 70, pegs: [13, 53], shapes: [
    { d: "M2 0 L24 0 L24 38 Q25 44 31 47 Q39 51 37 60 Q34 70 24 68 L11 64 Q2 61 2 50 Z", fill: "#FFFFFF" },
    { d: "M42 0 L64 0 L64 38 Q65 44 71 47 Q76 51 74 60 Q71 70 62 68 L51 64 Q42 61 42 50 Z", fill: "#FFFFFF" },
    { d: "M2 8 L24 8 L24 15 L2 15 Z M42 8 L64 8 L64 15 L42 15 Z", fill: "#157A5B" },
    { d: "M2 20 L24 20 L24 24 L2 24 Z M42 20 L64 20 L64 24 L42 24 Z", fill: "#157A5B" },
  ] },
  { id: "sheet", name: "Lenzuolo", one: "il lenzuolo", end: "o", w: 150, h: 128, pegs: [6, 75, 144], shapes: [
    { d: "M0 0 Q38 7 75 0 Q112 7 150 0 L150 128 L0 128 Z", fill: "#FFFFFF" },
    { d: "M20 3 L38 4 L38 128 L20 128 Z M66 1 L84 1 L84 128 L66 128 Z M112 4 L130 3 L130 128 L112 128 Z", fill: "#F9A48F" },
  ] },
  { id: "towel", name: "Asciugamano", one: "l'asciugamano", end: "o", w: 78, h: 116, pegs: [8, 70], shapes: [
    { d: "M0 0 Q39 6 78 0 L78 116 L0 116 Z", fill: "#157A5B" },
    { d: "M0 80 L78 80 L78 90 L0 90 Z M0 96 L78 96 L78 101 L0 101 Z", fill: "#BFE8D3" },
  ] },
  { id: "hoodie", name: "Felpa", one: "la felpa", end: "a", w: 124, h: 116, pegs: [40, 84], shapes: [
    { d: "M36 6 L88 6 L112 22 L124 98 L104 102 L94 54 L94 116 L30 116 L30 54 L20 102 L0 98 L12 22 Z", fill: "#F59BC1" },
    { d: "M40 0 Q62 -6 84 0 Q90 20 62 34 Q34 20 40 0 Z", fill: "#D9709D" },
    { d: "M46 80 L78 80 L86 104 L38 104 Z", fill: "#D9709D" },
    { d: "M54 32 L53 52 M70 32 L71 52", stroke: "#FFFFFF", width: 2.5 },
  ] },
];

export const garment = (id: GarmentId) => GARMENTS.find((g) => g.id === id) ?? GARMENTS[0];

/** Damp cloth looks darker. Mixes a colour towards ink by how wet it is. */
export function damp(hex: string, wet: number): string {
  const read = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const a = read(hex), b = read(INK), k = 0.34 * wet;
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(" ")})`;
}

/** Moves every point of a path. The pegs hold the top, the hem travels furthest. */
export function warp(d: string, move: (x: number, y: number) => [number, number]): string {
  return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x: string, y: string) => {
    const [a, b] = move(Number(x), Number(y));
    return `${a.toFixed(1)} ${b.toFixed(1)}`;
  });
}
