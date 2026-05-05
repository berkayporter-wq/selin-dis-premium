import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Selin Diş Kliniği | Premium Diş Sağlığı",
  description: "Selin Diş Kliniği - Uzman kadro ve modern teknoloji ile gülüşünüzü yeniliyoruz.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-white text-gray-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}
