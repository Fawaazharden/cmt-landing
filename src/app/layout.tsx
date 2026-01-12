import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Comment Assistant — Free AI Reply Tool for X",
  description: "Write human-like replies on X/Twitter. Context-aware, authentic, and completely free. Powered by Nodott.",
  keywords: ["Twitter", "X", "AI replies", "social media", "Nodott"],
  authors: [{ name: "Nodott" }],
  openGraph: {
    title: "Comment Assistant — Free AI Reply Tool for X",
    description: "Write human-like replies on X/Twitter. Context-aware, authentic, and completely free.",
    type: "website",
    url: "https://commentassistant.nodott.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dmSerif.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
