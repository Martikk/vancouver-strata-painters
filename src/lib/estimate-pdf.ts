import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { site } from "@/content/site";

type Row = { label: string; cost: string; colour: string; hex: string };
export async function downloadEstimate(area: string, total: string, rows: Row[]) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612,792]);
  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const serif = await doc.embedFont(StandardFonts.TimesRoman);
  const green = rgb(.047,.196,.18);
  const stone = rgb(.953,.937,.906);
  const text = (value:string,x:number,y:number,size=11,font=sans,color=green) =>
    page.drawText(value,{x,y,size,font,color});
  doc.setTitle(site.name + " | Interior painting budget");
  page.drawRectangle({x:0,y:603,width:612,height:189,color:green});
  page.drawSvgPath("M15 12H35C56 12 56 41 35 41H25V53H15V23H25V32H35C43 32 43 21 35 21H15Z",{x:39,y:770,scale:.6,color:stone});
  text(site.name,88,746,18,serif,stone);
  text(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Vancouver",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()),495,746,11,sans,stone);
  text("Interior painting budget",46,682,36,serif,stone);
  text("Metro Vancouver   /   " + area + " floor area   /   CAD before tax",48,638,12,sans,stone);
  text("SURFACE",48,559,10,bold);
  text("COLOUR PREVIEW",188,559,10,bold);
  text("BUDGET RANGE",435,559,10,bold);
  rows.forEach(({label,cost,colour,hex},i)=>{
    const y=512-i*53;
    page.drawLine({start:{x:48,y:y+29},end:{x:564,y:y+29},color:stone});
    text(label,48,y,12,bold);
    const channels=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)/255);
    page.drawCircle({x:200,y:y+4,size:10,color:rgb(channels[0],channels[1],channels[2]),borderColor:stone,borderWidth:1});
    text(colour,219,y,11);
    text(hex.toUpperCase(),320,y,9);
    text(cost,435,y,11,bold);
  });
  page.drawRectangle({x:46,y:250,width:520,height:74,color:stone});
  text("PLANNING RANGE",64,282,11,bold);
  text(total,544-serif.widthOfTextAtSize(total,26),278,26,serif);
  text("Before you book",48,206,21,serif);
  [
    "This preliminary estimate is not a binding quote. It assumes standard access, labour and",
    "two coats of paint. Repairs, minimum charges and scheduling can affect the final price.",
    "Rates follow the public Even Better Painting guide. Colours are digital approximations.",
    "Check physical samples in your room. Line items and totals are rounded separately.",
  ].forEach((line,i)=>text(line,48,180-i*16,10));
  text("Request a site-specific quote",48,76,12,bold);
  text(site.url + "/#quote",48,56,11);
  const bytes=await doc.save();
  const url=URL.createObjectURL(new Blob([new Uint8Array(bytes)],{type:"application/pdf"}));
  const link=document.createElement("a");
  link.href=url;
  link.download="Paint604-painting-budget.pdf";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
