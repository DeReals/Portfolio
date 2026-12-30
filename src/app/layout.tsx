import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LINKS } from "@/data/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "David Ogunbanjo — Full-Stack Engineer & Applied ML",
  description: "Portfolio of David Ogunbanjo, a Computer Science student building full-stack products and applied machine learning systems.",
  keywords: ["David Ogunbanjo", "software engineer", "full-stack developer", "machine learning", "React", "Next.js"],
  metadataBase: new URL(LINKS.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "David Ogunbanjo — Full-Stack Engineer & Applied ML",
    description: "Full-stack products, applied ML, and research.",
    url: LINKS.siteUrl,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "David Ogunbanjo — Full-Stack Engineer & Applied ML",
    description: "Full-stack products, applied ML, and research.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
