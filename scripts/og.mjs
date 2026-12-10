// Generates public/og.png (1200x630) for link previews. Run: npm run og
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0c322e"/>
  <rect x="72" y="72" width="64" height="64" rx="12" fill="#faf8f4"/>
  <rect x="86" y="88" width="30" height="14" rx="3" fill="#134b45"/>
  <text x="156" y="116" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#faf8f4">Harbourline Painting</text>
  <text x="72" y="300" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#ffffff">Strata &amp; rental painting</text>
  <text x="72" y="392" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#ffffff">across Metro Vancouver</text>
  <text x="72" y="470" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#b9d6d1">Building repaints · Common areas · Parkades · Suite turnovers</text>
  <rect x="72" y="520" width="300" height="6" rx="3" fill="#b8440c"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.log("public/og.png written");
