import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import { TranslationProvider } from "@/context/TranslationContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Initial D — Equipos y Leyendas",
  description: "Enciclopedia de equipos, zonas y pilotos de Initial D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <TranslationProvider>
          <TopNav />
          <div className="md:flex md:flex-row md:items-stretch min-h-screen">
            <Sidebar />
            <main className="flex-1 p-6 md:p-8">
              {children}
            </main>
          </div>
        </TranslationProvider>
      </body>
    </html>
  );
}
