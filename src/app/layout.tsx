import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MARA | AI Stock Analysis Platform",
  description:
    "AI-powered stock, equities, and ETF analysis with deep financial insights",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
