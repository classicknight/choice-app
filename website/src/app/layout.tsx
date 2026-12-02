import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Choice — One person. One story.",
  description:
    "Choice ist die Dating-App ohne endloses Swipen: eine Person, ein gemeinsamer Raum und drei ruhige Schritte für mehr Bedeutung.",
  icons: {
    icon: "/choice-heart-arrow.png",
    apple: "/choice-heart-arrow.png",
  },
  openGraph: {
    title: "Choice — One person. One story.",
    description: "Eine Person statt endloser Auswahl. Dating mit mehr Ruhe, Richtung und Bedeutung.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
