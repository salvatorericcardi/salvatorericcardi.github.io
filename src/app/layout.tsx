import type { Metadata } from "next";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Hospitality Booking Core — Prenotazioni e disponibilità per strutture ricettive",
  description:
    "Plugin WordPress gratuito per B&B, affittacamere, case vacanza, appartamenti e piccole strutture ricettive: ricerca disponibilità, prenotazioni, blocchi date, calendario ed email.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
