import { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: "Murilo Santos — Creative Developer", template: "%s — Murilo Santos" },
  description: "Portfólio de Murilo Santos, desenvolvedor criativo especializado em experiências digitais, interfaces e jogos.",
  metadataBase: new URL("https://portifoliomurilo.vercel.app"),
  openGraph: {
    title: "Murilo Santos — Creative Developer",
    description: "Produtos web, jogos e mundos interativos — com o Universo de Histórias, plataforma de leitura em produção, como projeto principal.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/og-portfolio.jpg", width: 1200, height: 630, alt: "Paisagem jianghu do portfólio de Murilo Santos" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-portfolio.jpg"] },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${anton.variable} ${inter.variable} antialiased bg-black text-white min-h-screen overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
