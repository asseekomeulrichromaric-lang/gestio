import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GestiO — Gestion des emprunts d'ordinateurs",
  description: "Application de gestion des emprunts d'ordinateurs de l'École 241",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
