import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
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

const siteUrl = "https://alijaved.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ali Javed — Full-Stack Software Engineer · AI/LLM",
  description:
    "Full-stack software engineer with 3+ years building and scaling live software used by tens of thousands of users — and shipping real AI/LLM features. Across Node.js, Java/Spring Boot, React, Next.js, and React Native.",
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
  authors: [{ name: "Ali Javed" }],
  openGraph: {
    title: "Ali Javed — Full-Stack Software Engineer · AI/LLM",
    description:
      "Full-stack engineer building production systems and shipping real AI/LLM features.",
    url: siteUrl,
    siteName: "Ali Javed",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Javed — Full-Stack Software Engineer · AI/LLM",
    description:
      "Full-stack engineer building production systems and shipping real AI/LLM features.",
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
