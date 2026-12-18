// Generates public/og.png (1200x630) for link previews. Run: npm run og
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0c322e"/>
  <rect x="72" y="72" width="64" height="64" rx="12" fill="#faf8f4"/>
  <path transform="translate(72 72)" fill="#134b45" d="M13 12h9v16c8-4 12 5 20 0V12h9v39h-9V36c-8 5-12-4-20 0v15h-9z"/>
  <text x="156" y="116" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#faf8f4">Harbourline Painting</text>
  <text x="72" y="300" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#ffffff">Interior painting</text>
  <text x="72" y="392" font-family="Georgia, serif" font-size="76" font-weight="700" fill="#ffffff">across Metro Vancouver</text>
  <text x="72" y="470" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#b9d6d1">Homes · Commercial spaces · Rental suites · Strata common areas</text>
  <rect x="72" y="520" width="300" height="6" rx="3" fill="#b8440c"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.log("public/og.png written");
