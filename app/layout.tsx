import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Кибер аюулгүй байдлын судалгааны баг",
  description: "ШУТИС МХТС-ийн Кибер аюулгүй байдлын судалгааны багийн судалгаа, гишүүд, үйл ажиллагааны мэдээлэл.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body className="antialiased">{children}</body>
    </html>
  );
}
