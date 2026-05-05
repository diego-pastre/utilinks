import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utilinks – Serviços Governamentais de Açailândia",
  description:
    "Acesso rápido e seguro a serviços municipais, estaduais e federais para os cidadãos de Açailândia.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
