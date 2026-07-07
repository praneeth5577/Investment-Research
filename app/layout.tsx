import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Investment Research Agent",
  description: "Research any company in seconds using advanced AI agents. Get instant institutional-grade financial metrics, competitor analysis, SWOT matrices, and clear investment thesis.",
  keywords: ["investing", "investment research", "AI agent", "stocks", "financial analysis", "Bloomberg", "Perplexity"],
  authors: [{ name: "AI Investment Team" }],
  openGraph: {
    title: "AI Investment Research Agent",
    description: "Institutional-grade AI stock research in seconds.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-[#0B1120] text-gray-100 font-sans min-h-screen`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.08),transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.06),transparent_50%)] pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
