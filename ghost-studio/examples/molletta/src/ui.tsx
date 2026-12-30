import type { ButtonHTMLAttributes } from "react";
import { garment } from "./art";
import { clock, dryingPower, SAMPLE_DAY, type GarmentId } from "./model";

export function Button({ quiet, ...rest }: { quiet?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={quiet ? "button quiet" : "button"} {...rest} />;
}

/** One garment. A tap hangs it, another takes it down. */
export function Tile({ id, on, toggle }: { id: GarmentId; on: boolean; toggle: () => void }) {
  const g = garment(id);
  return (
    <button type="button" className="tile" aria-pressed={on} onClick={toggle}>
      <svg viewBox={`-3 -8 ${g.w + 6} ${g.h + 12}`} aria-hidden="true">
        {g.shapes.map((s, i) => <path key={i} d={s.d} fill={s.fill ?? "none"} stroke={s.stroke} strokeWidth={s.width} strokeLinecap="round" />)}
      </svg>
      {g.name}
    </button>
  );
}

type DayProps = { from: number; to: number; now?: number; min?: number; onScrub?: (m: number) => void };
const FIRST = SAMPLE_DAY[0].h * 60, SPAN = SAMPLE_DAY.length * 60, PEAK = Math.max(...SAMPLE_DAY.map(dryingPower));

/** The day in one row: taller bars dry faster, grey ones are rain. With `onScrub` it becomes a slider. */
export function Day({ from, to, now, min = FIRST, onScrub }: DayProps) {
  return (
    <div className="day">
      <div className="bars">
        {SAMPLE_DAY.map((x) => {
          const rain = x.rain >= 60, m = x.h * 60;
          const kind = rain ? "bar rain" : m + 60 > from && m < to ? "bar best" : "bar";
          return <i key={x.h} className={kind} style={{ height: rain ? 34 : 16 + (dryingPower(x) / PEAK) * 74 }} />;
        })}
        {now !== undefined && <b className="needle" style={{ left: `${((now - FIRST) / SPAN) * 100}%` }}><span>{clock(now)}</span></b>}
        {now !== undefined && onScrub && (
          <input type="range" aria-label="Ora" aria-valuetext={clock(now)} min={FIRST} max={FIRST + SPAN} step={5} value={now}
            onChange={(e) => onScrub(Math.max(min, Math.min(FIRST + SPAN - 5, Number(e.target.value))))} />
        )}
      </div>
      <div className="hours">{SAMPLE_DAY.map((x) => <span key={x.h}>{x.h % 3 === 2 ? x.h : ""}</span>)}</div>
    </div>
  );
}
