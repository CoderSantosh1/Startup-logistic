import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vector Transit | Logistics, Redefined",
  description: "Road, ocean, air, rail and warehousing logistics. Delivery, perfected.",
  icons: { icon: "/image/logo-mark.svg" },
};

export const viewport: Viewport = {
  themeColor: "#5a0a26",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
