import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const display = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "关怀管理台",
  description: "医生端患者随访与用药关怀后台",
  icons: {
    icon: "/brand-pill.svg",
    shortcut: "/brand-pill.svg",
    apple: "/brand-pill.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
