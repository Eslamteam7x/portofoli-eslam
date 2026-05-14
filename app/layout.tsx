import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Islam Ahmed Abdelmonem — Electrical Engineer", template: "%s | Islam Ahmed" },
  description: "Electrical Engineer specialising in PLC, BMS, SCADA, automation systems, and embedded solutions.",
  keywords: ["electrical engineer", "PLC", "automation", "BMS", "SCADA", "Egypt"],
  authors: [{ name: "Islam Ahmed Abdelmonem" }],
  creator: "Islam Ahmed Abdelmonem",
  openGraph: {
    type: "website", locale: "en_US",
    title: "Islam Ahmed Abdelmonem — Electrical Engineer",
    description: "Portfolio of an Electrical Engineer specialising in automation, BMS, and embedded systems.",
    siteName: "Islam Ahmed Portfolio",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
