"use client";

import {useEffect,useState,useRef,lazy,Suspense} from "react";
import PaintPreview from "../ui/PaintPreview";
import Container from "../ui/Container";
import {useRoom} from "../ui/RoomState";

const Calculator=lazy(()=>import("./Calculator"));

export default function Estimator(){
  const {colours,setColours}=useRoom();
  const root=useRef<HTMLElement>(null);
  const [near,setNear]=useState(false);
  const [active,setActive]=useState([true,false,false,false]);
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        setNear(true);
        observer.disconnect();
      }
    },{rootMargin:"1400px 0px"});
    observer.observe(root.current!);
    return ()=>observer.disconnect();
  },[]);
  return (
    <section ref={root} id="estimate" aria-labelledby="estimate-heading" className="py-section">
      <Container>
      <header className="studio-title">
        <p className="eyebrow section-eyebrow">Paint Studio</p>
        <h2 id="estimate-heading" className="text-h2">Your room, in a new light.</h2>
        <p>Try a palette in daylight and at dusk. Select surfaces and enter your floor area for a Metro Vancouver painting estimate.</p>
      </header>
      <noscript>Enable JavaScript for the interactive calculator or use the rates below.</noscript>
      <div className="estimate-layout">
        <PaintPreview near={near} active={active} colours={colours} setColours={setColours} />
        {near && <Suspense fallback={null}><Calculator onChange={setActive}/></Suspense>}
      </div>
      <details className="mt-5 text-small text-muted">
        <summary className="cursor-pointer py-3 font-semibold text-ink">How we calculate the range</summary>
        <p className="max-w-prose">We use the published <a className="underline" href="https://ebpainting.ca/painting-pricing-vancouver/">Even Better Painting pricing guide</a>. Per square foot of floor area, walls cost $2–$3 and doors add $0.25–$1. Flat ceilings use the same area at $1–$2 per square foot. Trim uses $1–$2 per linear foot. We round the total outward to whole dollars.</p>
        <p className="mt-2 max-w-prose">The estimate assumes standard access. Wall repairs, high ceilings, furniture moving, unusual door counts and work outside business hours can change the price. Ask for a site-specific quote for complex spaces.</p>
      </details>
      </Container>
    </section>
  );
}
