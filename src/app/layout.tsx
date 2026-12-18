import type { Metadata } from "next";
import {
  Caveat,
  Geist,
  Geist_Mono,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairSerif = Playfair_Display({
  variable: "--font-playfair-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const caveatScript = Caveat({
  variable: "--font-caveat-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Oficina Postal del Polo Norte",
  description:
    "Escribe tu carta en papel del Polo Norte, séllala con lacre y recibe una postal mágica de Santa Claus.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairSerif.variable} ${caveatScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b1324] text-[#f4f7fb]">
        {children}
      </body>
    </html>
  );
}
