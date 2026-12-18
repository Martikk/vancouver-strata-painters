"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {useRoom} from "./RoomState";
import CoastRoom from "./CoastRoom";
import { track } from "@/lib/analytics";
import { ImagePlus, MoveHorizontal } from "lucide-react";

export const shades = [
  ["Sea glass", "#82aa99"], ["Sandstone", "#d4b088"],
  ["North Shore", "#7799b5"], ["Porcelain", "#faf8f4"],
  ["Harbour", "#21534e"], ["Mist", "#cddbdc"],
  ["Oyster", "#e1d8ca"], ["Clay", "#b27b62"], ["Flax", "#c7b590"],
  ["Cedar", "#835e49"], ["Fern", "#667c60"], ["Lichen", "#abb497"],
  ["Glacier", "#a4bbc6"], ["Slate", "#586f82"], ["Ink", "#273c4c"],
];

type Photo = { url: string; ratio: number };
type Point = [number, number];

const collections = [
  {name:"Coast", colours:[0,1,2,3,4], scheme:[0,3,4,3]},
  {name:"Earth", colours:[6,7,8,9,3], scheme:[6,3,9,8]},
  {name:"Forest", colours:[10,11,0,4,6], scheme:[11,6,4,10]},
  {name:"Inlet", colours:[5,12,13,14,3], scheme:[12,3,14,5]},
];
const surfaces = ["Walls","Ceilings","Doors","Trim"];

export default function PaintPreview({ near, active, colours, setColours }: {
  near:boolean; active: boolean[]; colours: number[]; setColours: (next: number[]) => void;
}) {
  const {ready,evening,setEvening,sheen,setSheen,angle,setAngle,split,setSplit,setPhotoOpen,setDetails}=useRoom();
  const [, ,doors,trim]=active;
  useEffect(()=>{setDetails([doors,trim]);},[doors,trim,setDetails]);
  const [collection, setCollection] = useState(0);
  const [target, setTarget] = useState(0);
  const surface = target<2 || active[target] ? target : 0;
  const shade = colours[surface];
  const palette = collections[collection];
  function choose(i: number) {
    setColours(colours.map((v,k)=> k === surface ? i : v));
    if (split===100) setSplit(0);
    track("colour_selected", {surface: surfaces[surface], shade: shades[i][0]});
  }
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [points, setPoints] = useState<Point[]>([]);

  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const sequence = useRef(0);
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url); }, [photo]);

  async function loadPhoto(source: File) {
    const id = ++sequence.current;
    setError("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(source.type) || source.size > 15000000) {
      setError("Choose a JPEG, PNG or WebP file up to 15 MB.");
      return;
    }
    const url = URL.createObjectURL(source);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (sequence.current !== id) { URL.revokeObjectURL(url); return; }
      track("photo_loaded");
      setPhotoOpen(true);
      setPhoto({ url, ratio: image.naturalWidth / image.naturalHeight });
      setPoints([]);
      setEditing(true);
      setSplit(0);
    } catch {
      URL.revokeObjectURL(url);
      setError("This image could not be opened. Try another photo.");
    }
  }

  const tint = shades[shade][1];
  const polygon = points.map(point => point.join(",")).join(" ");
  return (
    <div className="paint-preview" style={{ "--wall": shades[colours[0]][1], "--ceiling": shades[colours[1]][1], "--door": shades[colours[2]][1], "--trim": shades[colours[3]][1] } as CSSProperties}>
      <div className="preview-frame" data-room-slot={!photo} data-live={ready && !photo} style={photo ? { aspectRatio: photo.ratio, maxWidth: 490 * photo.ratio } : undefined}>
        <div className="comparison-plane">
        <canvas className="room-flight" aria-hidden="true" hidden width="1440" height="960"/>
        {photo ? <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Your room" src={photo.url} />
          <svg className="paint-mask" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"
            style={{ clipPath: `inset(0 0 0 ${editing ? 0 : split}%)` }}>
            <polygon points={polygon} fill={tint} />
          </svg>
          {editing && <svg className="paint-outline" viewBox="0 0 100 100" preserveAspectRatio="none"
            aria-label="Trace the area to paint" onClick={event => {
              const r = event.currentTarget.getBoundingClientRect();
              setPoints([...points, [100*(event.clientX-r.left)/r.width, 100*(event.clientY-r.top)/r.height]]);
            }}>
            <polygon points={polygon} fill="none" stroke="white" strokeWidth=".5" />
            {points.map(([x,y], i) => <circle key={i} cx={x} cy={y} r="1" stroke="#134b45" strokeWidth=".35" fill="white" />)}
          </svg>}
        </> : near && !ready && <CoastRoom evening={evening} split={split} sheen={sheen}
          paints={colours.map((c,i)=>i<2 || active[i]?shades[c][1]:null)} />}
        {!editing && <div className="preview-divider" style={{left: split + "%", "--handle-offset": (14 - .28*split) + "px"} as CSSProperties}><MoveHorizontal size={28} /></div>}
        {!editing && <input className="compare-range" type="range" min="0" max="100" value={split}
          aria-label="Before and after comparison" aria-valuetext={`${split}% before, ${100-split}% after`}
          onPointerUp={() => track("comparison_used")} onChange={e => setSplit(Number(e.target.value))} />}
        </div>
      </div>
      <div className="studio-controls">
      {!editing && <div className="flex justify-between text-small">
        <button className="preview-action" type="button" onClick={() => setSplit(100)}>Before</button>
        <span className="self-center text-muted">Drag to compare</span>
        <button className="preview-action" type="button" onClick={() => setSplit(0)}>After</button>
      </div>}
      {!photo && <div className="studio-lighting">
        <div className="studio-modes">
        <button type="button" aria-pressed={!evening} onClick={()=>{setEvening(false);}}>Day</button>
        <button type="button" aria-pressed={evening} onClick={()=>{setEvening(true);}}>Evening</button>

        </div>
        <div className="studio-modes finish-mode">
        {["Matte","Satin","Semi-gloss"].map((name,i)=><button key={name} type="button" aria-pressed={sheen===i} onClick={()=>setSheen(i)}>{name}</button>)}
        </div>
      </div>}
      <div className="palette-tools">
        <label>Surface
          <select value={surface} onChange={e=>setTarget(Number(e.target.value))}>
            {surfaces.map((name,i)=><option key={name} disabled={i>1 && !active[i]} value={i}>{name}</option>)}
          </select>
        </label>
        <label>Collection
          <select value={collection} onChange={e=>setCollection(Number(e.target.value))}>
            {collections.map(({name},i)=><option key={name} value={i}>{name}</option>)}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-1">

        <strong>{shades[shade][0]}</strong>
        <div className="flex">
          {palette.colours.map(i => { const [name,hex]=shades[i]; return <button type="button" className="finish-chip" aria-label={name}
            key={name} aria-pressed={i===shade} onClick={() => choose(i)}>
            <span style={{background:hex}} /></button>})}
        </div>
      </div>
      {!photo ? ready && <label className="flex items-center gap-4 text-small">Camera angle
        <input className="min-h-11 min-w-0 flex-1 accent-brand" type="range" min="-18" max="18" value={angle}
          onChange={e=>setAngle(Number(e.target.value))} />
      </label> : <div className="flex flex-wrap gap-x-4">
        {editing ? <>
          <button type="button" className="preview-action" disabled={!points.length} onClick={() => setPoints(points.slice(0,-1))}>Undo</button>
          <button type="button" className="preview-action" disabled={points.length < 3} onClick={() => setEditing(false)}>Apply colour</button>
        </> : <button type="button" className="preview-action" onClick={() => {setPoints([]); setEditing(true);}}>Redraw area</button>}
        <button type="button" className="preview-action" onClick={() => {
          sequence.current++; setPhotoOpen(false); setPhoto(null); setEditing(false); setPoints([]); setSplit(0); setError("");
        }}>Remove photo</button>
      </div>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-h3">{photo ? "Your room" : "Colour preview"}</h3>
        <input type="file" hidden ref={file} accept="image/jpeg,image/png,image/webp"
          onChange={e => {
            const item = e.target.files?.[0];
            if (item) void loadPhoto(item);
            e.target.value = "";
          }} />
        <button type="button" className="preview-action" onClick={() => file.current?.click()}>
          <ImagePlus size={18} aria-hidden="true" />{photo ? "Change photo" : "Use my photo"}
        </button>
      </div>
      <p className="my-3 text-small text-muted">
        {photo ? "Tap around the area to paint, then choose Apply. Your photo stays on this device."
          : "Preview walls and ceilings freely. Only checked surfaces count toward your estimate."}
      </p>
      {error && <p role="alert">{error}</p>}
      <button type="button" className="preview-action palette-set" onClick={()=>{
        setColours([...palette.scheme]); setSplit(0); track("palette_applied",{palette:palette.name});
      }}>
        <span aria-hidden="true">{palette.scheme.map((id,i)=><i key={i} style={{background:shades[id][1]}} />)}</span>
        Apply {palette.name} combination
      </button>
      <p className="text-small text-muted">{palette.scheme.map((id,i)=>surfaces[i]+" · "+shades[id][0]).join(" / ")}</p>
      <p className="mt-2 text-small text-muted">Illustrative colour only. The preview does not measure your room.</p>
      </div>
    </div>
  );
}
