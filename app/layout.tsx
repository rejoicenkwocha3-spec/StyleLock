import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "StyleLock | On-brand AI content for enterprise marketing teams",
  description: "Generate on-brand text for enterprise marketing teams with brand voice rules, guardrails and a governed content workflow.",
  icons: { icon: "/logo.jpg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
