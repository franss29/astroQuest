import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AstroQuest: Misi ke Planet Merah",
  description: "Jadilah Pahlawan Galaksi & Lawan Invasi Alien! Sebuah petualangan retro-futuristik menanti di ufuk kosmos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth">
      <body className="bg-surface text-on-surface font-body min-h-screen pt-24">
        {children}
      </body>
    </html>
  );
}
