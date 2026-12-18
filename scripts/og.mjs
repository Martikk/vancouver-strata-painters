// Generates public/og.png (1200x630) for link previews. Run: npm run og
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0c322e"/>
  <rect x="72" y="72" width="64" height="64" rx="12" fill="#faf8f4"/>
  <path transform="translate(72 72)" fill="#134b45" d="M15 12H35C56 12 56 41 35 41H25V53H15V23H25V32H35C43 32 43 21 35 21H15Z"/>
  <text x="156" y="116" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#faf8f4">Paint604</text>
  <text x="72" y="300" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#ffffff">Interior painting</text>
  <text x="72" y="392" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#ffffff">across Metro Vancouver</text>
  <text x="72" y="470" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#b9d6d1">Homes · Commercial spaces · Rental suites · Strata common areas</text>
  <text x="1128" y="544" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#faf8f4">paint604.ca</text>
  <rect x="72" y="520" width="300" height="6" rx="3" fill="#b8440c"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.log("public/og.png written");
