import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/* Self-hosted (SIL Open Font License) so the type never depends on reaching Google Fonts. */
const bricolage = localFont({
  variable: "--font-bricolage",
  src: [{ path: "./fonts/bricolage-grotesque-wdth.woff2", weight: "200 800", style: "normal" }],
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  display: "swap",
});

const plex = localFont({
  variable: "--font-plex",
  src: [
    { path: "./fonts/ibm-plex-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rounds: practice for HOSA Health Science events",
  description: "Practise the Round One test and the Round Two skills, step by step against the rating sheet.",
};

export const viewport: Viewport = { themeColor: "#f6f8f7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${plex.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
