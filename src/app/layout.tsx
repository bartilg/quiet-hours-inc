import type { Metadata } from "next";
import { Anton, Geist, Geist_Mono, Special_Elite } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const elite = Special_Elite({ variable: "--font-elite", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Quiet Hours Inc. — Loud neighbor? $500. Problem solved.",
  description:
    "A parody marketing site for a fictional $500 neighbor-silencing service. Satire. Not a real service. Please talk to your neighbors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${elite.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
