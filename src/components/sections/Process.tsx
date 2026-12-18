"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {useRoom} from "../ui/RoomState";
import {shades} from "../ui/PaintPreview";
import type {coastalScene} from "@/lib/coastalScene";
import { processSteps } from "@/content/site";
import { track } from "@/lib/analytics";

const beats = [
  ["Ceiling first", "When the ceiling is in scope, we paint it before the walls."],
  ["A new wall colour", "Overlapping roller passes carry the colour across the wall."],
  ["Check the finish", "We check the edges around doors and trim and touch up the finish."],
  ["Back in place", "Once the paint is dry, see how the new colour works with the furniture."],
  ["Evening light", "Compare the wall in daylight and lamplight before choosing your shade."],
];
const starts = [0, .23, .65, .72, .84, 1];
const times = [0, 6, 16.34, 17.2, 19.65, 23.95];
const clamp = (n: number) => Math.min(1,Math.max(0,n));

export default function Process() {
  const room=useRoom();
  const {setReady}=room;
  const getRoom=useEffectEvent(()=>room);
  const redraw=useRef<()=>void>(()=>{});
  useEffect(()=>{redraw.current();},[room]);
  const section = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [motion,setMotion] = useState(false);
  const [failed,setFailed] = useState(false);
  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setMotion(!media.matches);
    sync();
    media.addEventListener("change",sync);
    return ()=>media.removeEventListener("change",sync);
  },[]);
  useEffect(()=>{
    const root=section.current, video=film.current;
    if (!motion || failed || !root || !video) return;
    const controller=new AbortController();
    const hero=document.querySelector<HTMLElement>(".coast-hero")!;
    const studio=document.getElementById("estimate")!;
    const slot=studio.querySelector<HTMLElement>(".preview-frame")!;
    const plane=slot.querySelector<HTMLElement>(".comparison-plane")!;
    const canvas=slot.querySelector<HTMLCanvasElement>(".room-flight")!;
    const stage=root.querySelector<HTMLElement>(".story-media")!;
    const detail=root.querySelector<HTMLElement>(".story-detail")!;
    const pin=root.querySelector<HTMLElement>(".story-pin")!;
    let render:Awaited<ReturnType<typeof coastalScene>>|undefined;
    const touch=matchMedia("(pointer: coarse)");
    let entryProgress=NaN;
    let lighting=-1;
    const paints=new Float32Array(16);
    let first=true,needsFinalPaint=false;
    let active=false,previous=0,current=NaN,velocity=0;
    let previousSettings:typeof room|undefined;
    let lastDraw=NaN,previousCrop=-1,lastCompare=-1;
    function fallback(){
      if(controller.signal.aborted) return;
      canvas.hidden=true;
      render=undefined;
      hero.style.removeProperty("--scrim");
      detail.style.removeProperty("opacity");
      plane.style.removeProperty("transform");
      plane.classList.remove("attached");
      slot.style.removeProperty("--dock");
      setReady(false);
      video!.preload="auto";
      schedule();
    }
    canvas.addEventListener("webglcontextlost",fallback);
    async function init(){
      try{
        // Keep the drawing buffer proportional to the mobile display.
        const pixels=Math.min(1440,Math.max(792,innerWidth*Math.min(devicePixelRatio,2)));
        canvas.width=3*Math.ceil(pixels/3);
        canvas.height=canvas.width*2/3;
        const {coastalScene}=await import("@/lib/coastalScene");
        render=await coastalScene(canvas,controller.signal);
        controller.signal.throwIfAborted();
        setReady(true);
        schedule();
      }catch{fallback();}
    }
    const steps=Array.from(root.querySelectorAll<HTMLElement>("[data-beat]"));
    const bar=root.querySelector<HTMLElement>(".story-progress span")!;
    let raf=0, last=-1, requested=-1, complete=false;
    function draw(now:number) {
      raf=0;
      if (!root || !video) return;
      const box=root.getBoundingClientRect();
      if(box.bottom<0 && slot.getBoundingClientRect().bottom<0){
        canvas.hidden=true;
        return;
      }
      const height=pin.offsetHeight;
      const p=clamp(-box.top / Math.max(1,box.height-height));
      const beat=beats.reduce((a,_,i)=>p>=starts[i]?i:a,0);
      const local=(p-starts[beat])/(starts[beat+1]-starts[beat]);
      const second=times[beat]+local*(times[beat+1]-times[beat]);
      if(render){
        const options=getRoom();
        const start=hero.getBoundingClientRect();
        const media=stage.getBoundingClientRect();
        const end=slot.getBoundingClientRect();
        const text=detail.getBoundingClientRect();
        const padding=getComputedStyle(detail);
        const textX=text.left+parseFloat(padding.paddingLeft);
        const textY=text.top+parseFloat(padding.paddingTop);
        const ease=(n:number)=>{const x=clamp(n);return x*x*(3-2*x);};
        // Filter small bursts from touch scrolling without delaying native scroll.
        // Converge at the pinned boundary so the room never trails into the copy.
        const delta=Math.min(48,Math.max(0,now-previous));
        previous=now;
        const heroOffset=hero.offsetTop;
        const progress=clamp(window.scrollY / Math.max(1,heroOffset+start.height));
        if(touch.matches && Number.isFinite(entryProgress) && Math.abs(progress-entryProgress)<.18){
          entryProgress+=(progress-entryProgress)*(1-Math.exp(-delta/32));
          if(Math.abs(progress-entryProgress)<.0002) entryProgress=progress;
        }else entryProgress=progress;
        const entry=ease(entryProgress);
        const landing=Math.max(90,height*.26);
        const studioMix=ease((height-box.bottom)/Math.max(1,height-landing));
        const w=Math.min(media.width,media.height*1.5);
        const x=media.left+(media.width-w)/2;
        const y=media.top-pin.getBoundingClientRect().top+(media.height-w/1.5)/2;
        const mix=(a:number,b:number,c:number)=>(a+(b-a)*entry)*(1-studioMix)+c*studioMix;
        const heroWidth=Math.max(start.width,start.height*1.5);
        const width=mix(heroWidth,w,end.width);
        const left=mix((start.width-heroWidth)/2,x,end.left);
        // Match the studio anchor at the end of the transition, without
        // following the placeholder up from the bottom of the viewport.
        const dock=landing+end.top-box.bottom;
        const docked=studioMix===1;
        const heroTop=heroOffset+(start.height-heroWidth/1.5)/2;
        // Match the velocity of the scrolling slot over the final few pixels.
        const remaining=box.bottom-landing;
        const settle=Math.min(64,height*.08);
        const top=mix(heroTop,y,docked?end.top:dock+remaining*ease(1-remaining/settle));
        // Move the entire comparison plane together, including the focus ring.
        const attached=studioMix>0 && !options.photoOpen;
        if(plane.classList.contains("attached")!==attached)
          plane.classList.toggle("attached",attached);
        const contained=attached || docked;
        if(canvas.classList.contains("is-docked")!==contained)
          canvas.classList.toggle("is-docked",contained);
        plane.style.transform=attached && !docked
          ? 'translate3d('+(left-end.left)+'px,'+(top-end.top)+'px,0) scale('+width/end.width+')'
          : 'none';
        hero.style.setProperty("--scrim",String(1-ease(entry*1.3)));
        // Reveal copy only after the room has cleared the text column
        // (wide layouts) or the first line below the image (portrait).
        const gap=Math.max(textX-left-width,textY-top-width/1.5);
        const limit=Math.max(1,Math.min(46,Math.max(textX-x-w,textY-y-w/1.5)));
        detail.style.opacity=String(ease(gap/limit)*ease((entry-.76)/.24)*(1-ease(studioMix*3)));
        const compare=options.photoOpen?0:ease((studioMix-.65)/.3);
        slot.style.setProperty("--dock",String(compare));
        const cropX=(heroWidth-start.width)/2*(1-entry);
        const cropY=(heroWidth/1.5-start.height)/2*(1-entry);
        canvas.style.transform=contained?'none':'translate3d('+left+'px,'+top+'px,0) scale('+width/1440+')';
        canvas.style.clipPath=contained?'none':'inset('+Math.max(0,cropY/width*150)+'% '+Math.max(0,cropX/width*100)+'% round '+(studioMix*16*1440/width)+'px)';
        // A personal photo may have a different aspect ratio. Fade out
        // before the canvas reaches its top edge, in either direction.
        const photoGap=end.top-(top+width/1.5);
        canvas.style.opacity=String(options.photoOpen?ease(photoGap/96):1);
        // Closed-form critically damped tracking keeps velocity continuous
        // across wheel ticks and changes of direction at different frame rates.
        // One continuous timeline avoids resetting camera velocity at the seams.
        const target=second-6*(1-entry)+6*studioMix;
        const moving=Number.isFinite(current) && (Math.abs(current-target)>.002 || Math.abs(velocity)>.0001);
        if(moving){
          const offset=current-target;
          const speed=velocity+offset/52;
          const decay=Math.exp(-delta/52);
          current=Math.max(-6,Math.min(29.95,target+(offset+speed*delta)*decay));
          velocity=(velocity-speed*delta/52)*decay;
        }else{
          current=target;
          velocity=0;
        }
        let changing=false;
        const approach=(value:number,target:number)=>{
          if(first || Math.abs(value-target)<.002)return target;
          changing=true;
          return value+(target-value)*(1-Math.exp(-delta/110));
        };
        lighting=approach(lighting,Number(options.evening));
        options.colours.forEach((shade,i)=>{
          const hex=parseInt(shades[shade][1].slice(1),16);
          for(let j=0;j<3;j++){
            const at=i*4+j;
            paints[at]=approach(paints[at],((hex>>(16-8*j))&255)/255);
          }
          paints[i*4+3]=Number(i<2 || options.details[i-2]);
        });
        first=false;
        // The compositor handles scrolling once the canvas has docked.
        // Only shade the visible strip of the oversized Hero on portrait displays.
        const inset=Math.max(0,Math.floor(canvas.width*cropX/width)-3);
        if(current!==lastDraw || previousSettings!==options || changing || needsFinalPaint ||
           inset!==previousCrop || compare!==lastCompare){
          previousCrop=inset;
          lastCompare=compare;
          render(Math.max(0,Math.min(23.95,current)),{
            entry:clamp(1+current/6),studio:clamp((current-23.95)/6),
            paints,inset,compare,evening:lighting,split:options.split,sheen:options.sheen,angle:options.angle
          });
          previousSettings=options;
          lastDraw=current;
        }
        needsFinalPaint=changing;
        if(canvas.hidden)canvas.hidden=false;
        if(moving||changing||entryProgress!==progress)schedule();
      }else if (video.readyState>=1 && !video.seeking && Math.abs(second-requested)>.025) {
        video.currentTime=second;
        requested=second;
      }
      if(p===last)return;
      last=p;
      bar.style.transform=`scaleX(${p})`;
      steps.forEach((node,i)=>{
        const delta=clamp((p-starts[i]+.015)/.03);
        const end=clamp((p-starts[i+1]+.015)/.03);
        const opacity=(i===0?1:delta)*(i===4?1:1-end);
        node.style.opacity=String(opacity);
        node.style.transform=`translateY(${(i===0?0:1-delta)*16-(i===4?0:end)*16}px)`;
        node.setAttribute("aria-hidden",String(i!==beat));
      });
      if(p>.95 && !complete){complete=true;track("process_complete");}
    }
    function schedule(){if(active && !raf)raf=requestAnimationFrame(draw);}
    redraw.current=schedule;
    const resizing=new ResizeObserver(schedule);
    [hero,stage,slot,studio].forEach(el=>resizing.observe(el));
    active=true;
    // Leave a static first frame for visitors who never enter the scene.
    let started=false;
    function start(){
      if(started) return;
      started=true;
      void init();
    }
    for(const event of ["pointermove","pointerdown","touchstart","keydown","wheel","scroll"]){
      window.addEventListener(event,start,{once:true,passive:true,signal:controller.signal});
    }
    if(window.scrollY>0 || location.hash) start();
    window.addEventListener("scroll",schedule,{passive:true});
    schedule();
    video.addEventListener("loadedmetadata",schedule);
    video.addEventListener("seeked",schedule);
    window.addEventListener("resize",schedule);
    return ()=>{
      controller.abort();
      canvas.hidden=true;
      canvas.removeEventListener("webglcontextlost",fallback);
      resizing.disconnect();
      hero.style.removeProperty("--scrim");
      detail.style.removeProperty("opacity");
      plane.style.removeProperty("transform");
      plane.classList.remove("attached");
      slot.style.removeProperty("--dock");
      setReady(false);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      video.removeEventListener("loadedmetadata",schedule);
      video.removeEventListener("seeked",schedule);
    };
  },[motion,failed,setReady]);

  return <section id="process" data-failed={failed || undefined} ref={section} className="coast-story on-dark" aria-labelledby="process-heading">
    <div className="story-pin">
      <div className="story-media" aria-hidden="true">
        {motion && !failed ? <video ref={film} onError={()=>setFailed(true)} muted playsInline preload="none" src="/video/coast-room.mp4" poster="/img/coast-start.webp" /> : <div className="story-day" />}

      </div>
      <div className="story-detail">
        <p className="eyebrow section-eyebrow">How it works</p>
        <h2 id="process-heading" className="text-h2">From first coat <br/>to <em>evening light.</em></h2>
        {motion && !failed ? <>
          <div className="story-progress"><span/></div>
          <div className="story-scenes">
            {beats.map(([title,copy],i)=><div data-beat="" key={title}>
              <h3><span>0{i+1}</span> {title}</h3><p>{copy}</p>
            </div>)}
          </div>
          <a href="#estimate">Skip to Paint Studio <ArrowDown size={16}/></a>
        </> : <ol className="story-fallback">{processSteps.map(step=><li key={step.title}><strong>{step.title}</strong> {step.description}</li>)}</ol>}
        <a href="#quote">Request a quote <ArrowUpRight size={16}/></a>
      </div>
    </div>
  </section>;
}
