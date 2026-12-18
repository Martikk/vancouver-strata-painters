"use client";

import { useEffect, useRef } from "react";

const outlines = [
  "M252 183L1536 176V758H1511V274H1281V758H1198V704Q1198 680 1073 664Q1070 654 1042 654H820Q800 652 627 655L621 625L573 641L530 631V617L475 634L414 623L429 665Q390 666 336 697H252V674C378 709 377 553 252 576Z",
  "M0 0H1536V176L252 183Z M506 105a13 4 0 1 0 26 0a13 4 0 1 0 -26 0 M1242 105a13 4 0 1 0 26 0a13 4 0 1 0 -26 0",
  "M1302 297H1485V779H1302Z M1308 571H1321V577H1350V581H1321V586H1308Z",
  "M1198 758H1281V274H1511V758H1536V783H1485V297H1302V783H1198Z",
];

export default function CoastRoom({ paints, evening, split, sheen }: {
  paints: (string | null)[]; evening: boolean; split: number; sheen: number;
}) {
  const source = useRef<HTMLImageElement>(null);
  const output = useRef<HTMLCanvasElement>(null);
  const palette = paints.join(",");
  useEffect(()=>{
    const image=source.current;
    const context=output.current?.getContext("2d");
    if (!image || !context) return;
    function draw(){
      if(!image || !context || !image.naturalWidth) return;
      context.drawImage(image,0,0);
      palette.split(",").forEach((colour,i)=>{
        if(!colour)return;
        context.save();
        context.clip(new Path2D(outlines[i]),"evenodd");
        // Preserve the directional shading and add a grazing reflection.
        context.globalCompositeOperation="color";
        context.globalAlpha=evening?.65:.9;
        context.fillStyle=colour;
        context.fillRect(0,0,1536,1024);
        context.globalCompositeOperation="soft-light";
        context.globalAlpha=.88;
        context.fillRect(0,0,1536,1024);
        if(sheen){
          const gloss=context.createLinearGradient(40,0,1450,410);
          gloss.addColorStop(0,"transparent");
          gloss.addColorStop(.38,"#fff6d6");
          gloss.addColorStop(.63,"transparent");
          context.globalCompositeOperation="screen";
          context.globalAlpha=sheen*.13;
          context.fillStyle=gloss;
          context.fillRect(0,0,1536,1024);
        }
        context.restore();
      });
    }
    image.addEventListener("load",draw);
    if(image.complete)draw();
    return ()=>image.removeEventListener("load",draw);
  },[palette,evening,sheen]);
  return <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img ref={source} src={evening?"/img/coast-evening.webp":"/img/coast-day.webp"} alt="West Coast living room with an inlet view" />
    <canvas ref={output} width={1536} height={1024} className="preview-overlay" style={{clipPath:`inset(0 0 0 ${split}%)`}} />
  </>;
}
