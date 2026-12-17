import type { Metadata, Viewport } from "next";
import "./globals.css";

const DESCRICAO = "Aprenda. Digite. Compile. Um jogo que ensina programação no computador de um dev em 2010.";

// Título e descrição da aba e do link compartilhado (WhatsApp, Discord...)
export const metadata: Metadata = {
  title: { default: "Ctrl+2010", template: "%s | Ctrl+2010" },
  description: DESCRICAO,
  applicationName: "Ctrl+2010",
  keywords: ["aprender programação", "HTML", "jogo educativo", "2010", "nostalgia"],
  openGraph: { title: "Ctrl+2010", description: DESCRICAO, type: "website", locale: "pt_BR", siteName: "Ctrl+2010" },
};

// Cor da barra do navegador no celular: o azul do papel de parede
export const viewport: Viewport = { themeColor: "#1a5fae", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
