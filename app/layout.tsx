import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import BackgroundFX from "@/components/BackgroundFX";
import ScrollProgress from "@/components/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteUrl = "https://alejandro-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alejandro Díaz Oliva | Desarrollador Web",
    template: "%s | Alejandro Díaz Oliva",
  },
  description:
    "Portfolio de Alejandro Díaz Oliva, desarrollador web junior especializado en React, Next.js, TypeScript, PHP y Java. Disponible para trabajar.",
  keywords: [
    "Alejandro Díaz Oliva",
    "Desarrollador Web",
    "Desarrollador Frontend",
    "React",
    "Next.js",
    "TypeScript",
    "PHP",
    "Java",
    "Portfolio desarrollador",
  ],
  authors: [{ name: "Alejandro Díaz Oliva" }],
  creator: "Alejandro Díaz Oliva",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    title: "Alejandro Díaz Oliva | Desarrollador Web",
    description:
      "Desarrollador web junior especializado en React, Next.js, TypeScript y PHP. Disponible para trabajar.",
    siteName: "Alejandro Díaz Oliva",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alejandro Díaz Oliva | Desarrollador Web",
    description:
      "Desarrollador web junior especializado en React, Next.js, TypeScript y PHP.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#04060b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#04060b]">
        <ScrollProgress />
        <BackgroundFX />
        {children}
      </body>
    </html>
  );
}
