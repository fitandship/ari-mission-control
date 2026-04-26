import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ari Mission Control",
  description: "A 2D visual dashboard for AI agent operations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
