import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Samarth Saini — Full‑Stack Developer & CS Student",
  description:
    "Portfolio of Samarth Saini — a full-stack developer and computer science student building modern web applications, computer vision systems, and intelligent software.",
  keywords: [
    "Samarth Saini",
    "Full-Stack Developer",
    "Portfolio",
    "Next.js",
    "React",
    "Computer Science",
  ],
  authors: [{ name: "Samarth Saini" }],
  openGraph: {
    title: "Samarth Saini — Full‑Stack Developer",
    description:
      "Explore projects, skills, and experience of Samarth Saini.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
