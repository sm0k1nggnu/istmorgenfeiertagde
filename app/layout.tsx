import type { Metadata } from "next";
import { Lobster, Rubik } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  subsets: ["latin", "latin-ext"],
  variable: "--font-rubik",
  display: "swap",
});

const lobster = Lobster({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-lobster",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ist morgen Feiertag?",
  description:
    "Ist morgen Feiertag? Die Seite, die vor plötzlichen Feiertagen warnt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body
        className={`${rubik.variable} ${lobster.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
