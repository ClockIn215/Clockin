import { useState, type ReactNode } from "react";
import { garment, GARMENTS } from "./art";
import { Line } from "./Line";
import { at, bestPlan, clock, dryAt, dryness, planFrom, rainStart, SAMPLE_DAY, span, type GarmentId } from "./model";
import { Scene } from "./Scene";
import { Button, Day, Tile } from "./ui";

type Step = "today" | "pick" | "out" | "folding" | "done";
const NOW = 9 * 60 + 40;
const COUNT = ["Zero", "Un", "Due", "Tre", "Quattro", "Cinque", "Sei"];
const capi = (n: number) => (n === 1 ? "1 capo" : `${n} capi`);
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const alle = (m: number) => `alle ${m % 60 === 0 ? m / 60 : clock(m)}`;

export default function App() {
  const [step, setStep] = useState<Step>("today");
  const [basket, setBasket] = useState<GarmentId[]>([]);
  const [start, setStart] = useState(NOW);
  const [now, setNow] = useState(NOW);
  const [asked, setAsked] = useState(false);
  const [margin, setMargin] = useState<{ dry: number; total: number; before: number | null }>({ dry: 0, total: 0, before: null });

  const day = SAMPLE_DAY, rain = rainStart(day, NOW);
  const hung = step === "out" || step === "folding";
  const plan = hung ? planFrom(day, basket, start) : bestPlan(day, basket.length ? basket : ["tee"], NOW);
  const wet = (id: GarmentId) => (hung ? 1 - dryness(day, id, start, now) : 1);
  const dry = basket.filter((id) => wet(id) <= 0);
  const raining = at(day, now).rain >= 60;
  const until = rain === null ? "" : ` Alle ${rain / 60} piove.`;

  const toggle = (id: GarmentId) => setBasket((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]));
  const hang = () => { setStart(plan.start); setNow(plan.start); setAsked(false); setStep("out"); };
  const collect = () => {
    setMargin({ dry: dry.length, total: basket.length, before: rain !== null && now < rain ? rain - now : null });
    setStep("folding");
    setTimeout(() => { setBasket([]); setStep("done"); }, 380 + basket.length * 70);
  };
  const again = () => { setNow(NOW); setStep("today"); };

  let title: ReactNode, note = "", sheet: ReactNode;

  if (step === "today") {
    title = <>Stendi<br />{alle(plan.start)}.</>;
    note = plan.done === null ? "Oggi non si asciuga niente." : `Una maglietta si asciuga in ${span(plan.done - plan.start)}.${until}`;
    sheet = <>
      <h2>Oggi a Milano</h2>
      <Day from={plan.start} to={plan.done ?? plan.start} />
      <p>Più alta è la barra, prima si asciuga. Giornata di prova.</p>
      <Button onClick={() => setStep("pick")}>Scegli i panni</Button>
    </>;
  } else if (step === "pick") {
    title = basket.length ? <>{COUNT[basket.length]} {basket.length === 1 ? "capo" : "capi"},<br />{alle(plan.start)}.</> : <>Il filo<br />è vuoto.</>;
    sheet = <>
      <h2>Cosa hai lavato?</h2>
      <div className="tiles">{GARMENTS.map((g) => <Tile key={g.id} id={g.id} on={basket.includes(g.id)} toggle={() => toggle(g.id)} />)}</div>
      <Button disabled={!basket.length} onClick={hang}>{basket.length ? `Stendi ${capi(basket.length)}` : "Tocca un capo"}</Button>
    </>;
  } else if (step === "out" && plan.late.length && !asked) {
    const one = plan.late.length === 1 ? garment(plan.late[0]) : null, end = one?.end ?? "i", many = end === "i";
    title = <>{one ? cap(one.one) : `${COUNT[plan.late.length]} capi`} non<br />{many ? "fanno" : "fa"} in tempo.</>;
    sheet = <>
      <h2>Alle {(plan.rain ?? 0) / 60} piove e {many ? "sarebbero" : "sarebbe"} ancora umid{end}.</h2>
      {plan.done !== null && <p>{basket.length - plan.late.length === 1 ? "L’altro capo è pronto" : "Gli altri capi sono pronti"} {alle(plan.done)}.</p>}
      <Button onClick={() => {
        const rest = basket.filter((id) => !plan.late.includes(id));
        setBasket(rest); setAsked(true);
        if (!rest.length) setStep("pick");
      }}>Porta{end === "i" ? "li" : `l${end}`} dentro</Button>
      <Button quiet onClick={() => setAsked(true)}>Lascia{end === "i" ? "li" : `l${end}`} fuori</Button>
    </>;
  } else if (step === "out" || step === "folding") {
    const all = dry.length === basket.length;
    if (all) { title = <>Tutto<br />asciutto.</>; note = raining ? "Però piove. Ritira subito." : rain === null ? "Ritira quando vuoi." : `Ritira prima delle ${rain / 60}.`; }
    else if (raining) { title = <>Piove<br />sul filo.</>; note = `${capi(basket.length - dry.length)} da finire in casa.`; }
    else if (plan.done !== null && plan.done > now) { title = <>Ancora<br />{span(plan.done - now)}.</>; note = "Trascina l’ora e guarda il filo."; }
    else { title = <>Il resto<br />è umido.</>; note = dry.length === 1 ? "Un capo è pronto." : `${dry.length} capi sono pronti.`; }
    sheet = <>
      <Day from={start} to={plan.done ?? start} now={now} min={start} onScrub={setNow} />
      {all || raining ? <Button onClick={collect} disabled={step === "folding"}>Ritira i panni</Button> : (
        <ul>{[...basket].sort((a, b) => (dryAt(day, a, start) ?? 9999) - (dryAt(day, b, start) ?? 9999)).map((id) => {
          const g = garment(id), t = dryAt(day, id, start), ok = wet(id) <= 0;
          return <li key={id}><span>{g.name}</span><b className={ok ? "ok" : t === null ? "late" : ""}>
            {ok ? `Asciutt${g.end}` : t === null ? (g.end === "i" ? "Non fanno in tempo" : "Non fa in tempo") : alle(t)}</b></li>;
        })}</ul>
      )}
      {!all && !raining && plan.done !== null && now >= plan.done && <Button onClick={collect} disabled={step === "folding"}>Ritira {capi(dry.length)}</Button>}
    </>;
  } else {
    title = margin.before !== null ? <>Fatto.<br />Ora piova.</> : <>Fatto.</>;
    note = `${margin.dry === 1 ? "1 capo asciutto" : `${margin.dry} capi asciutti`}${margin.dry < margin.total ? ` su ${margin.total}` : ""}${margin.before !== null ? `, ${span(margin.before)} prima della pioggia` : ""}.`;
    sheet = <><h2>Alla prossima lavatrice</h2><Button onClick={again}>Ricomincia</Button></>;
  }

  const view = step === "out" ? (plan.late.length && !asked ? "late" : dry.length === basket.length || raining ? "ready" : "out") : step;
  return (
    <main className="phone">
      <Scene now={step === "done" && margin.before !== null ? (rain ?? now) : now}>
        <Line ids={basket} wet={wet} wind={at(day, now).wind} leaving={step === "folding"} />
      </Scene>
      <header key={`t-${view}`} aria-live="polite"><h1>{title}</h1>{note && <p>{note}</p>}</header>
      <section className="sheet" key={`s-${step === "folding" ? "ready" : view}`}>{sheet}</section>
    </main>
  );
}
