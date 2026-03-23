import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "LoL Coach AI — Seu Treinador Pessoal de League of Legends",
  description:
    "Análise pós-jogo com IA que te ensina a jogar melhor. Dashboard, review de partidas, plano de melhoria personalizado e chat com coach inteligente.",
  keywords: [
    "League of Legends",
    "LoL",
    "coach",
    "análise",
    "IA",
    "low elo",
    "melhorar",
    "ranked",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

