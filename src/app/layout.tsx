import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "@/components/layout/Providers";

// Fonts ship inside the project (src/fonts) and are served from this site, so the page never waits on Google.
const serif = localFont({
  variable: "--font-playfair",
  display: "swap",
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", style: "normal", weight: "400 900" },
    { path: "../fonts/playfair-display-latin-wght-italic.woff2", style: "italic", weight: "400 900" },
  ],
});

const sans = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../fonts/poppins-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/poppins-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
});

const display = localFont({
  variable: "--font-bebas",
  display: "swap",
  src: [{ path: "../fonts/bebas-neue-latin-400-normal.woff2", style: "normal", weight: "400" }],
});

const mono = localFont({
  variable: "--font-jetbrains",
  display: "swap",
  src: [{ path: "../fonts/jetbrains-mono-latin-400-normal.woff2", style: "normal", weight: "400" }],
});

const siteUrl = "https://digitalworldbyt.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Digital World | Digital Marketing & Creative Agency",
  description:
    "Digital World blends creativity, strategy and technology to deliver branding, web, SEO and advertising for brands worldwide.",
  icons: { icon: "/logo.png" },
  openGraph: {
    title: "Digital World | Digital Marketing & Creative Agency",
    description:
      "Digital World blends creativity, strategy and technology to deliver branding, web, SEO and advertising for brands worldwide.",
    url: siteUrl,
    siteName: "Digital World",
    images: [{ url: "/logo.png" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${display.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white font-sans text-zinc-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
