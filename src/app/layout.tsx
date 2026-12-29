import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Nav from "@/components/nav";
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
  title: "Ahmad Abbas | Full-stack & AI developer",
  description:
    "Portfolio of Ahmad Abbas Bin Abu Dzarr, a final-year IT student at UUM building full-stack web apps with AI. Open to junior roles from March 2027.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Ahmad Abbas | Full-stack & AI developer",
    description:
      "Final-year IT student at UUM building full-stack web apps with AI. Open to junior roles from March 2027.",
    url: "https://sabba-san.github.io",
    siteName: "Ahmad Abbas",
    locale: "en_US",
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main-content"
          className="fixed -top-full left-4 z-[70] px-4 py-2 rounded-b-lg bg-foreground text-background text-sm font-medium transition-all duration-300 focus-visible:top-0 focus-visible:outline-2 focus-visible:outline-accent"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main-content" className="flex-1">{children}</main>
      </body>
    </html>
  );
}
