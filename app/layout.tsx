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

export const metadata = {
  title: "Alejandro Díaz Oliva | Desarrollador Web",
  description:
    "Portfolio de Alejandro Díaz Oliva. Desarrollador Web especializado en React, Next.js, TypeScript, PHP y Java.",
  keywords: [
    "Alejandro Díaz Oliva",
    "Desarrollador Web",
    "React",
    "Next.js",
    "TypeScript",
    "PHP",
    "Java",
    "Portfolio",
  ],
  authors: [{ name: "Alejandro Díaz Oliva" }],
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
