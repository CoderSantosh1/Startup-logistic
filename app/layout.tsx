import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { site } from "@/data";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: site.brand.siteTitle,
  description: site.brand.siteDescription,
  icons: { icon: site.brand.logoMark },
};

export const viewport: Viewport = {
  themeColor: site.brand.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
