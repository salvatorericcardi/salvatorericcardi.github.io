import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hospitality Booking Core — Motore di Prenotazione per Strutture Ricettive su WordPress",
  description:
    "Plugin WordPress gratuito e conforme alle regole WordPress.org per gestire alloggi, disponibilità notturna, prenotazioni e hook di estensione.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}