import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Exo_2, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  title: "NITRO Energy Drink — High intensity since 2002",
  description:
    "NITRO is a zero sugar energy drink in five high intensity flavours. Producing since 2002.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${exo2.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-svh font-sans" suppressHydrationWarning>{children}</body>
    </html>
  );
}
