import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/lib/content";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display-grotesk",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://ali-javed.vercel.app";
const pageTitle = `${profile.name} — ${profile.title}`;
const shortDesc = "Full-stack engineer building production systems and shipping real AI/LLM features.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: profile.summary,
  keywords: [
    "Ali Javed",
    "Full-Stack Engineer",
    "AI Engineer",
    "LLM",
    "React",
    "Next.js",
    "Node.js",
    "Software Engineer",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: pageTitle,
    description: shortDesc,
    url: siteUrl,
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: shortDesc,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
