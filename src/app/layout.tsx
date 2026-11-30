import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bolo Dawa — बोलो दावा",
  description: "Sehat mein bhi, beemari mein bhi — आपका आवाज़ वाला दवाई साथी",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
