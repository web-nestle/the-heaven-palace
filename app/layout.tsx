import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import DevicePreviewWrapper from "./components/DevicePreviewWrapper";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "The Heaven Palace | Luxury Bakers & Confectioners",
  description: "Where Every Celebration Becomes Timeless.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="font-[family-name:var(--font-sans)] antialiased bg-[#FAF4E8] text-[#3B2F2A]">
        <DevicePreviewWrapper>{children}</DevicePreviewWrapper>
      </body>
    </html>
  );
}