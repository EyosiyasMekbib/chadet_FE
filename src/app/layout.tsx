import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CHADET - Child Development and Transformation",
    template: "%s | CHADET"
  },
  description: "Empowering children and communities in Ethiopia through protection, education, and livelihood support since 1995.",
  keywords: ["NGO", "Ethiopia", "Child Protection", "Education", "Charity", "CHADET"],
  authors: [{ name: "CHADET" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chadet.org",
    title: "CHADET - Child Development and Transformation",
    description: "Empowering children and communities in Ethiopia through protection, education, and livelihood support.",
    siteName: "CHADET",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CHADET Impact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CHADET",
    description: "Empowering children and communities in Ethiopia.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
