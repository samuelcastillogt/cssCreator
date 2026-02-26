import type { Metadata } from "next";
import { Chakra_Petch, Geist, Geist_Mono } from "next/font/google";
import AppNav from "./components/AppNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const retroFont = Chakra_Petch({
  variable: "--font-retro",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "CSS Creator",
    template: "%s | CSS Creator",
  },
  description:
    "Suite de herramientas CSS para desarrolladores que necesitan gradientes y sombras precisas listos para producción.",
  keywords: [
    "css creator",
    "generador css",
    "gradients",
    "box shadow",
    "neumorphism",
    "herramientas frontend",
  ],
  openGraph: {
    title: "CSS Creator",
    description:
      "Herramientas de gradientes y box-shadow diseñadas para equipos de desarrollo que priorizan consistencia visual.",
    siteName: "CSS Creator",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSS Creator",
    description:
      "Genera gradientes y sombras profesionales en segundos con controles diseñados para developers.",
  },
}; 

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${retroFont.variable} antialiased`}
      >
        <AppNav />
        <div className="page-content">{children}</div>
      </body>
    </html>
  );
}
