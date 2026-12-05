import type { Metadata } from "next";
import { Inter, Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import ButtonEffects from "@/components/ButtonEffects";
import CookieBanner from "@/components/CookieBanner";
import SiteBreadcrumbSchema from "@/components/SiteBreadcrumbSchema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rd1.co.uk"),
  title: "Recruitment & Staffing Agency Scotland & UK | RD1",
  description: "Recruitment, talent acquisition and staffing for UK employers. Hire temporary, contract and permanent staff, including skilled trades and labour hire.",
  openGraph: {
    title: "Recruitment & Staffing Agency Scotland & UK | RD1",
    description: "Recruitment, talent acquisition and staffing for UK employers. Hire temporary, contract and permanent staff, including skilled trades and labour hire.",
    type: "website",
    images: [
      {
        url: "https://rd1.co.uk/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Recruitment Direct UK Ltd Logo",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Recruitment & Staffing Agency Scotland & UK | RD1",
    description: "Recruitment, talent acquisition and staffing for UK employers. Hire temporary, contract and permanent staff, including skilled trades and labour hire.",
    images: ["https://rd1.co.uk/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} ${openSans.variable} antialiased`}
      >
        <SiteBreadcrumbSchema />
        <Providers>
          {children}
          <ButtonEffects />
          <CookieBanner />
        </Providers>
      </body>
    </html>
  );
}
