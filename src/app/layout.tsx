import type { Metadata } from "next";
import { Press_Start_2P, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel-title",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Nardos Regassa — Full Stack & AI Engineer",
  description:
    "Portfolio of Nardos Regassa Tesfaye — Computer Science at Addis Ababa University, Full Stack & AI Intern at Pixel Addis Solutions, AI & Solution Engineering Intern at PRIDE AI.",
  openGraph: {
    title: "Nardos Regassa — Full Stack & AI Engineer",
    description:
      "Full Stack & AI Engineer building scalable web applications, bilingual platforms, and AI-driven business solutions.",
    url: "https://zeamdos.github.io/",
    siteName: "Nardos Regassa",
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
      className={`${pressStart2P.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#FFF3DD] selection:text-[#020E28]">
        {children}
      </body>
    </html>
  );
}
