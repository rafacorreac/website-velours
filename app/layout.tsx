import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ColorProvider } from "@/components/providers/color-provider";

export const metadata: Metadata = {
  title: "VELOURS — Restaurante de Alta Gastronomia",
  description:
    "Onde cada prato conta uma história. Alta gastronomia com ingredientes sazonais, técnicas clássicas e uma experiência inesquecível em São Paulo.",
  keywords: ["restaurante", "alta gastronomia", "fine dining", "São Paulo", "menu degustação", "chef"],
  openGraph: {
    title: "VELOURS",
    description: "Onde cada prato conta uma história.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <ColorProvider>{children}</ColorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
