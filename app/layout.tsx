import type { Metadata } from "next";
import { Archivo, Caveat, Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const DESCRIPTION = "Portfolio of Shally Ujjwal: product case studies, PRDs and teardowns across product, data and AI.";

export const metadata: Metadata = {
  // Link previews need full image addresses.
  ...(SITE_URL && { metadataBase: new URL(SITE_URL) }),
  title: { default: "Shally Ujjwal — Aspiring Product Manager", template: "%s · Shally Ujjwal" },
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "SHALLY OS 1.0", title: "Shally Ujjwal — Aspiring Product Manager", description: DESCRIPTION },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${archivo.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex h-full min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}
