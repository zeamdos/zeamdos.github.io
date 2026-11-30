import type { Metadata } from "next";
import { Geist, Press_Start_2P, Silkscreen } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel-title",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-pixel-ui",
});

export const metadata: Metadata = {
  title: "Nardos Regassa — Full Stack Engineer",
  description:
    "Full Stack Engineer portfolio of Nardos Regassa Tesfaye — Addis Ababa University Computer Science, building scalable web applications and end-to-end products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${pressStart2P.variable} ${silkscreen.variable}`}
    >
      <body className="antialiased selection:bg-[#FFF3DD] selection:text-[#020E28]">
        {children}
      </body>
    </html>
  );
}
