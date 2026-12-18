"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { ArrowRight, Download } from "lucide-react";
import { shades } from "@/components/ui/PaintPreview";

import {useRoom} from "../ui/RoomState";
import Button from "@/components/ui/Button";

const money = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 0 });
const range = (low: number, high: number) =>
  `$${money.format(Math.floor(low))} – $${money.format(Math.ceil(high))}`;

export default function Calculator({onChange}:{onChange:(flags:boolean[])=>void}) {
  const {colours}=useRoom();
  const [pdf, setPdf] = useState<"idle"|"busy"|"failed">("idle");
  const [floorInput, setArea] = useState({ value: "800", metric: false });
  const [trimInput, setTrim] = useState({ value: "", metric: false });
  const [metric, setMetric] = useState(false);
  const [walls, setWalls] = useState(true);
  const [ceilings, setCeilings] = useState(false);
  const [doors, setDoors] = useState(false);
  const [withTrim, setWithTrim] = useState(false);
  const size = Number(floorInput.value) * (floorInput.metric ? 1 / 0.09290304 : 1);
  const length = Number(trimInput.value) * (trimInput.metric ? 1 / 0.3048 : 1);
  const area = floorInput.metric === metric || !floorInput.value ? floorInput.value
    : String(Number((size * (metric ? 0.09290304 : 1)).toFixed(3)));
  const trim = trimInput.metric === metric || !trimInput.value ? trimInput.value
    : String(Number((length * (metric ? 0.3048 : 1)).toFixed(3)));
  const unit = metric ? "m²" : "sq ft";
  const linear = metric ? "m" : "ft";
  const items = [
    { label: "Walls", selected: walls, set: setWalls, low: size * 2, high: size * 3 },
    { label: "Ceilings", selected: ceilings, set: setCeilings, low: size, high: size * 2 },
    { label: "Doors", selected: doors, set: setDoors, low: size * 0.25, high: size },
    { label: "Trim", selected: withTrim, set: setWithTrim, low: length, high: length * 2 },
  ];
  const chosen = items.filter(item => item.selected);
  const error = !chosen.length ? "Select at least one surface."
    : !(size > 0 && size <= 10000.1) ? "Enter a positive floor area up to 10,000 sq ft (929 m²)."
    : withTrim && !(length > 0 && length <= 5000) ? "Enter a trim length up to 5,000 ft (1,524 m)."
    : "";
  const total = range(chosen.reduce((n, i) => n + i.low, 0), chosen.reduce((n, i) => n + i.high, 0));

  const rows = items.flatMap((item,i) => item.selected ? [{
    label: item.label + (i === 3 ? " (" + trim + " " + linear + ")" : ""),
    colour: shades[colours[i]][0], hex: shades[colours[i]][1], cost: range(item.low,item.high),
  }] : []);

  async function savePdf() {
    setPdf("busy");
    try {
      const {downloadEstimate} = await import("@/lib/estimate-pdf");
      await downloadEstimate(area + " " + unit, total, rows);
      track("estimate_pdf", {surfaces:rows.length});
      setPdf("idle");
    } catch {
      setPdf("failed");
    }
  }

  function transfer() {
    track("estimate_to_quote", {surfaces:rows.length});
    const notes = document.querySelector<HTMLTextAreaElement>("#details");
    if (!notes) return;
    const summary = `Painting estimate: ${area} ${unit}, ${chosen.map(i => i.label).join(", ")}${withTrim ? " (" + trim + " " + linear + ")" : ""}. Planning range CAD ${total} before tax. Colours: ${rows.map(row=>row.label+" - "+row.colour).join(", ")}.`;
    const original = notes.value.split("\n").filter(line => line !== notes.dataset.estimate).join("\n");
    const updated = [original, summary].filter(Boolean).join("\n");
    if (updated.length <= notes.maxLength) {
      notes.value = updated;
      notes.dataset.estimate = summary;
      notes.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  return <>
        <div className="estimate-inputs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="paint-area" className="font-semibold">Floor area</label>
            <div className="estimate-units">
              {[false, true].map(value => <button key={String(value)} type="button" aria-pressed={metric === value}
                onClick={() => setMetric(value)}>{value ? "m²" : "sq ft"}</button>)}
            </div>
          </div>
          <div className="estimate-measure">
            <input type="number" id="paint-area" min="0" step="any" inputMode="decimal" aria-label={`Floor area in ${unit}`}
              value={area} onChange={e => setArea({ value: e.target.value, metric })} />
            <span>{unit}</span>
          </div>
          <fieldset className="mt-6">
            <legend className="mb-3 font-semibold">Surfaces to paint</legend>
            <div className="estimate-options">
              {items.map(item => <label key={item.label}>
                <input type="checkbox" checked={item.selected} onChange={e => {item.set(e.target.checked); onChange(items.map(i=>i===item?e.target.checked:i.selected)); track("surface_changed", {surface:item.label,selected:e.target.checked});}} />
                {item.label}
              </label>)}
            </div>
          </fieldset>
          {withTrim && <label className="mt-4 block">Total trim length ({linear})
            <input className="field-input mt-1" type="number" min="0" step="any" inputMode="decimal"
              value={trim} onChange={e => setTrim({ value: e.target.value, metric })} />
          </label>}
          <div className="mt-6 border-t border-line pt-4">
            <p className="text-small text-muted">Budget guide · CAD before tax</p>
            <p className="mt-1 font-display text-h3 text-brand-deep">{error || total}</p>
          </div>
          {!error && <div className="estimate-swatches">
            {rows.map(row=><div key={row.label}><i style={{background:row.hex}} /><span>{row.label}</span><strong>{row.colour}</strong></div>)}
          </div>}
          <p className="mt-5 text-small text-muted">For a 12 × 10 ft bedroom, enter 120 sq ft. Small jobs may carry a minimum charge.</p>
        </div>

        <div className="estimate-result on-dark">
          <p className="eyebrow">Planning range · CAD before tax</p>
          <div aria-live="polite" aria-atomic="true">
            {error ? <p className="my-6">{error}</p> : <>
              <p className="estimate-total">{total}</p>
              {chosen.map(i => <div className="estimate-line" key={i.label}>
                <span>{i.label}</span><span>{range(i.low, i.high)}</span>
              </div>)}
            </>}
          </div>
          <p className="mt-5 text-small text-white/85">Based on published local rates for labour and two coats of paint. This is a budget guide, not a Harbourline quote.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {!error && <Button variant="inverse" disabled={pdf==="busy"} onClick={savePdf}>
              <Download size={16} aria-hidden="true"/>{pdf==="busy" ? "Preparing…" : "Download PDF"}
            </Button>}
            {pdf==="failed" && <p role="alert">Could not create your PDF. Please try again.</p>}
            {error ? <Button href="#quote">Request a quote</Button> :
              <Button href="#quote" onClick={transfer}>Get a quote for this project <ArrowRight size={16} aria-hidden="true" /></Button>}
          </div>
        </div>
  </>;
}
