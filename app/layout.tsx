import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Almarketo – Smart Digital Solutions", template: "%s | Almarketo" },
  description: "High-end marketing services, automated generation packs, and plug-and-play digital solutions to scale your brand.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <div className="announce"><Link href="/products">{site.tagline}</Link></div>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
