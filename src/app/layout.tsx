import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SiteEffects from "@/components/SiteEffects";
import { site } from "@/content/site";
import "./globals.css";

// One display face and one text face, both variable fonts (one file each).
// The files are in src/fonts (SIL Open Font License) so the build does not
// need to reach Google Fonts, which fails on Cloudflare's build machines.
const display = localFont({
  src: "../fonts/source-serif-4-latin-wght-normal.woff2",
  variable: "--font-source-serif",
  weight: "200 900",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const text = localFont({
  src: "../fonts/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Suite & Common-Area Painting in Metro Vancouver | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_CA",
    url: "/",
    title: `Suite & Common-Area Painting in Metro Vancouver | ${site.name}`,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: strata and rental painting in Metro Vancouver` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f3efe7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${display.variable} ${text.variable} antialiased`}>
      <head>
        {/* Marks that scripts run, before first paint, so reveal start
            states never hide content when JavaScript is unavailable. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="btn btn-primary sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-50"
        >
          Skip to main content
        </a>
        <div id="scroll-sentinel" aria-hidden="true" className="pointer-events-none absolute top-0 h-6 w-px" />
        {children}
        <SiteEffects />
      </body>
    </html>
  );
}
