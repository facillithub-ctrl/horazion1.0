import type { Metadata } from "next";
import "../styles/globals.css"; // Caminho atualizado para a pasta styles

export const metadata: Metadata = {
  title: "HORAZION Group",
  description: "Plataforma tecnológica orientada ao longo prazo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <head>
        {/* Google Icons (Material Symbols) conforme solicitado */}
        <link 
          rel="stylesheet" 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" 
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}