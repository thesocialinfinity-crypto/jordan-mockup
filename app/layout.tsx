import "./globals.css";
import type { Metadata } from "next";
import { Fugaz_One, Inter, Barlow_Condensed } from "next/font/google";

const fugazOne = Fugaz_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
});

export const metadata: Metadata = {
  title: "Baddguy Entertainment Mockup",
  description: "Website mockup for Baddguy Entertainment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fugazOne.variable} ${inter.variable} ${barlowCondensed.variable}`}
      >
        {children}
      </body>
    </html>
  );
}