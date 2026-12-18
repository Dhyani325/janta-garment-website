import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Janta Garments | Men's Luxury Ethnic Wear — Kurta, Koti Suit & Indo-Western",
  description:
    "Discover Janta Garments' bespoke men's ethnic couture. Hand-embroidered Kurtas, regal Koti Suits, and tailored Indo-Western ensembles crafted in timeless heritage.",
  keywords: [
    "Janta Garments",
    "Mens Ethnic Wear",
    "Kurta",
    "Koti Suit",
    "Indo Western",
    "Nehru Jacket",
    "Wedding Menswear",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans-body bg-[#09090b] text-[#f5f0e6] antialiased selection:bg-[#d4af37]/30 selection:text-[#f5f0e6]">
        {children}
      </body>
    </html>
  );
}
