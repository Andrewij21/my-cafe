import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Café Enpos – Energi Positif | Bandar Lampung",
  description:
    "Café Enpos adalah ruang energi positif di Bandar Lampung yang menyajikan makanan & minuman herbal sehat, kopi berkualitas, serta layanan konsultasi psikolog. Inclusion working space untuk semua.",
  keywords: ["cafe", "enpos", "energi positif", "bandar lampung", "herbal", "kesehatan mental", "inklusi"],
  openGraph: {
    title: "Café Enpos – Energi Positif",
    description: "Rumah belajar gaya hidup sehat fisik dan mental di Bandar Lampung",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="noise">{children}</body>
    </html>
  );
}
