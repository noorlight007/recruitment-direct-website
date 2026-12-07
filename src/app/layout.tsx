import type { Metadata } from "next";
import { Inter, Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import ButtonEffects from "@/components/ButtonEffects";
import ScrollReveal from "@/components/ScrollReveal";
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
  title: "UK Staffing Agency | Temporary, Contract & Permanent | RD1",
  description: "Hire temporary, contract and permanent staff across the UK. Speak to RD1 about skilled trades, labour hire and specialist teams.",
  openGraph: {
    title: "UK Staffing Agency | Temporary, Contract & Permanent | RD1",
    description: "Hire temporary, contract and permanent staff across the UK. Speak to RD1 about skilled trades, labour hire and specialist teams.",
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
    title: "UK Staffing Agency | Temporary, Contract & Permanent | RD1",
    description: "Hire temporary, contract and permanent staff across the UK. Speak to RD1 about skilled trades, labour hire and specialist teams.",
    images: ["https://rd1.co.uk/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Logo drive-in plays on the first page of a visit only */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('rd-logo')){document.documentElement.classList.add('rd-logo-seen')}else{sessionStorage.setItem('rd-logo','1')}}catch(e){}",
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} ${openSans.variable} antialiased`}
      >
        <div className="rd-scroll-progress" aria-hidden="true" />
        <SiteBreadcrumbSchema />
        <Providers>
          {children}
          <ButtonEffects />
          <ScrollReveal />
          <CookieBanner />
        </Providers>
      </body>
    </html>
  );
}
