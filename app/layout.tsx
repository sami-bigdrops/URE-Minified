import type { Metadata } from "next";
import { Nunito_Sans, Inter } from "next/font/google";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home | United Roofing Experts",
  description: "Expert roofing solutions for your home. Free consultation, zero upfront fees. Pay up to 30% less than you owe.",
  keywords: "roofing, roofing solutions, roofing contractors, roofing services, roofing installation, roofing repair, roofing replacement",
  authors: [{ name: "United Roofing Experts" }],
  creator: "United Roofing Experts",
  publisher: "United Roofing Experts",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://unitedroofingexperts.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "United Roofing Experts - Get Roofing Solutions Today",
    description: "Professional debt relief services. Free consultation, zero upfront fees. Start your journey to financial freedom.",
    url: 'https://unitedroofingexperts.com',
    siteName: 'United Roofing Experts',
    images: [
      {
        url: '/logo.svg',
        width: 1200,
        height: 630,
        alt: 'United Roofing Experts Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "United Roofing Experts - Get Roofing Solutions Today",
    description: "Professional roofing solutions. Free consultation, zero upfront fees.",
    images: ['/logo.svg'],
  },
  icons: {
    icon: [
      { url: '/favicon.webp', type: 'image/webp', sizes: 'any' },
    ],
    shortcut: '/favicon.webp',
    apple: '/favicon.webp',
  },
  manifest: '/site.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunitoSans.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
