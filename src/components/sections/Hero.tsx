"use client";


import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Moon, Play, Sun, X } from "lucide-react";
import {useRoom} from "../ui/RoomState";
import {shades} from "../ui/PaintPreview";
import Button from "@/components/ui/Button";
import { hero } from "@/content/site";
import { track } from "@/lib/analytics";

export default function Hero() {
  const portrait="(max-width: 47.99rem) and (max-aspect-ratio: 2/3)";
  const {ready,colours,setColours,evening,setEvening}=useRoom();
  const [target,setTarget]=useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  return (
    <section id="top" className="coast-hero on-dark" aria-labelledby="hero-heading">
      {(evening && !ready ? ["day","evening"] : ["day"]).map(time => (
        <picture key={time}>
          {time==="day" && <source media={portrait} type="image/avif" srcSet="/img/coast-portrait.avif" />}
          <img className="coast-view" alt="" width="1536" height="1024"
          src={`/img/coast-${time}.webp`} fetchPriority={time==="day" ? "high" : "low"}
          style={{ opacity:time==="day" || evening ? 1 : 0 }} />
        </picture>
      ))}
      <div className="coast-inner">
        <div className="coast-copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-heading">Interior painters<br/> in <em>Metro Vancouver</em></h1>
          <p>From a single suite to a shared lobby, we paint homes, rental properties and commercial interiors.</p>
          <div className="coast-actions">
            <Button href="#quote" size="lg" track="request_quote" trackLocation="hero">Request a quote <ArrowUpRight size={18} /></Button>
            <Button href="#estimate" size="lg" variant="inverse" track="open_estimate" trackLocation="hero">Open Paint Studio</Button>
          </div>
        </div>
        <div className="hero-paint" data-ready={ready}>
          <div className="coast-switch" role="group" aria-label="Choose a surface">
            {["Walls","Ceiling"].map((name,i)=><button key={name} aria-pressed={target===i} onClick={()=>setTarget(i)}>{name}</button>)}
          </div>
          <div className="hero-swatches">
            {[0,1,2,3,4].map(i=><button key={i} aria-label={shades[i][0]} aria-pressed={colours[target]===i}
              onClick={()=>{setColours(colours.map((c,j)=>j===target?i:c));track("colour_selected",{shade:shades[i][0],surface:target?"Ceilings":"Walls"});}}>
              <span style={{background:shades[i][1]}}/>
            </button>)}
          </div>
          <span aria-live="polite">{shades[colours[target]][0]}</span>
        </div>
        <div className="coast-bottom">
          <div className="coast-switch" role="group" aria-label="Room lighting">
            <button type="button" aria-pressed={!evening} onClick={()=>setEvening(false)}><Sun size={16}/>Day</button>
            <button type="button" aria-pressed={evening} onClick={()=>setEvening(true)}><Moon size={16}/>Evening</button>
          </div>
          <button className="coast-play" onClick={()=>{
            dialog.current?.showModal();
            if (film.current) {
              film.current.currentTime = 0;
              void film.current.play().catch(()=>{});
            }
            track("film_open");
          }}><Play size={15} fill="currentColor"/> Watch the film <span>00:24</span></button>
          <a className="coast-down" href="#process">How it works <ArrowDown size={16}/></a>
        </div>
      </div>
      <dialog ref={dialog} className="coast-dialog" onClose={()=>film.current?.pause()} aria-label="Interior painting demonstration">
        <button aria-label="Close film" onClick={()=>dialog.current?.close()}><X/></button>
        <video ref={film} src="/video/coast-room.mp4" muted playsInline controls preload="none" aria-label="3D demonstration of painting the ceiling and walls" />
      </dialog>
    </section>
  );
}
