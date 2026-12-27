import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/data/siteConfig";
import { PortfolioShell } from "@/components/PortfolioShell";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
});
const display = localFont({
  src: "../../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--display",
});
const serif = localFont({
  src: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  weight: "400",
  variable: "--serif",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — Independent Web Designer & Developer`,
  description: `Web design, development, UI/UX, e-commerce and ongoing care by ${siteConfig.name}. Explore selected projects, platforms and timelines.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${serif.variable}`}>
      <body id="top" tabIndex={-1}>
        <PortfolioShell>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </PortfolioShell>
      </body>
    </html>
  );
}
