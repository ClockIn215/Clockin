import { useEffect, useRef } from "react";
import { damp, garment, INK, warp } from "./art";
import type { GarmentId } from "./model";

type Props = { ids: GarmentId[]; wet: (id: GarmentId) => number; wind: number; leaving: boolean };
type Motion = { x: number; k: number; born: number; left: number };

const WIDTH = 393;
const ROPE = 232;
const GAP = 10;
const DROP = 420;
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = (p: number) => 1 - (1 - Math.min(1, Math.max(0, p))) ** 3;

/** The washing line. Cloth moves with the forecast wind and gets its colour back as it dries. */
export function Line({ ids, wet, wind, leaving }: Props) {
  const root = useRef<SVGGElement>(null);
  const rope = useRef<SVGPathElement>(null);
  const motion = useRef(new Map<GarmentId, Motion>());
  const live = useRef({ ids, wet, wind, leaving });
  const sag = useRef(8);
  useEffect(() => { live.current = { ids, wet, wind, leaving }; });

  useEffect(() => {
    let raf = 0, last = performance.now(), phase = 0, gust = live.current.wind;
    const tick = (t: number) => {
      const s = live.current, dt = Math.min(50, t - last), calm = still(), follow = calm ? 1 : 1 - Math.exp(-dt / 90);
      last = t;
      gust += (s.wind - gust) * follow;
      phase += (dt / 1000) * (1.6 + gust * 0.45);
      const items = s.ids.map(garment);
      const total = items.reduce((a, g) => a + g.w, 0) + GAP * Math.max(0, items.length - 1);
      const k = Math.min(1.05, 361 / Math.max(1, total));
      const load = items.reduce((a, g) => a + 2.2 + s.wet(g.id) * 2.6, 0);
      sag.current += ((s.leaving ? 8 : 8 + load) - sag.current) * follow;
      const dip = (x: number) => { const u = x / WIDTH; return ROPE + 4 * sag.current * u * (1 - u); };
      rope.current?.setAttribute("d", `M0 ${ROPE} Q${WIDTH / 2} ${ROPE + sag.current * 2} ${WIDTH} ${ROPE}`);

      let x = (WIDTH - total * k) / 2;
      items.forEach((g, i) => {
        let m = motion.current.get(g.id);
        if (!m) motion.current.set(g.id, (m = { x, k, born: t, left: 0 }));
        m.x += (x - m.x) * follow;
        m.k += (k - m.k) * follow;
        if (s.leaving && !m.left) m.left = t + i * 70;
        x += (g.w + GAP) * k;
        const el = root.current?.querySelector<SVGGElement>(`[data-id="${g.id}"]`);
        if (!el) return;
        const damping = s.wet(g.id), fall = calm ? 1 : ease((t - m.born) / DROP);
        const gone = m.left ? Math.max(0, (t - m.left) / 380) : 0;
        const y = dip(m.x + (g.w * m.k) / 2) - (1 - fall) * 150 + (calm ? gone * 700 : gone * gone * 700);
        el.setAttribute("transform", `translate(${m.x.toFixed(2)} ${y.toFixed(2)}) scale(${m.k.toFixed(4)})`);
        const reach = calm ? 0 : (0.9 + gust * 1.15) * (1 - damping * 0.45), off = i * 1.7;
        el.querySelectorAll<SVGPathElement>("[data-s]").forEach((p, n) => {
          const shape = g.shapes[n];
          p.setAttribute("d", warp(shape.d, (px, py) => {
            const v = Math.max(0, py) / 100;
            const sway = Math.sin(phase - v * 1.9 + off) + 0.45;
            return [px + reach * sway * v ** 1.4 * 2.1, py + reach * 0.5 * Math.sin(phase * 1.3 + px * 0.05 + off) * v];
          }));
          if (shape.fill) p.setAttribute("fill", damp(shape.fill, damping));
        });
      });
      for (const id of motion.current.keys()) if (!s.ids.includes(id)) motion.current.delete(id);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <g ref={root}>
      <path ref={rope} fill="none" stroke={INK} strokeWidth="2.5" />
      {ids.map((id) => {
        const g = garment(id);
        return (
          <g key={id} data-id={id} transform="translate(0 -400)">
            {g.shapes.map((s, i) => (
              <path key={i} data-s d={s.d} fill={s.fill ?? "none"} stroke={s.stroke} strokeWidth={s.width} strokeLinecap="round" />
            ))}
            {g.pegs.map((x) => <rect key={x} x={x - 4} y={-9} width="8" height="20" rx="2.5" fill="#F0512D" stroke={INK} strokeWidth="1.2" />)}
          </g>
        );
      })}
    </g>
  );
}
