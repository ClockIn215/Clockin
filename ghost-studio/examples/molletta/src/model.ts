/** One hour of forecast. Wind in m/s, sun in W/m2, rain as a probability. */
export type Hour = { h: number; temp: number; humidity: number; wind: number; sun: number; rain: number };
export type GarmentId = "tee" | "jeans" | "socks" | "sheet" | "towel" | "hoodie";

/**
 * Water left after the spin, in kg per square metre of cloth that air can reach.
 * Folds, pockets and hoods count as extra water because air barely gets in.
 * Estimates, not lab measurements.
 */
export const WATER: Record<GarmentId, number> = {
  socks: 0.8, tee: 0.9, sheet: 0.8, towel: 1.7, jeans: 2.2, hoodie: 4.6,
};

const H = (h: number, temp: number, humidity: number, wind: number, sun: number, rain: number): Hour =>
  ({ h, temp, humidity, wind, sun, rain });

/** An invented day, so the demo always tells the same story. */
export const SAMPLE_DAY: Hour[] = [
  H(8, 18, 72, 1.0, 180, 0), H(9, 20, 65, 1.4, 340, 0), H(10, 22, 58, 2.0, 520, 0),
  H(11, 24, 52, 2.6, 680, 0), H(12, 26, 47, 3.1, 780, 0), H(13, 27, 44, 3.4, 800, 5),
  H(14, 27, 45, 3.6, 700, 10), H(15, 26, 50, 3.8, 480, 20), H(16, 24, 60, 4.2, 220, 40),
  H(17, 21, 80, 5.0, 60, 85), H(18, 19, 90, 4.0, 20, 95), H(19, 18, 92, 2.5, 5, 80),
  H(20, 18, 88, 1.6, 0, 40),
];

const RAIN = 60;
const STEP = 5;

/** Saturation vapour pressure in kPa (Tetens). */
const saturation = (t: number) => 0.6108 * Math.exp((17.27 * t) / (t + 237.3));

/** Damp cloth gives up water more slowly than an open pool, which is what the formula describes. */
const CLOTH = 0.5;

/** Water leaving the cloth, in kg per square metre per hour. */
export function dryingPower(x: Hour): number {
  if (x.rain >= RAIN) return 0;
  const deficit = saturation(x.temp) * (1 - x.humidity / 100);
  const wind = (deficit * (0.089 + 0.0782 * x.wind) * 3600) / 2257;
  const sun = (x.sun * 0.4 * 3600) / 2.45e6;
  return CLOTH * (wind + sun);
}

export const at = (day: Hour[], minute: number): Hour =>
  day[Math.max(0, Math.min(day.length - 1, Math.floor(minute / 60) - day[0].h))];

/** Minute of the day when the first rain starts, or null on a dry day. */
export function rainStart(day: Hour[], from: number): number | null {
  const wet = day.find((x) => x.rain >= RAIN && x.h * 60 >= from);
  return wet ? wet.h * 60 : null;
}

/** Share of water already gone, from 0 to 1, for a garment hung at `start`. */
export function dryness(day: Hour[], id: GarmentId, start: number, now: number): number {
  let left = WATER[id];
  for (let m = start; m < now && left > 0; m += STEP) left -= (dryingPower(at(day, m)) * STEP) / 60;
  return 1 - Math.max(0, left) / WATER[id];
}

/** When the garment is dry, or null if rain or evening gets there first. */
export function dryAt(day: Hour[], id: GarmentId, start: number): number | null {
  const end = rainStart(day, start) ?? (day[day.length - 1].h + 1) * 60;
  let left = WATER[id];
  for (let m = start; m < end; m += STEP) {
    left -= (dryingPower(at(day, m)) * STEP) / 60;
    if (left <= 0) return m + STEP;
  }
  return null;
}

export type Plan = { start: number; done: number | null; late: GarmentId[]; rain: number | null };

/** What happens to this basket if it goes out at `start`. */
export function planFrom(day: Hour[], ids: GarmentId[], start: number): Plan {
  const times = ids.map((id) => ({ id, t: dryAt(day, id, start) }));
  const dry = times.flatMap((x) => (x.t === null ? [] : [x.t]));
  return {
    start,
    done: dry.length ? Math.max(...dry) : null,
    late: times.filter((x) => x.t === null).map((x) => x.id),
    rain: rainStart(day, start),
  };
}

/** The start with the fewest garments left wet, then the shortest wait, then the earliest. */
export function bestPlan(day: Hour[], ids: GarmentId[], now: number): Plan {
  const last = (day[day.length - 1].h + 1) * 60;
  let best = planFrom(day, ids, Math.ceil(now / 30) * 30);
  for (let s = best.start + 30; s < last; s += 30) {
    const p = planFrom(day, ids, s);
    if (p.done === null) continue;
    const wait = p.done - p.start;
    const bestWait = best.done === null ? Infinity : best.done - best.start;
    if (p.late.length < best.late.length || (p.late.length === best.late.length && wait < bestWait)) best = p;
  }
  return best;
}

export const clock = (m: number) => `${Math.floor(m / 60)}:${String(Math.round(m % 60)).padStart(2, "0")}`;
export const span = (m: number) => {
  const h = Math.floor(m / 60), r = Math.round(m % 60);
  const hours = h === 1 ? "1 ora" : `${h} ore`;
  return h === 0 ? `${r} minuti` : r === 0 ? hours : `${hours} e ${r}`;
};
