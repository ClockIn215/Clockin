import type { ReactNode } from "react";
import { INK } from "./art";
import { at, SAMPLE_DAY } from "./model";

const SKY: [number, string][] = [[480, "#BFE6F7"], [660, "#9AD8F7"], [855, "#9AD8F7"], [875, "#FBD9A0"], [895, "#F9B97F"], [960, "#F9B97F"], [1020, "#8FA3C4"], [1260, "#7D90B4"]];

function sky(now: number): string {
  const i = Math.max(1, SKY.findIndex(([m]) => m >= now));
  const [a, from] = SKY[i - 1], [b, to] = SKY[i];
  const p = Math.min(1, Math.max(0, (now - a) / (b - a)));
  return `color-mix(in oklab, ${to} ${p * 100}%, ${from})`;
}

const SLATS = [0, 1, 2, 3, 4, 5, 6];
const DROPS = Array.from({ length: 26 }, (_, i) => ({ x: (i * 71) % 393, y: (i * 137) % 700, s: 0.7 + ((i * 13) % 7) / 10 }));

/** The courtyard: sky, sun, clouds and rain follow the hour, the wall stays put. */
export function Scene({ now, children }: { now: number; children: ReactNode }) {
  const p = (now - 480) / 660, rain = at(SAMPLE_DAY, now).rain;
  const cloud = Math.min(1, Math.max(0, (now - 870) / 150));
  return (
    <svg className="scene" viewBox="0 0 393 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true" style={{ background: sky(now) }}>
      <circle cx={350 + 8 * p} cy={172 - 84 * Math.sin(Math.PI * p)} r="34" fill="#fff" opacity={1 - cloud} />
      <g fill="#fff" opacity={0.85 * cloud} transform={`translate(${(1 - cloud) * 260} 0)`}>
        <path d="M232 128 Q226 96 262 94 Q274 60 312 70 Q344 56 358 88 Q400 86 400 128 Z" />
        <path d="M296 206 Q302 184 328 188 Q342 168 368 178 Q396 176 398 206 Z" opacity=".8" />
      </g>
      <rect y="330" width="393" height="600" fill="#FFC74A" />
      {[48, 253].map((x) => (
        <g key={x} transform={`translate(${x} 366)`}>
          <rect width="92" height="120" fill={INK} />
          {[0, 48].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              <rect width="44" height="120" fill="#157A5B" />
              {SLATS.map((k) => <rect key={k} x="6" y={12 + k * 15} width="32" height="4" fill="#0F5F50" />)}
            </g>
          ))}
        </g>
      ))}
      {children}
      {rain >= 60 && (
        <g className="rainfall" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7">
          {DROPS.map((d, i) => <path key={i} d={`M${d.x} ${d.y - 700} v${14 * d.s} M${d.x} ${d.y} v${14 * d.s}`} />)}
        </g>
      )}
    </svg>
  );
}
